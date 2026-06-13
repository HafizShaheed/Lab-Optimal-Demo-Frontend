import React, { useState, useEffect } from "react";

import Header from "../Components/Header/Header";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Iconawesomeplus from "../assets/images/plusresult.png";
import DocImg from "../assets/images/DocImg.png";
import resulthistory from "../assets/images/resulthistory.png";
import recom1 from "../assets/images/blood-pressure.png";
import recom2 from "../assets/images/herbal.png";
import recom3 from "../assets/images/herbal.png";
import recom4 from "../assets/images/water-melon.png";
import recom5 from "../assets/images/thought-bubble.png";

import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import PractitionerSIdebar from "./Component/PractitionerSIdebar";
import axios from "axios";
import formatDate, { countBiomarkers } from "../assets/helpers/Helpers";
import { saveAs } from "file-saver";
import { CircularProgress } from "@mui/material";
import LineGraph from "../Components/LineGraph";
import RenderTestReport from "../Components/RenderTestReport";
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css'; // Import Quill styles
import { useSelector } from "react-redux";
import SuccessPopup from "../Components/Popups/ErrorPopup";

function PractitionerTestResult() {
  const [loader, setLoader] = useState(false);
  const [popup, setPopup] = useState(false);
  const [text, setText] = useState(false);
  const [notesLoader, setNotesLoader] = useState(false);
  const navigate = useNavigate();
  const [historyVisible, setHistoryVisible] = useState(false);
  const location = useLocation()
  const [resultDetails, setResultDetails] = useState({
    customerId: "",
    customerName: "",
    testName: "",
    testsIncluded: "",
    testSummary: "",
    practitionerName: "",
    practitionerNotes: "",
    collectionDate: "",
    testPanels: [],
    buildProductBiomarkers: [],
  });
  const [practitionerNotes, setPractitionerNotes] = useState('');
  const { currentUser } = useSelector(store => store.currentUser);
  const currentPractitioner = `Dr. ${currentUser?.firstName} ${currentUser?.lastName}`;
  // console.log("currentPractitioner>>>", currentPractitioner)
  // console.log("practitionerName>>>", resultDetails.practitionerName)


  // console.log("location>>", location)

  const toggleHistory = () => {
    setHistoryVisible(!historyVisible);
  };

  const marks = [
    {
      value: 0,
      label: "0°C",
    },
    {
      value: 20,
      label: "20°C",
    },
    {
      value: 37,
      label: "37°C",
    },
    {
      value: 100,
      label: "100°C",
    },
  ];

  function valuetext(value) {
    return `${value}°C`;
  }

  const getData = async () => {
    const { customerId, customerName, testId, productId } = location.state;
    try {
      const res = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/order/getTestDetails`,
        { testId, productId }
      );
      console.log("getData res>>>", res)


      if (res?.status === 200) {
        let data = res?.data?.result;

        let updatedResultDetails = { ...resultDetails };
        updatedResultDetails.customerId = customerId;
        updatedResultDetails.customerName = customerName; // gget customer name from the location
        updatedResultDetails.testSummary = data?.Summary;
        updatedResultDetails.practitionerName = `Dr. ${data?.practitioner?.firstName} ${data?.practitioner?.lastName}`;
        updatedResultDetails.practitionerNotes = data?.Instructions;
        updatedResultDetails.collectionDate = formatDate(data?.CollectionDate);

        if (data?.mainProduct) {
          updatedResultDetails.testName = data?.mainProduct?.name;
          updatedResultDetails.testsIncluded = data?.mainProductResults.length;
          updatedResultDetails.testPanels = data?.mainProduct?.testPanels.map(
            (testPanel) => {
              return {
                testPanelName: testPanel?.name,
                testPanelId: testPanel?.id,
                testPaneDescription: testPanel?.description,
                testPanelBiomarkers: testPanel?.biomarkers.map(
                  (biomarker, index) => {
                    return {
                      biomarkerId: biomarker?.id,
                      biomarkerName: biomarker?.name,
                      biomarkerDescription: biomarker?.description,
                      biomarkerUnit: biomarker?.units?.unit,
                      biomarkerResult: data?.mainProductResults[index]?.Result,
                      biomarkerResultPerc:
                        data?.mainProductResults[index]?.resultPerc,
                      biomarkerOptimalMaxPerc:
                        data?.mainProductResults[index]?.optimalMaxPerc,
                      biomarkerOptimalMinPerc:
                        data?.mainProductResults[index]?.optimalMinPerc,
                    };
                  }
                ),
              };
            }
          );
        } else {
          updatedResultDetails.testsIncluded = data?.BuildProductResults.length;
          updatedResultDetails.testName = data?.buildProduct?.name;
          updatedResultDetails.buildProductBiomarkers =
            data?.buildProduct?.biomarkers.map((biomarker, index) => {
              return {
                biomarkerId: biomarker?.id,
                biomarkerName: biomarker?.name,
                biomarkerDescription: biomarker?.description,
                biomarkerUnit: biomarker?.units?.unit,

                biomarkerResult: data?.BuildProductResults[index]?.Result,
                biomarkerResultPerc:
                  data?.BuildProductResults[index]?.resultPerc,
                biomarkerOptimalMaxPerc:
                  data?.BuildProductResults[index]?.optimalMaxPerc,
                biomarkerOptimalMinPerc:
                  data?.BuildProductResults[index]?.optimalMinPerc,
              };
            });
        }

        setResultDetails(updatedResultDetails);
      }
    } catch (err) {
      console.log(err)
    }
  };

  const printData = async () => {
    let sendData = { ...resultDetails }
    if (!sendData.practitionerNotes) {
      sendData.practitionerNotes = "<div className='pract-Notes'><p>No notes from the practitioner yet!</p></div>"
    }
    try {
      setLoader(true);
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/order/printTestDetails`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(sendData),
        }
      );

      if (response.ok) {
        // Handle success, maybe download the PDF
        const pdfBlob = await response.blob();
        const url = URL.createObjectURL(pdfBlob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${resultDetails.testName}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setLoader(false);
      } else {
        // Handle error
        console.error("PDF generation failed");
        setLoader(false);
      }
    } catch (error) {
      console.error("An error occurred", error);
      setLoader(false);
    }
  };

  const navigateBack = () => {
    navigate(-1);
  };

  const addPractitionerNotes = async () => {
    console.log('Content to save:', practitionerNotes);
    const { customerId, customerName, testId, productId, customerEmail } = location.state;
    let content = {
      testID: testId,
      productID: productId,
      productName: resultDetails?.testName,
      instruction: practitionerNotes.toString(),
      practitionerName: resultDetails?.practitionerName,
      customerEmail,
    };

    // const { testId, productId, } = location.state;

    try {
      setNotesLoader(true);
      let res = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/order/add-instruction`,
        content
      )
      console.log("res>>>", res)
      if (res.status === 200) {
        setResultDetails({ ...resultDetails, practitionerNotes: practitionerNotes })
        setPopup(true)
        setText("Notes Added Successfully.")
      }
      else {
        setPopup(true)
        setText("Something went Wrong.")
      }
      setNotesLoader(false);

    }
    catch (err) {
      setNotesLoader(false);

      console.log("err>>>", err)
    }
  };

  useEffect(() => {
    if (location?.state) {
      // testId = location?.state.testId
      // productId = location?.state.productId
      getData();
    } else {
      navigate("/PractitionerResult");
    }
  }, []);

  return (<>
    <div className="dashboards">
      <div className="container-1600">
        <div className="left-right-bar">
          <PractitionerSIdebar />

          <section className="admin-side-side report-custom">
            <span className="arrow-back practitioner">
              {" "}
              <Link onClick={navigateBack}>
                <i className="fa-solid fa-chevron-left"></i>
              </Link>
            </span>
            <div className="Patient-report-name">
              <h1>{resultDetails.customerName}</h1>
              <h2>{resultDetails?.testName}</h2>
              <p>{resultDetails.testsIncluded} Test Included</p>
              <img src={Iconawesomeplus} alt="" />
            </div>
            <div className="row sum-row">
              <div className="col-lg-8 summary ">
                <h3>Summary</h3>
                <p>{resultDetails?.testSummary}</p>
              </div>
              <div className="col-lg-4 ">
                <div className="Doc-name">
                  <img src={DocImg} alt="" />
                  <p>{resultDetails?.practitionerName}</p>
                </div>
                <p style={{ marginTop: "20px", color: "var(--Slate)" }}>
                  Collection Date: {resultDetails?.collectionDate}
                </p>
              </div>
            </div>

            <RenderTestReport
              resultDetails={resultDetails}
              toggleHistory={toggleHistory}
            />

            {/* <LineGraph /> */}

            {/* <div className="test-nameone">
              <div className="iron-stove">
                <h1>Iron Stores</h1>
                <p>
                  Your ferritin levels are borderline which can indicate iron
                  deficiency, however other possible sources of blood loss
                  should also be considered and investigated by your GP if
                  necessary.
                </p>
              </div>
              <div className="fertin m-0">
                <div className="row">
                  <div className="col-lg-6 summary ">
                    <h3>Ferritin</h3>
                    <p>
                      The ferritin concentration within the blood stream
                      reflects the amount of iron stored in your body and is
                      reduced in anaemia.
                    </p>
                    <div className="result-history-btn">
                      {" "}
                      <Link to="" onClick={toggleHistory}>
                        Results history{" "}
                        <i className="fa-solid fa-chevron-down"></i>
                      </Link>
                    </div>
                  </div>

                  <div className="col-lg-6 range-sld">
                    <div className="title-test">
                      <h2>40 ug/L</h2>
                    </div>

                    <Box sx={{ width: 400 }}>
                      <Slider
                        aria-label="Always visible"
                        defaultValue={40}
                        getAriaValueText={valuetext}
                        step={10}
                        marks={marks}
                        valueLabelDisplay="on"
                      />
                      <div className="red-res1"></div>
                      <div className="red-res2"></div>
                      <div className="red-res3"></div>
                    </Box>
                  </div>
                </div>
              </div>
            </div> */}

            {historyVisible && (
              <div className="row history-row">
                <div className="col-lg-8">
                  <div className="result-graph">
                    <img src={resulthistory} alt="" />
                  </div>
                </div>

                <div className="col-lg-4">
                  <div className="result-hs">
                    <div className="date-hist">
                      <h4>Result History</h4>
                      <div className="fordate">
                        <p>17 Jan 23</p>
                        <span>1.00</span>
                      </div>
                      <div className="fordate">
                        <p>8 Feb 23</p>
                        <span>0.89</span>
                      </div>

                      <div className="fordate">
                        <p>25 Apr 23</p>
                        <span style={{ color: "red" }}>0.89</span>
                      </div>

                      <div className="fordate">
                        <p>10 May 23</p>
                        <span style={{ color: "red" }}>0.89</span>
                      </div>

                      <div className="fordate">
                        <p>26 May 23</p>
                        <span style={{ color: "red" }}>0.89</span>
                      </div>

                      <div className="fordate">
                        <p>17 Jan 23</p>
                        <span>0.89</span>
                      </div>

                      <div className="fordate">
                        <p>17 Jan 23</p>
                        <span>0.89</span>
                      </div>

                      <div className="fordate">
                        <p>17 Jan 23</p>
                        <span>0.89</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* <div className="second-test test-nameone">
              <div className="iron-stove">
                <h1>Bone Health</h1>
                <p>
                  Your vitamin D levels are below normal range and indicate a
                  deficiency - we typically like to see vitamin D levels up
                  above 75 nmol/L.
                </p>
              </div>
              <div className="fertin">
                <div className="row">
                  <div className="col-lg-6 summary ">
                    <h3>Calcium (corrected)</h3>
                    <p>
                      Plays a critical role in developing and maintaining your
                      overall bone health. If the total calcium result is
                      abnormal, a corrected calcium calculation provides further
                      information.
                    </p>
                    <div className="result-history-btn">
                      {" "}
                      <Link to="">Results history </Link>
                    </div>
                  </div>

                  <div className="col-lg-6 range-sld">
                    <div className="title-test">
                      <h2>2.30 mmol/L</h2>
                    </div>

                    <Box sx={{ width: 400 }}>
                      <Slider
                        aria-label="Always visible"
                        defaultValue={40}
                        getAriaValueText={valuetext}
                        step={10}
                        marks={marks}
                        valueLabelDisplay="on"
                      />
                      <div className="red-res1"></div>
                      <div className="red-res2"></div>
                      <div className="red-res3"></div>
                    </Box>
                  </div>
                </div>
              </div>

              <div className="fertin m-0">
                <div className="row">
                  <div className="col-lg-6 summary ">
                    <h3>Calcium (corrected)</h3>
                    <p>
                      Although called a vitamin, vitamin D (25-OHD) is actually
                      a steroid hormone which is activated by sunshine on the
                      skin. It is essential for bone strength as it helps the
                      intestines absorb calcium.{" "}
                    </p>
                    <div className="result-history-btn">
                      {" "}
                      <Link to="">Results history </Link>
                    </div>
                  </div>

                  <div className="col-lg-6 range-sld">
                    <div className="title-test">
                      <h2 style={{ color: "red" }}>2.30 mmol/L</h2>
                    </div>

                    <Box sx={{ width: 400 }}>
                      <Slider
                        aria-label="Always visible"
                        defaultValue={20}
                        getAriaValueText={valuetext}
                        step={10}
                        marks={marks}
                        valueLabelDisplay="on"
                      />
                      <div className="red-res1"></div>
                      <div className="red-res2"></div>
                      <div className="red-res3"></div>
                    </Box>
                  </div>
                </div>
              </div>
            </div> */}

            {/* <div className="test-nameone">
              <div className="iron-stove">
                <h1>Cholesterol</h1>
                <p>
                  Your lipid profile is outside of normal range as your LDL
                  “bad” cholesterol levels are elevated. Your non-HDL
                  cholesterol is within the normal range which typically
                  indicates you are at relatively low risk of developing
                  cardiovascular disease (assuming you are not already in the
                  high risk category).
                </p>
              </div>
              <div className="fertin">
                <div className="row">
                  <div className="col-lg-6 summary ">
                    <h3>Total Cholesterol</h3>
                    <p>
                      High total cholesterol is a risk factor for cardiovascular
                      disease.
                    </p>
                    <div className="result-history-btn">
                      {" "}
                      <Link to="">Results history </Link>
                    </div>
                  </div>

                  <div className="col-lg-6 range-sld">
                    <div className="title-test">
                      <h2>5.2 mmol/L</h2>
                    </div>

                    <Box sx={{ width: 400 }}>
                      <Slider
                        aria-label="Always visible"
                        defaultValue={40}
                        getAriaValueText={valuetext}
                        step={10}
                        marks={marks}
                        valueLabelDisplay="on"
                      />
                      <div className="red-res1"></div>
                      <div className="red-res2"></div>
                      <div className="red-res3"></div>
                    </Box>
                  </div>
                </div>
              </div>

              <div className="fertin">
                <div className="row">
                  <div className="col-lg-6 summary ">
                    <h3>LDL</h3>
                    <p>
                      High total cholesterol is a risk factor for cardiovascular
                      disease.
                    </p>
                    <div className="result-history-btn">
                      {" "}
                      <Link to="">Results history </Link>
                    </div>
                  </div>

                  <div className="col-lg-6 range-sld">
                    <div className="title-test">
                      <h2>3.3 mmol/L</h2>
                    </div>

                    <Box sx={{ width: 400 }}>
                      <Slider
                        aria-label="Always visible"
                        defaultValue={60}
                        getAriaValueText={valuetext}
                        step={10}
                        marks={marks}
                        valueLabelDisplay="on"
                      />
                      <div className="red-res1"></div>
                      <div className="red-res2"></div>
                      <div className="red-res3"></div>
                    </Box>
                  </div>
                </div>
              </div>

              <div className="fertin">
                <div className="row">
                  <div className="col-lg-6 summary ">
                    <h3>Triglycerides</h3>
                    <p>
                      High total cholesterol is a risk factor for cardiovascular
                      disease.{" "}
                    </p>
                    <div className="result-history-btn">
                      {" "}
                      <Link to="">Results history </Link>
                    </div>
                  </div>

                  <div className="col-lg-6 range-sld">
                    <div className="title-test">
                      <h2>0.5 mmol/L</h2>
                    </div>

                    <Box sx={{ width: 400 }}>
                      <Slider
                        aria-label="Always visible"
                        defaultValue={60}
                        getAriaValueText={valuetext}
                        step={10}
                        marks={marks}
                        valueLabelDisplay="on"
                      />
                      <div className="red-res1"></div>
                      <div className="red-res2"></div>
                      <div className="red-res3"></div>
                    </Box>
                  </div>
                </div>
              </div>

              <div className="fertin m-0">
                <div className="row">
                  <div className="col-lg-6 summary ">
                    <h3>Non-HDL Cholesterol</h3>
                    <p>
                      High total cholesterol is a risk factor for cardiovascular
                      disease.{" "}
                    </p>
                    <div className="result-history-btn">
                      {" "}
                      <Link to="">Results history </Link>
                    </div>
                  </div>

                  <div className="col-lg-6 range-sld">
                    <div className="title-test">
                      <h2>3.5 mmol/l</h2>
                    </div>

                    <Box sx={{ width: 400 }}>
                      <Slider
                        aria-label="Always visible"
                        defaultValue={60}
                        getAriaValueText={valuetext}
                        step={10}
                        marks={marks}
                        valueLabelDisplay="on"
                      />
                      <div className="red-res1"></div>
                      <div className="red-res2"></div>
                      <div className="red-res3"></div>
                    </Box>
                  </div>
                </div>
              </div>
            </div> */}

            {/* <div className="second-test test-nameone">
              <div className="iron-stove">
                <h1>Bone Health</h1>
                <p>
                  Your vitamin D levels are below normal range and indicate a
                  deficiency - we typically like to see vitamin D levels up
                  above 75 nmol/L.
                </p>
              </div>
              <div className="fertin">
                <div className="row">
                  <div className="col-lg-6 summary ">
                    <h3>Calcium (corrected)</h3>
                    <p>
                      Plays a critical role in developing and maintaining your
                      overall bone health. If the total calcium result is
                      abnormal, a corrected calcium calculation provides further
                      information.
                    </p>
                    <div className="result-history-btn">
                      {" "}
                      <Link to="">Results history </Link>
                    </div>
                  </div>

                  <div className="col-lg-6 range-sld">
                    <div className="title-test">
                      <h2>2.30 mmol/L</h2>
                    </div>

                    <Box sx={{ width: 400 }}>
                      <Slider
                        aria-label="Always visible"
                        defaultValue={40}
                        getAriaValueText={valuetext}
                        step={10}
                        marks={marks}
                        valueLabelDisplay="on"
                      />
                      <div className="red-res1"></div>
                      <div className="red-res2"></div>
                      <div className="red-res3"></div>
                    </Box>
                  </div>
                </div>
              </div>

              <div className="fertin m-0">
                <div className="row">
                  <div className="col-lg-6 summary ">
                    <h3>Calcium (corrected)</h3>
                    <p>
                      Although called a vitamin, vitamin D (25-OHD) is actually
                      a steroid hormone which is activated by sunshine on the
                      skin. It is essential for bone strength as it helps the
                      intestines absorb calcium.{" "}
                    </p>
                    <div className="result-history-btn">
                      {" "}
                      <Link to="">Results history </Link>
                    </div>
                  </div>

                  <div className="col-lg-6 range-sld">
                    <div className="title-test">
                      <h2 style={{ color: "red" }}>2.30 mmol/L</h2>
                    </div>

                    <Box sx={{ width: 400 }}>
                      <Slider
                        aria-label="Always visible"
                        defaultValue={20}
                        getAriaValueText={valuetext}
                        step={10}
                        marks={marks}
                        valueLabelDisplay="on"
                      />
                      <div className="red-res1"></div>
                      <div className="red-res2"></div>
                      <div className="red-res3"></div>
                    </Box>
                  </div>
                </div>
              </div>
            </div> */}

            <div className="second-test test-nameone">
              <h1 className="recom-title">Recommendations</h1>

              <div className="recomendation-box">
                <div className="recom-left-box">
                  <div className="inner-recom-box">
                    <img src={recom1} alt="" />
                    <h2>
                      Take your blood <br /> pressure
                    </h2>
                    <p>Blood pressure is an important</p>
                    <Link to="">Read More</Link>
                  </div>
                  <div className="inner-recom-box">
                    <img src={recom2} alt="" />
                    <h2>
                      Optimise your <br />
                      vitamin D levels
                    </h2>
                    <p>You may benefit from vitamin D supplementat...</p>
                    <Link to="">Read More</Link>
                  </div>
                  <div className="inner-recom-box">
                    <img src={recom3} alt="" />
                    <h2>
                      Optimise your <br />
                      vitamin D levels
                    </h2>
                    <p>You may benefit from vitamin D supplementat...</p>
                    <Link to="">Read More</Link>
                  </div>
                </div>
                <div className="recom-right-box">
                  <div className="inner-recom-box">
                    <img src={recom4} alt="" />
                    <h2>
                      Manage your <br /> cholesterol{" "}
                    </h2>
                    <p>
                      Consider reducing your intake of food with ‘bad’
                      cholesterol. Cholesterol is an essential fat that is
                      carried in the ...
                    </p>
                    <Link to="">Read More</Link>
                  </div>
                  <div className="inner-recom-box">
                    <img src={recom5} alt="" />
                    <h2>
                      Check in with <br />
                      your GP{" "}
                    </h2>
                    <p>
                      As always, please visit your GP to discuss any abnormal
                      test results, and if you are experiencing any worrying
                      signs ...
                    </p>
                    <Link to="">Read More</Link>
                  </div>
                </div>
              </div>
            </div>

            {/* <div className="second-test test-nameone practitioner-note">
              <h1 className="recom-title">Practitioners Notes</h1>
              
              <div className="pract-Notes">
                <textarea name="" placeholder="Write Note Here"></textarea>
              </div>
             
            </div> */}

            <div className="second-test test-nameone practitioner-note">
              <h1 className="recom-title">Practitioners Notes</h1>
              {
                resultDetails.practitionerNotes
                  ? <div className="pract-Notes" dangerouslySetInnerHTML={{ __html: resultDetails.practitionerNotes }}>
                  </div>
                  : resultDetails.practitionerName === currentPractitioner
                    ? <div className="pract-add-Notes">
                      <ReactQuill value={practitionerNotes} onChange={setPractitionerNotes} />
                      <div className="instruction-btn">
                        <Link className="print-btn">
                          <button onClick={addPractitionerNotes} disabled={notesLoader}>
                            {notesLoader ? <CircularProgress size={20} /> : "Add Notes"}{" "}
                          </button>
                        </Link>
                      </div>

                    </div>
                    : <div className="pract-Notes">
                      <p>
                        No notes from the practitioner yet.
                      </p>
                    </div>
              }


            </div>

            <div className="print-btn">
              <Link>
                <button onClick={printData} disabled={loader}>
                  {loader ? <CircularProgress size={20} /> : "Print Results"}{" "}
                </button>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>

    {popup && <SuccessPopup handleShow={setPopup} text={text} status={true} setText={setText} />}
  </>
  );
}

export default PractitionerTestResult;
