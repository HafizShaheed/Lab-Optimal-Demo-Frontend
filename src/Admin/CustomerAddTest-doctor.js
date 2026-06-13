import React, { useEffect, useState } from "react";
import Header from "../Components/Header/Header";
import { Modal } from "react-bootstrap";
import deletimg from "../assets/images/delet-img-icon.png";
import Sidebar from "../Components/Sidebar";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import useFetch from "../APIs/Get";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import axios from "axios";
import { calculatePercentage, getCookie, calculateAge } from "../assets/helpers/Helpers";
import HealthRangeSlider from "./Components/HealthRangeSlider";
import socketIO from "socket.io-client";

function CustomerAddTest() {
  let socket;
  useEffect(() => {
    (async () => {
      try {
        socket = await socketIO.connect(process.env.REACT_APP_BASE_URL);
        socket.on("connect_error", (error) => {
          console.error("WebSocket connection error:", error);
          socket.disconnect();
        });

        // Handle socket disconnect
        socket.on("disconnect", () => {
          console.log("WebSocket disconnected");
        });
      }
      catch (err) {
        console.error("ERROR", err);
        socket = null;
      }
    })()

    return () => {
      try {
        if (socketIO) {
          socketIO.off("notification");
          socketIO.off("storeUserInfo");
          socketIO.disconnect(); // Disconnect socket on component unmount
        }
      } catch (err) {
        console.error("Cleanup error:", err);
      }
    };
  }, []);
  const [customerAddTest, setCustomerAddTest] = useState({
    orderID: null,
    customerID: null,
    practitionerID: null,
    productID: null,
    productName: "",
    summary: "",
    collectionData: "",
    results: [
      {
        testPanelID: null,
        biomarkerID: null,
        result: "",
        finalResultPercentage: 0,
        optMinPercenatge: 0,
        optMaxPercentage: 0,
      },
    ],
  });

  console.log("customerAddTest>>", customerAddTest)

  const [confirmedModal, setConfirmedModal] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);
  const token = getCookie();
  const navigate = useNavigate();
  let config = {
    headers: {
      Authorization: `${token}`,
      "Content-Type": "application/json",
    },
  }
  const [custonmerName, setCustomerName] = useState("");
  const [gender, setGender] = useState("");
  const [getAge, setGetAge] = useState("");

  const [allPractitioner, setAllPractitioner] = useState([]);
  // console.log("allPractitioner>>", allPractitioner)
  const [allProducts, setAllproduct] = useState([]);
  const [selectedPanel, setSelectedPanel] = useState([]);
  const location = useLocation();

  //RECOMMENDATION WORK STARTED
  const [allRecommendations, setAllRecommendations] = useState([]);
  const [selectedRecommendations, setSelectedRecommendations] = useState([]);
  const [filteredRecommendations, setFilteredRecommendations] = useState([]);
  const [recommendationSearch, setRecommendationSearch] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [showAll, setShowAll] = useState(false);
  console.log("allRecommendations>>", allRecommendations)
  // console.log("filteredRecommendations>>", filteredRecommendations)

  const { data, refetch } = useFetch(
    `${process.env.REACT_APP_BASE_URL}/practitioner/get-connected-practitioners/${location?.state?.id}`
  );

  const fetchProductname = async (id) => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/order/gettestByCustomer/${id}`
      );
      if (res?.data) {
        setAllproduct(res?.data?.userProducts);
      }
    } catch (err) {
    }
  };

  const extractProductDetails = (userProducts) => {
    const allProductDetails = [];

    userProducts.forEach((userProduct) => {
      const mainProductDetails = userProduct?.mainProducts?.map(
        (mainProduct) => ({
          id: mainProduct?.id,
          name: mainProduct?.name,
          testpanel: mainProduct,
        })
      );

      const buildProductDetails = userProduct?.buildProducts?.map(
        (buildProduct) => ({
          id: buildProduct?.id,
          name: buildProduct?.name,
        })
      );

      const combinedProductDetails = [
        ...mainProductDetails,
        ...buildProductDetails,
      ];

      allProductDetails?.push(...combinedProductDetails);
    });

    return allProductDetails;
  };

  const productDetails = extractProductDetails(allProducts);

  // AU UPDATED
  const getTestPanelsOrBiomarkers = (userProducts, productId) => {
    let result = [];

    userProducts?.forEach((userProduct) => {
      const mainProduct = userProduct?.mainProducts.find(
        (p) => p.id === productId
      );
      const buildProduct = userProduct?.buildProducts?.find(
        (p) => p?.id === productId
      );

      if (mainProduct) {
        result = mainProduct?.testPanels || [];
      } else if (buildProduct) {
        result = buildProduct?.biomarkers || [];
      }
    });
    return result;
  };

  const productId = parseInt(customerAddTest?.productID);
  const productTestPanelsOrBiomarkers = getTestPanelsOrBiomarkers(
    allProducts,
    productId
  );

  // console.log("productTestPanelsOrBiomarkers>>>", productTestPanelsOrBiomarkers)


  const handlePanelChange = (event) => {
    const selectedPanelId = event.target.value;
    const panel = productTestPanelsOrBiomarkers?.find(
      (item) => item?.id === parseInt(selectedPanelId)
    );

    setSelectedPanel(panel);
  };

  const [selectedProductIdForLength, setSelectedProductIdForLength] =
    useState(0);

  const handleProductChange = async (selectedProductId) => {
    try {
      setSelectedProductIdForLength(selectedProductId);
      // Find the order corresponding to the selected productID

      const selectedOrder = allProducts?.find((order) => {
        // Check in both mainProducts and buildProducts arrays
        const hasProduct =
          order.mainProducts?.some(
            (product) => product?.id === selectedProductId
          ) ||
          order.buildProducts?.some(
            (product) => product?.id === selectedProductId
          );
        return hasProduct;
      });

      if (selectedOrder) {
        // Update customerAddTest state with the selected productID and orderID
        setCustomerAddTest({
          ...customerAddTest,
          orderID: selectedOrder?.orderId,
        });
      }
    }
    catch (err) {
      console.log(err);
    }

  };


  const handleWithOutTestPanelResultChange = (
    index,
    value,
    biomarkerID,
    biomarkerName,
    percentageSlider,
    optimaMinPercentage,
    optimaMaxpercentage,
    refMinValue,
    refMaxValue,
    optMinValue,
    optMaxValue
  ) => {
    // Regular expression to match positive, negative, and decimal numbers
    const validNumberRegex = /^-?\d*\.?\d*$/;

    if (validNumberRegex.test(value) || value === "") {
      setCustomerAddTest((prev) => {
        const updatedResults = Array.isArray(prev.results)
          ? [...prev.results]
          : [];

        updatedResults[index] = {
          testPanelID: null,
          biomarkerID: biomarkerID,
          biomarkerName: biomarkerName.trim(),
          result: value,
          finalResultPercentage: percentageSlider,
          optMinPercenatge: optimaMinPercentage,
          optMaxPercentage: optimaMaxpercentage,
          refMinValue,
          refMaxValue,
          optMinValue,
          optMaxValue,
          status: findStatus(value, optMinValue, optMaxValue)
        };

        return {
          ...prev,
          results: updatedResults,
        };
      });
    }
  };

  const handleWithTestPanelResultChange = (
    index,
    value,
    percentageSlider,
    optimaMinPercentage,
    optimaMaxpercentage,
    refMinValue,
    refMaxValue,
    optMinValue,
    optMaxValue
  ) => {
    // Regular expression to match positive, negative, and decimal numbers
    const validNumberRegex = /^-?\d*\.?\d*$/;

    if (validNumberRegex.test(value) || value === "") {
      setCustomerAddTest((prev) => {
        const updatedResults = [...prev.results];
        let bioMarkId = selectedPanel?.biomarkers[index]?.id;
        let biomarkerName = selectedPanel?.biomarkers[index]?.name.trim();

        let myIndex = calculateBiomarkerLengthUntilSelectedId(index);

        updatedResults[myIndex] = {
          testPanelID: selectedPanel?.id, // Make sure to update this with the correct value
          biomarkerID: bioMarkId,
          biomarkerName,
          result: value,
          finalResultPercentage: percentageSlider,
          optMinPercenatge: optimaMinPercentage,
          optMaxPercentage: optimaMaxpercentage,
          refMinValue,
          refMaxValue,
          optMinValue,
          optMaxValue,
          status: findStatus(value, optMinValue, optMaxValue)
        };

        return {
          ...prev,
          results: updatedResults,
        };
      });
    }
  };

  const handleClickSaveTest = async (e) => {
    e.preventDefault();

    try {
      if (!customerAddTest.customerID) {
        setPopupMessage("Please enter name.");
        setLoading(true);
        setStatus(true);
      } else if (!customerAddTest.practitionerID) {
        setPopupMessage("Please select Practitioner");
        setLoading(true);
        setStatus(true);
      } else if (!customerAddTest.productID) {
        setPopupMessage("Please select Product");
        setLoading(true);
        setStatus(true);
      } else if (!customerAddTest.collectionData) {
        setPopupMessage("Please enter collection date");
        setLoading(true);
        setStatus(true);
      } else if (!customerAddTest.summary) {
        setPopupMessage("Please enter summary");
        setLoading(true);
        setStatus(true);
      } else if (!customerAddTest.results) {
        setPopupMessage("Please enter result");
        setLoading(true);
        setStatus(true);
      } else if (
        !customerAddTest.results.every(
          (item) => item.result !== "" && item.result !== undefined
        )
      ) {
        setPopupMessage("Please add the result for all the biomarkers.");
        setLoading(true);
        setStatus(true);
      }
      else if (customerAddTest?.results?.some(item => (parseFloat(item?.result) < parseFloat(item?.refMinValue)) || (parseFloat(item?.result) > parseFloat(item?.refMaxValue)))) {
        setPopupMessage("Please enter a result value between reference minimum value and reference maximum value.");
        setLoading(true);
        setStatus(true);
      }


      // else if (customerAddTest.results.some(item => (item.result < item.refMinValue) && (item.result > item.refMaxValue))) {
      //   setPopupMessage("Result value needs to be between reference minimum value and reference maximum value.");
      //   setLoading(true);
      //   setStatus(true);
      // }
      // else if (customerAddTest.results.every((item) => item.)) {
      //   setPopupMessage("Please add the result for all the biomarkers.");
      //   setLoading(true);
      //   setStatus(true);
      // }
      else {
        setConfirmedModal(true);
      }
    } catch (err) {
      setPopupMessage("Error processing this request");
      setLoading(true);
    }
  };

  const cinfredSaveTest = async () => {
    setConfirmedModal(false);
    try {
      let abnormal = 0;
      let desirable = 0;
      let atRisk = 0;

      customerAddTest.results.forEach((item, index) => {
        const { refMinValue, refMaxValue } = item;
        const result = parseFloat(item.result);
        const optMinValue = parseFloat(item.optMinValue);
        const optMaxValue = parseFloat(item.optMaxValue);

        // Calculate the range percentages
        const range = optMaxValue - optMinValue;
        const lowerThreshold = optMinValue + (range * 0.2);
        const upperThreshold = optMaxValue - (range * 0.2);

        if (result >= lowerThreshold && result <= upperThreshold) {
          desirable++;
        } else if (result < lowerThreshold || result > upperThreshold) {
          if (result < optMinValue || result > optMaxValue) {
            abnormal++;
          } else {
            atRisk++;
          }
        }
      });


      const selectedProduct = productDetails.find(
        (product) => product.id == selectedProductIdForLength
      );


      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/order/addResult`,
        {
          orderID: customerAddTest?.orderID,
          customerID: customerAddTest?.customerID,
          practitionerID: customerAddTest?.practitionerID,
          productID: customerAddTest?.productID,
          collectionDate: customerAddTest?.collectionData,
          summary: customerAddTest?.summary,
          results: customerAddTest?.results,
          productName: selectedProduct ? selectedProduct?.name : "",
          abnormal,
          desirable,
          atRisk,
          recommendations: selectedRecommendations.map((recom => recom.id)),

        },
        config
      );
      // Show success popup upon successful submission
      setPopupMessage("Form submitted successfully!");
      setLoading(true);
      setStatus(true);

      // Notification through Socket
      if (socket) {
        socket.emit('OrderStatusChange', { status: "COMPLETED", userId: customerAddTest?.customerID, name: selectedProduct?.name });
      }


      // Reset the form and redirect after a delay
      setTimeout(() => {
        setCustomerAddTest({
          orderID: null,
          customerID: null,
          practitionerID: null,
          productID: null,
          summary: "",
          collectionData: "",
          results: [
            {
              testPanelID: null,
              biomarkerID: null,
              result: "",
            },
          ],
        });
        navigate("/CustomerTest");
      }, 1000);
    } catch (error) {
      if (
        error?.response?.data?.err ||
        error?.response?.status === 400 ||
        error?.response?.status === 500 ||
        error?.response?.status === 401
      ) {
        setPopupMessage(
          error?.response?.data?.error?.name || "Something went wrong"
        );
        setLoading(true);
        return;
      } else if (
        error?.response?.data?.err ||
        error?.response?.status === 404 ||
        error?.response?.status === 403
      ) {

      } else if (
        error?.response?.data?.err ||
        error?.response?.status === 404 ||
        error?.response?.status === 403
      )
        if (error?.request) {
          setPopupMessage(
            "No response from the server or Request failed with status code 404"
          );
          setLoading(true);
        } else {
          setPopupMessage("An error occurred while making the request");
          setLoading(true);
        }
    }
  };

  const getBiomarkersLength = (selectedProductId) => {
    // Find the order corresponding to the selected productID
    const selectedOrder = allProducts?.find((order) => {
      // Check in both mainProducts and buildProducts arrays
      const hasProduct =
        order.mainProducts?.some(
          (product) => product?.id === parseInt(selectedProductId)
        ) ||
        order.buildProducts?.some(
          (product) => product?.id === parseInt(selectedProductId)
        );
      return hasProduct;
    });

    // If the order is found, return the total count of biomarkers
    if (selectedOrder) {
      // Calculate mainProductsLength
      const mainProductsLength = selectedOrder.mainProducts?.reduce(
        (totalLength, product) =>
          product?.id === parseInt(selectedProductId)
            ? (totalLength +=
              product.testPanels?.reduce(
                (panelLength, panel) =>
                  (panelLength += panel?.biomarkers?.length || 0),
                0
              ) || 0)
            : totalLength,
        0
      );

      // Calculate buildProductsLength
      const buildProductsLength = selectedOrder.buildProducts?.reduce(
        (totalLength, product) =>
          product?.id === parseInt(selectedProductId)
            ? (totalLength += product.biomarkers?.length || 0)
            : totalLength,
        0
      );

      return { mainProductsLength, buildProductsLength };
    }

    // If the order is not found, return default lengths (0)
    return { mainProductsLength: 0, buildProductsLength: 0 };
  };

  // Usage example:

  const calculateBiomarkerLengthUntilSelectedId = (index) => {
    let totalBiomarkerLength = 0;
    for (const item of productTestPanelsOrBiomarkers) {
      if (item.id === selectedPanel?.id) {
        break; // Stop iterating when the selectedPanel?.id is found, without adding its biomarker length
      }
      if (item.biomarkers) {
        totalBiomarkerLength += item.biomarkers.length;
      }
    }
    const myIndex = totalBiomarkerLength + index;
    return myIndex;
  };

  const { mainProductsLength, buildProductsLength } = getBiomarkersLength(selectedProductIdForLength);

  const findStatus = (result, optMinValue, optMaxValue) => {
    // Calculate the range percentages
    const range = optMaxValue - optMinValue;
    const lowerThreshold = optMinValue + (range * 0.2);
    const upperThreshold = optMaxValue - (range * 0.2);

    if (result >= lowerThreshold && result <= upperThreshold) {
      return "desirable";
    } else if (result < lowerThreshold || result > upperThreshold) {
      if (result < optMinValue || result > optMaxValue) {
        return "abnormal"
      } else {
        return "atRisk"
      }
    }
  }

  const handleRecommendationChange = (e) => {
    const searchValue = e.target.value
    // console.log("searchValue", searchValue)
    setRecommendationSearch(searchValue)
    // let filteredRecommendations =
    if (searchValue.length > 0) {
      let searchedFiltered = allRecommendations.filter((recom) => recom?.title.toLowerCase().includes(searchValue.toLowerCase()))
      console.log('searchedFiltered', searchedFiltered)
      let selectedIds = selectedRecommendations.map((recom => recom.id))
      let selectedFiltered = searchedFiltered.filter(item => !selectedIds.includes(item.id))
      setFilteredRecommendations(selectedFiltered)
    }
    else {
      setFilteredRecommendations([])

    }
  }

  const removeSelected = (index, item) => {
    const currentlySelected = [...selectedRecommendations]
    currentlySelected.splice(index, 1)
    setSelectedRecommendations(currentlySelected)
    if (item.title.toLowerCase().includes(recommendationSearch.toLowerCase())) {
      const currentlyFiltered = [...filteredRecommendations]
      currentlyFiltered.push(item)
      setFilteredRecommendations(currentlyFiltered)
    }


  }

  const addRecommendation = (item) => {
    if (selectedRecommendations.length <= 4) {
      const currentlySelected = [...selectedRecommendations]
      currentlySelected.push(item)
      setSelectedRecommendations(currentlySelected)

      const updatedFiltered = filteredRecommendations.filter((recom) => recom.id !== item.id)
      setFilteredRecommendations(updatedFiltered)
    } else {
      setPopupMessage("Can not add more than 5 recommendations. Please remove a selected recommendation to add a new one.");
      setLoading(true);
      setStatus(true);
    }


  }

  const toggleActive = () => {
    setIsActive(!isActive);
  };

  const toggleShowAll = () => {
    setShowAll(!showAll);
  };

  useEffect(() => {

    const updatedResults = Array.from(
      { length: mainProductsLength },
      (_, index) => ({
        testPanelID: null,
        biomarkerID: null,
        result: "",
        refMinValue: "",
        refMaxValue: "",
        optMinValue: "",
        optMaxValue: "",
        finalResultPercentage: 0,
        optMinPercenatge: 0,
        optMaxPercentage: 0,
      })
    );

    setCustomerAddTest((prevCustomerAddTest) => ({
      ...prevCustomerAddTest,
      results: updatedResults,
    }));
  }, [mainProductsLength]);


  // Example usage:
  useEffect(() => {
    handleProductChange(productId);
    setSelectedPanel("");
  }, [productId]);

  useEffect(() => {
    if (location?.state) {
      const value = location?.state;
      setCustomerAddTest({
        customerID: value?.id,
      });
      setCustomerName(
        value?.firstName
          ? value?.firstName + " " + (value?.lastName ? value?.lastName : "")
          : value?.lastName
            ? value?.lastName
            : ""
      );

      fetchProductname(value.id);
      setGender(value?.gender);
      const age = calculateAge(value?.dob);
      setGetAge(age);
    }

    if (data?.data?.length > 0) {
      setAllPractitioner(data?.data);
    }
  }, [data]);

  //  GET ALL RECOMMENDATIONS
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/recommendation/get-recommendation-test`, config);
        console.log("res>>>", res);
        let allRecom = res?.data?.recommendations
        let filteredRecom = allRecom.filter(rec => rec.id !== 62)
        setAllRecommendations(filteredRecom)
      } catch (error) {
        console.error("ERROR", error);
      }
    })();

  }, []);



  return (
    <div className="dashboards">
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side pt-5 table-boxes">
            <div className="content-main-pareny-customer-add-test">
              <div className="left-customer-add-test">
                <Link to="/CustomerRequest">
                  <i className="fa-solid fa-chevron-left backchev-customer-add-test"></i>
                </Link>
              </div>
              <div className="right-customer-add-test">
                <div className="right-first-box-customer-add-test">
                  <div className="right-first-box-customer-add-test-header gapp-right-customer-right-add-test">
                    <h5 className="text-white mb-0 cust-add-test-head">Details</h5>
                  </div>
                  <div className="body-right-first-box-customer-add-test-header gapp-right-customer-right-add-test">
                    <div className="customer-add-test-input-label-parent">
                      <label htmlFor="">Customer Name</label>
                      <input
                        type="text"
                        placeholder="Customer Name"
                        value={custonmerName}
                      />
                    </div>
                    <div className="customer-add-test-input-label-parent">
                      <label htmlFor="">Practitioner Name</label>

                      <select
                        name="practitionerID"
                        value={customerAddTest?.practitionerID}
                        onChange={(e) =>
                          setCustomerAddTest({
                            ...customerAddTest,
                            practitionerID: e.target.value,
                          })
                        }
                      >
                        <option value="">Select Practitioner</option>
                        {allPractitioner?.map((item, index) => (
                          <option key={index} value={item.Practitioner.id}>
                            {item?.Practitioner?.firstName
                              ? item?.Practitioner?.firstName +
                              " " +
                              (item?.Practitioner?.lastName ? item?.Practitioner?.lastName : "")
                              : item?.Practitioner?.lastName
                                ? item?.Practitioner?.lastName
                                : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="customer-add-test-input-label-parent">
                      <label htmlFor="">Test Name</label>
                      <select
                        value={customerAddTest?.productID || "0"}
                        onChange={(e) =>
                          setCustomerAddTest({
                            ...customerAddTest,
                            productID: e.target.value,
                          })
                        }
                      >
                        <option value="0" selected>
                          Select Test Name
                        </option>
                        {productDetails?.map((item, index) => (
                          <option key={index} value={item.id}>
                            {item?.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="customer-add-test-input-label-parent">
                      <label htmlFor="">Summary</label>
                      <textarea
                        placeholder="Summary"
                        value={customerAddTest?.summary}
                        onChange={(e) =>
                          setCustomerAddTest({
                            ...customerAddTest,
                            summary: e.target.value,
                          })
                        }
                      ></textarea>
                    </div>
                    <div className="customer-add-test-input-label-parent">
                      <label htmlFor="">Collection Date</label>
                      <input
                        type="date"
                        placeholder="DD/MM/YY"
                        min={new Date().toISOString().split("T")[0]}
                        value={customerAddTest?.collectionData}
                        onChange={(e) =>
                          setCustomerAddTest({
                            ...customerAddTest,
                            collectionData: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="d-flex justify-content-end">
                      {/* <button className="update-btn-customer-add-test">
                        Update
                      </button> */}
                    </div>
                  </div>
                </div>
                <div className="second-box-customer-add-test">
                  <div className="second-box-heading text-center">
                    <h5
                      className=" mb-0 fw-semibold"
                      style={{ color: "var(--Slate)" }}
                    >
                      Test Result
                    </h5>
                  </div>

                  {productTestPanelsOrBiomarkers[0]?.biomarkers ? (
                    <div className="second-box-select">
                      <select
                        value={selectedPanel?.id}
                        // value={customerAddTest?.results?.testPanelID}
                        onChange={handlePanelChange}
                      >
                        <option value={0}> Select Test Panel </option>
                        {productTestPanelsOrBiomarkers?.map((item, index) => (
                          <option key={index} value={item?.id}>
                            {item?.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <>
                      {/* <div className="second-box-select">
                      <select style={{ cursor: "not-allowed" }} disabled>
                        <option style={{ opacity: "1" }}>
                          Select Test Panel
                        </option>
                      </select>
                    </div> */}
                      {productTestPanelsOrBiomarkers &&
                        productTestPanelsOrBiomarkers?.length > 0 &&
                        productTestPanelsOrBiomarkers?.map(
                          (biomarker, index) => (

                            <React.Fragment key={biomarker.id}>
                              {console.log(index, "ajfiafiasfaisj")}
                              <div
                                className="mid-heading-second-box text-center mt-5"
                                key={index}
                              >
                                <h5
                                  className=" mb-0 fw-semibold "
                                  style={{ color: "var(--Slate)" }}
                                >
                                  {biomarker.name}
                                  <span className=" mid-heading-level-pad"></span>{" "}
                                  {biomarker.units}
                                </h5>
                              </div>
                              <div className="range-of-second-box range-sld d-flex justify-content-center biomarker-slider">
                                <Box sx={{ width: 600, position: "relative" }}>
                                  <HealthRangeSlider
                                    finalResult={
                                      customerAddTest?.results?.[index]
                                        ? customerAddTest?.results?.[index]
                                          ?.finalResultPercentage
                                        : ""
                                    }
                                    opt_Min={
                                      customerAddTest?.results?.[index]
                                        ? customerAddTest?.results?.[index]
                                          ?.optMinPercenatge
                                        : ""
                                    }
                                    opt_Max={
                                      customerAddTest?.results?.[index]
                                        ? customerAddTest?.results?.[index]
                                          ?.optMaxPercentage
                                        : ""
                                    }
                                  />
                                </Box>
                              </div>

                              <div className="para-second-box">
                                <p>
                                  {(() => {
                                    switch (gender) {
                                      case "Male":
                                        return (
                                          <span>{biomarker.male_desc}</span>
                                        );
                                      case "Female":
                                        return (
                                          <span>{biomarker.female_desc}</span>
                                        );
                                      default:
                                        return <span>{biomarker.desc}</span>;
                                    }
                                  })()}
                                </p>
                              </div>

                              {(() => {
                                switch (gender) {
                                  case "Male":
                                    return (
                                      <>
                                        {(() => {
                                          switch (true) {
                                            case getAge >= 0 && getAge <= 18:
                                              return (
                                                <>
                                                  <div className="second-box-label-input-parent">
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Ref.Min
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.childrenMaleReferences
                                                            ? JSON.parse(
                                                              biomarker.childrenMaleReferences
                                                            )?.min
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Ref.Max
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.childrenMaleReferences
                                                            ? JSON.parse(
                                                              biomarker.childrenMaleReferences
                                                            )?.max
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Opt.Min
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>

                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.childrenMaleOptimal
                                                            ? JSON.parse(
                                                              biomarker.childrenMaleOptimal
                                                            )?.min
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Opt.Max
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.childrenMaleOptimal
                                                            ? JSON.parse(
                                                              biomarker.childrenMaleOptimal
                                                            )?.max
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                  </div>
                                                  <div className="result-second-box-parent d-flex justify-content-center">
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Result
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          customerAddTest?.results
                                                            ? customerAddTest?.results[index]?.result
                                                            : ""
                                                        }
                                                        onChange={(e) => {
                                                          const result =
                                                            e.target.value;

                                                          // Calculate percentage
                                                          const percentage =
                                                            calculatePercentage(
                                                              result !==
                                                                undefined
                                                                ? result
                                                                : 0,
                                                              biomarker?.childrenMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.childrenMaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.childrenMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.childrenMaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          const optimaMinPercentage =
                                                            calculatePercentage(
                                                              biomarker?.childrenMaleOptimal
                                                                ? JSON.parse(
                                                                  biomarker.childrenMaleOptimal
                                                                )?.min
                                                                : 0,
                                                              biomarker?.childrenMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.childrenMaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.childrenMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.childrenMaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          const optimaMaxpercentage =
                                                            calculatePercentage(
                                                              biomarker?.childrenMaleOptimal
                                                                ? JSON.parse(
                                                                  biomarker.childrenMaleOptimal
                                                                )?.max
                                                                : 0,
                                                              biomarker?.childrenMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.childrenMaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.childrenMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.childrenMaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          // Call your other function
                                                          handleWithOutTestPanelResultChange(
                                                            index,
                                                            result,
                                                            biomarker?.id,
                                                            biomarker?.name,
                                                            percentage,
                                                            optimaMinPercentage,
                                                            optimaMaxpercentage,
                                                            JSON.parse(
                                                              biomarker.childrenMaleReferences
                                                            ).min,
                                                            JSON.parse(
                                                              biomarker.childrenMaleReferences
                                                            ).max,
                                                            JSON.parse(
                                                              biomarker.childrenMaleOptimal
                                                            )?.min,
                                                            JSON.parse(
                                                              biomarker.childrenMaleOptimal
                                                            )?.max
                                                          );
                                                        }}
                                                      />
                                                    </div>
                                                  </div>
                                                </>
                                              );
                                            case getAge >= 19 && getAge <= 49:
                                              return (
                                                <>
                                                  <div className="second-box-label-input-parent">
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Ref.Min
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.adultMaleReferences
                                                            ? JSON.parse(
                                                              biomarker.adultMaleReferences
                                                            )?.min
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Ref.Max
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.adultMaleReferences
                                                            ? JSON.parse(
                                                              biomarker.adultMaleReferences
                                                            )?.max
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Opt.Min
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>

                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.adultMaleOptimal
                                                            ? JSON.parse(
                                                              biomarker.adultMaleOptimal
                                                            )?.min
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Opt.Max
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.adultMaleOptimal
                                                            ? JSON.parse(
                                                              biomarker.adultMaleOptimal
                                                            )?.max
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                  </div>
                                                  <div className="result-second-box-parent d-flex justify-content-center">
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Result
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>

                                                      <input
                                                        type="text"
                                                        value={
                                                          customerAddTest?.results
                                                            ? customerAddTest?.results[index]?.result
                                                            : ""
                                                        }
                                                        onChange={(e) => {
                                                          const result =
                                                            e.target.value;

                                                          // Calculate percentage
                                                          const percentage =
                                                            calculatePercentage(
                                                              result !==
                                                                undefined
                                                                ? result
                                                                : 0,
                                                              biomarker?.adultMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.adultMaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.adultMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.adultMaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          const optimaMinPercentage =
                                                            calculatePercentage(
                                                              biomarker?.adultMaleOptimal
                                                                ? JSON.parse(
                                                                  biomarker.adultMaleOptimal
                                                                )?.min
                                                                : 0,
                                                              biomarker?.adultMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.adultMaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.adultMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.adultMaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          const optimaMaxpercentage =
                                                            calculatePercentage(
                                                              biomarker?.adultMaleOptimal
                                                                ? JSON.parse(
                                                                  biomarker.adultMaleOptimal
                                                                )?.max
                                                                : 0,
                                                              biomarker?.adultMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.adultMaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.adultMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.adultMaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          // Call your other function
                                                          handleWithOutTestPanelResultChange(
                                                            index,
                                                            result,
                                                            biomarker?.id,
                                                            biomarker?.name,
                                                            percentage,
                                                            optimaMinPercentage,
                                                            optimaMaxpercentage,
                                                            JSON.parse(
                                                              biomarker.adultMaleReferences
                                                            ).min,
                                                            JSON.parse(
                                                              biomarker.adultMaleReferences
                                                            ).max,
                                                            JSON.parse(
                                                              biomarker.adultMaleOptimal
                                                            )?.min,
                                                            JSON.parse(
                                                              biomarker.adultMaleOptimal
                                                            )?.max
                                                          );
                                                        }}
                                                      />
                                                    </div>
                                                  </div>
                                                </>
                                              );
                                            case getAge >= 50 && getAge <= 999:
                                              return (
                                                <>
                                                  <div className="second-box-label-input-parent">
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Ref.Min
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.elderMaleReferences
                                                            ? JSON.parse(
                                                              biomarker.elderMaleReferences
                                                            )?.min
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Ref.Max
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.elderMaleReferences
                                                            ? JSON.parse(
                                                              biomarker.elderMaleReferences
                                                            )?.max
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Opt.Min
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>

                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.elderMaleOptimal
                                                            ? JSON.parse(
                                                              biomarker.elderMaleOptimal
                                                            )?.min
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Opt.Max
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.elderMaleOptimal
                                                            ? JSON.parse(
                                                              biomarker.elderMaleOptimal
                                                            )?.max
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                  </div>
                                                  <div className="result-second-box-parent d-flex justify-content-center">
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Result
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          customerAddTest?.results
                                                            ? customerAddTest?.results[index]?.result
                                                            : ""
                                                        }
                                                        onChange={(e) => {
                                                          const result =
                                                            e.target.value;

                                                          // Calculate percentage
                                                          const percentage =
                                                            calculatePercentage(
                                                              result !==
                                                                undefined
                                                                ? result
                                                                : 0,
                                                              biomarker?.elderMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.elderMaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.elderMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.elderMaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          const optimaMinPercentage =
                                                            calculatePercentage(
                                                              biomarker?.elderMaleOptimal
                                                                ? JSON.parse(
                                                                  biomarker.elderMaleOptimal
                                                                )?.min
                                                                : 0,
                                                              biomarker?.elderMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.elderMaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.elderMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.elderMaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          const optimaMaxpercentage =
                                                            calculatePercentage(
                                                              biomarker?.elderMaleOptimal
                                                                ? JSON.parse(
                                                                  biomarker.elderMaleOptimal
                                                                )?.max
                                                                : 0,
                                                              biomarker?.elderMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.elderMaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.elderMaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.elderMaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          // Call your other function
                                                          handleWithOutTestPanelResultChange(
                                                            index,
                                                            result,
                                                            biomarker?.id,
                                                            biomarker?.name,
                                                            percentage,
                                                            optimaMinPercentage,
                                                            optimaMaxpercentage,

                                                            JSON.parse(
                                                              biomarker.elderMaleReferences
                                                            ).min,
                                                            JSON.parse(
                                                              biomarker.elderMaleReferences
                                                            ).max,
                                                            JSON.parse(
                                                              biomarker.elderMaleOptimal
                                                            )?.min,
                                                            JSON.parse(
                                                              biomarker.elderMaleOptimal
                                                            )?.max
                                                          );
                                                        }}
                                                      />
                                                    </div>
                                                  </div>
                                                </>
                                              );
                                            default:
                                              return NULL;
                                          }
                                        })()}
                                      </>
                                    );
                                  case "Female":
                                    return (
                                      <>
                                        {(() => {
                                          switch (true) {
                                            case getAge >= 0 && getAge <= 18:
                                              return (
                                                <>
                                                  <div className="second-box-label-input-parent">
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Ref.Min
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.childrenFemaleReferences
                                                            ? JSON.parse(
                                                              biomarker.childrenFemaleReferences
                                                            )?.min
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Ref.Max
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.childrenFemaleReferences
                                                            ? JSON.parse(
                                                              biomarker.childrenFemaleReferences
                                                            )?.max
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Opt.Min
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>

                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.childrenFemaleOptimal
                                                            ? JSON.parse(
                                                              biomarker.childrenFemaleOptimal
                                                            )?.min
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Opt.Max
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.childrenFemaleOptimal
                                                            ? JSON.parse(
                                                              biomarker.childrenFemaleOptimal
                                                            )?.max
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                  </div>
                                                  <div className="result-second-box-parent d-flex justify-content-center">
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Result
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          customerAddTest?.results
                                                            ? customerAddTest?.results[index]?.result
                                                            : ""
                                                        }
                                                        onChange={(e) => {
                                                          const result =
                                                            e.target.value;

                                                          // Calculate percentage
                                                          const percentage =
                                                            calculatePercentage(
                                                              result !==
                                                                undefined
                                                                ? result
                                                                : 0,
                                                              biomarker?.childrenFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.childrenFemaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.childrenFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.childrenFemaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          const optimaMinPercentage =
                                                            calculatePercentage(
                                                              biomarker?.childrenFemaleOptimal
                                                                ? JSON.parse(
                                                                  biomarker.childrenFemaleOptimal
                                                                )?.min
                                                                : 0,
                                                              biomarker?.childrenFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.childrenFemaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.childrenFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.childrenFemaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          const optimaMaxpercentage =
                                                            calculatePercentage(
                                                              biomarker?.childrenFemaleOptimal
                                                                ? JSON.parse(
                                                                  biomarker.childrenFemaleOptimal
                                                                )?.max
                                                                : 0,
                                                              biomarker?.childrenFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.childrenFemaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.childrenFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.childrenFemaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          // Call your other function
                                                          handleWithOutTestPanelResultChange(
                                                            index,
                                                            result,
                                                            biomarker?.id,
                                                            biomarker?.name,
                                                            percentage,
                                                            optimaMinPercentage,
                                                            optimaMaxpercentage,

                                                            JSON.parse(
                                                              biomarker.childrenFemaleReferences
                                                            ).min,
                                                            JSON.parse(
                                                              biomarker.childrenFemaleReferences
                                                            ).max,
                                                            JSON.parse(
                                                              biomarker.childrenFemaleOptimal
                                                            )?.min,
                                                            JSON.parse(
                                                              biomarker.childrenFemaleOptimal
                                                            )?.max
                                                          );
                                                        }}
                                                      />
                                                    </div>
                                                  </div>
                                                </>
                                              );
                                            case getAge >= 19 && getAge <= 49:
                                              return (
                                                <>
                                                  <div className="second-box-label-input-parent">
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Ref.Min
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.adultFemaleReferences
                                                            ? JSON.parse(
                                                              biomarker.adultFemaleReferences
                                                            )?.min
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Ref.Max
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.adultFemaleReferences
                                                            ? JSON.parse(
                                                              biomarker.adultFemaleReferences
                                                            )?.max
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Opt.Min
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>

                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.adultFemaleOptimal
                                                            ? JSON.parse(
                                                              biomarker.adultFemaleOptimal
                                                            )?.min
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Opt.Max
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.adultFemaleOptimal
                                                            ? JSON.parse(
                                                              biomarker.adultFemaleOptimal
                                                            )?.max
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                  </div>
                                                  <div className="result-second-box-parent d-flex justify-content-center">
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Result
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          customerAddTest?.results
                                                            ? customerAddTest?.results[index]?.result
                                                            : ""
                                                        }
                                                        onChange={(e) => {
                                                          const result =
                                                            e.target.value;

                                                          // Calculate percentage
                                                          const percentage =
                                                            calculatePercentage(
                                                              result !==
                                                                undefined
                                                                ? result
                                                                : 0,
                                                              biomarker?.adultFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.adultFemaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.adultFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.adultFemaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          const optimaMinPercentage =
                                                            calculatePercentage(
                                                              biomarker?.adultFemaleOptimal
                                                                ? JSON.parse(
                                                                  biomarker.adultFemaleOptimal
                                                                )?.min
                                                                : 0,
                                                              biomarker?.adultFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.adultFemaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.adultFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.adultFemaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          const optimaMaxpercentage =
                                                            calculatePercentage(
                                                              biomarker?.adultFemaleOptimal
                                                                ? JSON.parse(
                                                                  biomarker.adultFemaleOptimal
                                                                )?.max
                                                                : 0,
                                                              biomarker?.adultFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.adultFemaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.adultFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.adultFemaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          // Call your other function
                                                          handleWithOutTestPanelResultChange(
                                                            index,
                                                            result,
                                                            biomarker?.id,
                                                            biomarker?.name,
                                                            percentage,
                                                            optimaMinPercentage,
                                                            optimaMaxpercentage,

                                                            JSON.parse(
                                                              biomarker.adultFemaleReferences
                                                            ).min,
                                                            JSON.parse(
                                                              biomarker.adultFemaleReferences
                                                            ).max,
                                                            JSON.parse(
                                                              biomarker.adultFemaleOptimal
                                                            )?.min,
                                                            JSON.parse(
                                                              biomarker.adultFemaleOptimal
                                                            )?.max
                                                          );
                                                        }}
                                                      />
                                                    </div>
                                                  </div>
                                                </>
                                              );
                                            case getAge >= 50 && getAge <= 999:
                                              return (
                                                <>
                                                  <div className="second-box-label-input-parent">
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Ref.Min
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.elderFemaleReferences
                                                            ? JSON.parse(
                                                              biomarker.elderFemaleReferences
                                                            )?.min
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Ref.Max
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.elderFemaleReferences
                                                            ? JSON.parse(
                                                              biomarker.elderFemaleReferences
                                                            )?.max
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Opt.Min
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>

                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.elderFemaleOptimal
                                                            ? JSON.parse(
                                                              biomarker.elderFemaleOptimal
                                                            )?.min
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Opt.Max
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          biomarker?.elderFemaleOptimal
                                                            ? JSON.parse(
                                                              biomarker.elderFemaleOptimal
                                                            )?.max
                                                            : ""
                                                        }
                                                      />
                                                    </div>
                                                  </div>
                                                  <div className="result-second-box-parent d-flex justify-content-center">
                                                    <div className="second-box-label-input">
                                                      <label htmlFor="">
                                                        Result
                                                        <span>
                                                          <i className="fa-solid fa-chevron-left"></i>
                                                        </span>
                                                      </label>
                                                      <input
                                                        type="text"
                                                        value={
                                                          customerAddTest?.results
                                                            ? customerAddTest?.results[index]?.result
                                                            : ""
                                                        }
                                                        onChange={(e) => {
                                                          const result =
                                                            e.target.value;

                                                          // Calculate percentage
                                                          const percentage =
                                                            calculatePercentage(
                                                              result !==
                                                                undefined
                                                                ? result
                                                                : 0,
                                                              biomarker?.elderFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.elderFemaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.elderFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.elderFemaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          const optimaMinPercentage =
                                                            calculatePercentage(
                                                              biomarker?.elderFemaleOptimal
                                                                ? JSON.parse(
                                                                  biomarker.elderFemaleOptimal
                                                                )?.min
                                                                : 0,
                                                              biomarker?.elderFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.elderFemaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.elderFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.elderFemaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          const optimaMaxpercentage =
                                                            calculatePercentage(
                                                              biomarker?.elderFemaleOptimal
                                                                ? JSON.parse(
                                                                  biomarker.elderFemaleOptimal
                                                                )?.max
                                                                : 0,
                                                              biomarker?.elderFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.elderFemaleReferences
                                                                )?.min
                                                                : 0,
                                                              biomarker?.elderFemaleReferences
                                                                ? JSON.parse(
                                                                  biomarker.elderFemaleReferences
                                                                )?.max
                                                                : 0
                                                            );

                                                          // Call your other function
                                                          handleWithOutTestPanelResultChange(
                                                            index,
                                                            result,
                                                            biomarker?.id,
                                                            biomarker?.name,
                                                            percentage,
                                                            optimaMinPercentage,
                                                            optimaMaxpercentage,

                                                            JSON.parse(
                                                              biomarker.elderFemaleReferences
                                                            ).min,
                                                            JSON.parse(
                                                              biomarker.elderFemaleReferences
                                                            ).max,
                                                            JSON.parse(
                                                              biomarker.elderFemaleOptimal
                                                            )?.min,
                                                            JSON.parse(
                                                              biomarker.elderFemaleOptimal
                                                            )?.max
                                                          );
                                                        }}
                                                      />
                                                    </div>
                                                  </div>
                                                </>
                                              );
                                            default:
                                              return null;
                                          }
                                        })()}
                                      </>
                                    );
                                  default:
                                    return null;
                                }
                              })()}
                            </React.Fragment>
                          )
                        )}
                    </>
                  )}

                  {selectedPanel && (
                    <>
                      {/* Render biomarkers associated with the selected panel */}
                      {
                        selectedPanel?.biomarkers &&
                        selectedPanel?.biomarkers.length > 0 &&
                        selectedPanel?.biomarkers?.map((biomarker, index) => (
                          <React.Fragment key={biomarker.id}>
                            <div
                              className="mid-heading-second-box text-center mt-5"
                              key={index}
                            >
                              <h5
                                className=" mb-0 fw-semibold "
                                style={{ color: "var(--Slate)" }}
                              >
                                {biomarker.name}
                                <span className=" mid-heading-level-pad">
                                  40
                                </span>{" "}
                                {biomarker.units}
                              </h5>
                            </div>
                            <div className="range-of-second-box range-sld d-flex justify-content-center biomarker-slider">
                              <Box sx={{ width: 600, position: "relative" }}>
                                <HealthRangeSlider
                                  finalResult={
                                    customerAddTest?.results[
                                      calculateBiomarkerLengthUntilSelectedId(
                                        index
                                      )
                                    ]
                                      ? customerAddTest?.results[
                                        calculateBiomarkerLengthUntilSelectedId(
                                          index
                                        )
                                      ]?.finalResultPercentage
                                      : ""
                                  }
                                  opt_Min={
                                    customerAddTest?.results[
                                      calculateBiomarkerLengthUntilSelectedId(
                                        index
                                      )
                                    ]
                                      ? customerAddTest?.results[
                                        calculateBiomarkerLengthUntilSelectedId(
                                          index
                                        )
                                      ]?.optMinPercenatge
                                      : ""
                                  }
                                  opt_Max={
                                    customerAddTest?.results[
                                      calculateBiomarkerLengthUntilSelectedId(
                                        index
                                      )
                                    ]
                                      ? customerAddTest?.results[
                                        calculateBiomarkerLengthUntilSelectedId(
                                          index
                                        )
                                      ]?.optMaxPercentage
                                      : ""
                                  }
                                />
                              </Box>
                            </div>

                            <div className="para-second-box">
                              <p>
                                {(() => {
                                  switch (gender) {
                                    case "Male":
                                      return <span>{biomarker.male_desc}</span>;
                                    case "Female":
                                      return (
                                        <span>{biomarker.female_desc}</span>
                                      );
                                    default:
                                      return <span>{biomarker.desc}</span>;
                                  }
                                })()}
                              </p>
                            </div>

                            {(() => {
                              switch (gender) {
                                case "Male":
                                  return (
                                    <>
                                      {(() => {
                                        switch (true) {
                                          case getAge >= 0 && getAge <= 18:
                                            return (
                                              <>
                                                <div className="second-box-label-input-parent">
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Ref.Min
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.childrenMaleReferences
                                                          ? JSON.parse(
                                                            biomarker.childrenMaleReferences
                                                          )?.min
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Ref.Max
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.childrenMaleReferences
                                                          ? JSON.parse(
                                                            biomarker.childrenMaleReferences
                                                          )?.max
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Opt.Min
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>

                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.childrenMaleOptimal
                                                          ? JSON.parse(
                                                            biomarker.childrenMaleOptimal
                                                          )?.min
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Opt.Max
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.childrenMaleOptimal
                                                          ? JSON.parse(
                                                            biomarker.childrenMaleOptimal
                                                          )?.max
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                </div>
                                                <div className="result-second-box-parent d-flex justify-content-center">
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Result
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        customerAddTest
                                                          ?.results[
                                                          calculateBiomarkerLengthUntilSelectedId(
                                                            index
                                                          )
                                                        ]
                                                          ? customerAddTest
                                                            ?.results[
                                                            calculateBiomarkerLengthUntilSelectedId(
                                                              index
                                                            )
                                                          ]?.result
                                                          : ""
                                                      }
                                                      onChange={(e) => {
                                                        const result =
                                                          e.target.value;

                                                        // Calculate percentage
                                                        const percentage =
                                                          calculatePercentage(
                                                            result !== undefined
                                                              ? result
                                                              : 0,
                                                            biomarker?.childrenMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.childrenMaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.childrenMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.childrenMaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        const optimaMinPercentage =
                                                          calculatePercentage(
                                                            biomarker?.childrenMaleOptimal
                                                              ? JSON.parse(
                                                                biomarker.childrenMaleOptimal
                                                              )?.min
                                                              : 0,
                                                            biomarker?.childrenMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.childrenMaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.childrenMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.childrenMaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        const optimaMaxpercentage =
                                                          calculatePercentage(
                                                            biomarker?.childrenMaleOptimal
                                                              ? JSON.parse(
                                                                biomarker.childrenMaleOptimal
                                                              )?.max
                                                              : 0,
                                                            biomarker?.childrenMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.childrenMaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.childrenMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.childrenMaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        // Call your other function
                                                        handleWithTestPanelResultChange(
                                                          index,
                                                          result,
                                                          percentage,
                                                          optimaMinPercentage,
                                                          optimaMaxpercentage,
                                                          JSON.parse(
                                                            biomarker.childrenMaleReferences
                                                          ).min,
                                                          JSON.parse(
                                                            biomarker.childrenMaleReferences
                                                          ).max,
                                                          JSON.parse(
                                                            biomarker.childrenMaleOptimal
                                                          )?.min,
                                                          JSON.parse(
                                                            biomarker.childrenMaleOptimal
                                                          )?.max
                                                        );
                                                      }}
                                                    />
                                                  </div>
                                                </div>
                                                <div class="para-second-box">
                                                  <p>
                                                    <span>
                                                      Result can not be less
                                                      than Ref.Min value.
                                                    </span>
                                                  </p>
                                                </div>
                                              </>
                                            );
                                          case getAge >= 19 && getAge <= 49:
                                            return (
                                              <>
                                                <div className="second-box-label-input-parent">
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Ref.Min
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.adultMaleReferences
                                                          ? JSON.parse(
                                                            biomarker.adultMaleReferences
                                                          )?.min
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Ref.Max
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.adultMaleReferences
                                                          ? JSON.parse(
                                                            biomarker.adultMaleReferences
                                                          )?.max
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Opt.Min
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>

                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.adultMaleOptimal
                                                          ? JSON.parse(
                                                            biomarker.adultMaleOptimal
                                                          )?.min
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Opt.Max
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.adultMaleOptimal
                                                          ? JSON.parse(
                                                            biomarker.adultMaleOptimal
                                                          )?.max
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                </div>
                                                <div className="result-second-box-parent d-flex justify-content-center">
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Result
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        customerAddTest
                                                          ?.results[
                                                          calculateBiomarkerLengthUntilSelectedId(
                                                            index
                                                          )
                                                        ]
                                                          ? customerAddTest
                                                            ?.results[
                                                            calculateBiomarkerLengthUntilSelectedId(
                                                              index
                                                            )
                                                          ]?.result
                                                          : ""
                                                      }
                                                      onChange={(e) => {
                                                        const result =
                                                          e.target.value;

                                                        // Calculate percentage
                                                        const percentage =
                                                          calculatePercentage(
                                                            result !== undefined
                                                              ? result
                                                              : 0,
                                                            biomarker?.adultMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.adultMaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.adultMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.adultMaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        const optimaMinPercentage =
                                                          calculatePercentage(
                                                            biomarker?.adultMaleOptimal
                                                              ? JSON.parse(
                                                                biomarker.adultMaleOptimal
                                                              )?.min
                                                              : 0,
                                                            biomarker?.adultMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.adultMaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.adultMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.adultMaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        const optimaMaxpercentage =
                                                          calculatePercentage(
                                                            biomarker?.adultMaleOptimal
                                                              ? JSON.parse(
                                                                biomarker.adultMaleOptimal
                                                              )?.max
                                                              : 0,
                                                            biomarker?.adultMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.adultMaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.adultMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.adultMaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        // Call your other function
                                                        handleWithTestPanelResultChange(
                                                          index,
                                                          result,
                                                          percentage,
                                                          optimaMinPercentage,
                                                          optimaMaxpercentage,
                                                          JSON.parse(
                                                            biomarker.adultMaleReferences
                                                          ).min,
                                                          JSON.parse(
                                                            biomarker.adultMaleReferences
                                                          ).max,
                                                          JSON.parse(
                                                            biomarker.adultMaleOptimal
                                                          )?.min,
                                                          JSON.parse(
                                                            biomarker.adultMaleOptimal
                                                          )?.max
                                                        );
                                                      }}
                                                    />
                                                  </div>
                                                </div>
                                                <div class="para-second-box">
                                                  <p>
                                                    <span>
                                                      Result can not be less
                                                      than Ref.Min value.
                                                    </span>
                                                  </p>
                                                </div>
                                              </>
                                            );
                                          case getAge >= 50 && getAge <= 999:
                                            return (
                                              <>
                                                <div className="second-box-label-input-parent">
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Ref.Min
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.elderMaleReferences
                                                          ? JSON.parse(
                                                            biomarker.elderMaleReferences
                                                          )?.min
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Ref.Max
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.elderMaleReferences
                                                          ? JSON.parse(
                                                            biomarker.elderMaleReferences
                                                          )?.max
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Opt.Min
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>

                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.elderMaleOptimal
                                                          ? JSON.parse(
                                                            biomarker.elderMaleOptimal
                                                          )?.min
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Opt.Max
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.elderMaleOptimal
                                                          ? JSON.parse(
                                                            biomarker.elderMaleOptimal
                                                          )?.max
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                </div>
                                                <div className="result-second-box-parent d-flex justify-content-center">
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Result
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        customerAddTest
                                                          ?.results[
                                                          calculateBiomarkerLengthUntilSelectedId(
                                                            index
                                                          )
                                                        ]
                                                          ? customerAddTest
                                                            ?.results[
                                                            calculateBiomarkerLengthUntilSelectedId(
                                                              index
                                                            )
                                                          ]?.result
                                                          : ""
                                                      }
                                                      onChange={(e) => {
                                                        const result =
                                                          e.target.value;

                                                        // Calculate percentage
                                                        const percentage =
                                                          calculatePercentage(
                                                            result !== undefined
                                                              ? result
                                                              : 0,
                                                            biomarker?.elderMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.elderMaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.elderMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.elderMaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        const optimaMinPercentage =
                                                          calculatePercentage(
                                                            biomarker?.elderMaleOptimal
                                                              ? JSON.parse(
                                                                biomarker.elderMaleOptimal
                                                              )?.min
                                                              : 0,
                                                            biomarker?.elderMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.elderMaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.elderMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.elderMaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        const optimaMaxpercentage =
                                                          calculatePercentage(
                                                            biomarker?.elderMaleOptimal
                                                              ? JSON.parse(
                                                                biomarker.elderMaleOptimal
                                                              )?.max
                                                              : 0,
                                                            biomarker?.elderMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.elderMaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.elderMaleReferences
                                                              ? JSON.parse(
                                                                biomarker.elderMaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        // Call your other function
                                                        handleWithTestPanelResultChange(
                                                          index,
                                                          result,
                                                          percentage,
                                                          optimaMinPercentage,
                                                          optimaMaxpercentage,
                                                          JSON.parse(
                                                            biomarker.elderMaleReferences
                                                          ).min,
                                                          JSON.parse(
                                                            biomarker.elderMaleReferences
                                                          ).max,
                                                          JSON.parse(
                                                            biomarker.elderMaleOptimal
                                                          )?.min,
                                                          JSON.parse(
                                                            biomarker.elderMaleOptimal
                                                          )?.max
                                                        );
                                                      }}
                                                    />
                                                  </div>
                                                </div>

                                                <div class="para-second-box">
                                                  <p>
                                                    <span>
                                                      Result can not be less
                                                      than Ref.Min value.
                                                    </span>
                                                  </p>
                                                </div>
                                              </>
                                            );
                                          default:
                                            return null;
                                        }
                                      })()}
                                    </>
                                  );
                                case "Female":
                                  return (
                                    <>
                                      {(() => {
                                        switch (true) {
                                          case getAge >= 0 && getAge <= 18:
                                            return (
                                              <>
                                                <div className="second-box-label-input-parent">
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Ref.Min
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.childrenFemaleReferences
                                                          ? JSON.parse(
                                                            biomarker.childrenFemaleReferences
                                                          )?.min
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Ref.Max
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.childrenFemaleReferences
                                                          ? JSON.parse(
                                                            biomarker.childrenFemaleReferences
                                                          )?.max
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Opt.Min
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>

                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.childrenFemaleOptimal
                                                          ? JSON.parse(
                                                            biomarker.childrenFemaleOptimal
                                                          )?.min
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Opt.Max
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.childrenFemaleOptimal
                                                          ? JSON.parse(
                                                            biomarker.childrenFemaleOptimal
                                                          )?.max
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                </div>
                                                <div className="result-second-box-parent d-flex justify-content-center">
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Result
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        customerAddTest
                                                          ?.results[
                                                          calculateBiomarkerLengthUntilSelectedId(
                                                            index
                                                          )
                                                        ]
                                                          ? customerAddTest
                                                            ?.results[
                                                            calculateBiomarkerLengthUntilSelectedId(
                                                              index
                                                            )
                                                          ]?.result
                                                          : ""
                                                      }
                                                      onChange={(e) => {
                                                        const result =
                                                          e.target.value;

                                                        // Calculate percentage
                                                        const percentage =
                                                          calculatePercentage(
                                                            result !== undefined
                                                              ? result
                                                              : 0,
                                                            biomarker?.childrenFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.childrenFemaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.childrenFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.childrenFemaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        const optimaMinPercentage =
                                                          calculatePercentage(
                                                            biomarker?.childrenFemaleOptimal
                                                              ? JSON.parse(
                                                                biomarker.childrenFemaleOptimal
                                                              )?.min
                                                              : 0,
                                                            biomarker?.childrenFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.childrenFemaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.childrenFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.childrenFemaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        const optimaMaxpercentage =
                                                          calculatePercentage(
                                                            biomarker?.childrenFemaleOptimal
                                                              ? JSON.parse(
                                                                biomarker.childrenFemaleOptimal
                                                              )?.max
                                                              : 0,
                                                            biomarker?.childrenFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.childrenFemaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.childrenFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.childrenFemaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        // Call your other function
                                                        handleWithTestPanelResultChange(
                                                          index,
                                                          result,
                                                          percentage,
                                                          optimaMinPercentage,
                                                          optimaMaxpercentage,
                                                          JSON.parse(
                                                            biomarker.childrenFemaleReferences
                                                          ).min,
                                                          JSON.parse(
                                                            biomarker.childrenFemaleReferences
                                                          ).max,
                                                          JSON.parse(
                                                            biomarker.childrenFemaleOptimal
                                                          )?.min,
                                                          JSON.parse(
                                                            biomarker.childrenFemaleOptimal
                                                          )?.max
                                                        );
                                                      }}
                                                    />
                                                  </div>
                                                </div>
                                                <div class="para-second-box">
                                                  <p>
                                                    <span>
                                                      Result can not be less
                                                      than Ref.Min value.
                                                    </span>
                                                  </p>
                                                </div>
                                              </>
                                            );
                                          case getAge >= 19 && getAge <= 49:
                                            return (
                                              <>
                                                <div className="second-box-label-input-parent">
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Ref.Min
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.adultFemaleReferences
                                                          ? JSON.parse(
                                                            biomarker.adultFemaleReferences
                                                          )?.min
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Ref.Max
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.adultFemaleReferences
                                                          ? JSON.parse(
                                                            biomarker.adultFemaleReferences
                                                          )?.max
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Opt.Min
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>

                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.adultFemaleOptimal
                                                          ? JSON.parse(
                                                            biomarker.adultFemaleOptimal
                                                          )?.min
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Opt.Max
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.adultFemaleOptimal
                                                          ? JSON.parse(
                                                            biomarker.adultFemaleOptimal
                                                          )?.max
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                </div>
                                                <div className="result-second-box-parent d-flex justify-content-center">
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Result
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        customerAddTest
                                                          ?.results[
                                                          calculateBiomarkerLengthUntilSelectedId(
                                                            index
                                                          )
                                                        ]
                                                          ? customerAddTest
                                                            ?.results[
                                                            calculateBiomarkerLengthUntilSelectedId(
                                                              index
                                                            )
                                                          ]?.result
                                                          : ""
                                                      }
                                                      onChange={(e) => {
                                                        const result =
                                                          e.target.value;

                                                        // Calculate percentage
                                                        const percentage =
                                                          calculatePercentage(
                                                            result !== undefined
                                                              ? result
                                                              : 0,
                                                            biomarker?.adultFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.adultFemaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.adultFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.adultFemaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        const optimaMinPercentage =
                                                          calculatePercentage(
                                                            biomarker?.adultFemaleOptimal
                                                              ? JSON.parse(
                                                                biomarker.adultFemaleOptimal
                                                              )?.min
                                                              : 0,
                                                            biomarker?.adultFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.adultFemaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.adultFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.adultFemaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        const optimaMaxpercentage =
                                                          calculatePercentage(
                                                            biomarker?.adultFemaleOptimal
                                                              ? JSON.parse(
                                                                biomarker.adultFemaleOptimal
                                                              )?.max
                                                              : 0,
                                                            biomarker?.adultFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.adultFemaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.adultFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.adultFemaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        // Call your other function
                                                        handleWithTestPanelResultChange(
                                                          index,
                                                          result,
                                                          percentage,
                                                          optimaMinPercentage,
                                                          optimaMaxpercentage,
                                                          JSON.parse(
                                                            biomarker.adultFemaleReferences
                                                          ).min,
                                                          JSON.parse(
                                                            biomarker.adultFemaleReferences
                                                          ).max,
                                                          JSON.parse(
                                                            biomarker.adultFemaleOptimal
                                                          )?.min,
                                                          JSON.parse(
                                                            biomarker.adultFemaleOptimal
                                                          )?.max
                                                        );
                                                      }}
                                                    />
                                                  </div>
                                                </div>
                                                <div class="para-second-box">
                                                  <p>
                                                    <span>
                                                      Result can not be less
                                                      than Ref.Min value.aaaaaaa
                                                    </span>
                                                  </p>
                                                </div>
                                              </>
                                            );
                                          case getAge >= 50 && getAge <= 999:
                                            return (
                                              <>
                                                <div className="second-box-label-input-parent">
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Ref.Min
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.elderFemaleReferences
                                                          ? JSON.parse(
                                                            biomarker.elderFemaleReferences
                                                          )?.min
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Ref.Max
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.elderFemaleReferences
                                                          ? JSON.parse(
                                                            biomarker.elderFemaleReferences
                                                          )?.max
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Opt.Min
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>

                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.elderFemaleOptimal
                                                          ? JSON.parse(
                                                            biomarker.elderFemaleOptimal
                                                          )?.min
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Opt.Max
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        biomarker?.elderFemaleOptimal
                                                          ? JSON.parse(
                                                            biomarker.elderFemaleOptimal
                                                          )?.max
                                                          : ""
                                                      }
                                                    />
                                                  </div>
                                                </div>
                                                <div className="result-second-box-parent d-flex justify-content-center">
                                                  <div className="second-box-label-input">
                                                    <label htmlFor="">
                                                      Result
                                                      <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                      </span>
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={
                                                        customerAddTest
                                                          ?.results[
                                                          calculateBiomarkerLengthUntilSelectedId(
                                                            index
                                                          )
                                                        ]
                                                          ? customerAddTest
                                                            ?.results[
                                                            calculateBiomarkerLengthUntilSelectedId(
                                                              index
                                                            )
                                                          ]?.result
                                                          : ""
                                                      }
                                                      onChange={(e) => {
                                                        const result =
                                                          e.target.value;

                                                        // Calculate percentage
                                                        const percentage =
                                                          calculatePercentage(
                                                            result !== undefined
                                                              ? result
                                                              : 0,
                                                            biomarker?.elderFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.elderFemaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.elderFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.elderFemaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        const optimaMinPercentage =
                                                          calculatePercentage(
                                                            biomarker?.elderFemaleOptimal
                                                              ? JSON.parse(
                                                                biomarker.elderFemaleOptimal
                                                              )?.min
                                                              : 0,
                                                            biomarker?.elderFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.elderFemaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.elderFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.elderFemaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        const optimaMaxpercentage =
                                                          calculatePercentage(
                                                            biomarker?.elderFemaleOptimal
                                                              ? JSON.parse(
                                                                biomarker.elderFemaleOptimal
                                                              )?.max
                                                              : 0,
                                                            biomarker?.elderFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.elderFemaleReferences
                                                              )?.min
                                                              : 0,
                                                            biomarker?.elderFemaleReferences
                                                              ? JSON.parse(
                                                                biomarker.elderFemaleReferences
                                                              )?.max
                                                              : 0
                                                          );

                                                        // Call your other function
                                                        handleWithTestPanelResultChange(
                                                          index,
                                                          result,
                                                          percentage,
                                                          optimaMinPercentage,
                                                          optimaMaxpercentage,
                                                          JSON.parse(
                                                            biomarker.elderFemaleReferences
                                                          ).min,
                                                          JSON.parse(
                                                            biomarker.elderFemaleReferences
                                                          ).max,
                                                          JSON.parse(
                                                            biomarker.elderFemaleOptimal
                                                          )?.min,
                                                          JSON.parse(
                                                            biomarker.elderFemaleOptimal
                                                          )?.max
                                                        );
                                                      }}
                                                    />
                                                  </div>
                                                </div>
                                                <div class="para-second-box">
                                                  <p>
                                                    <span>
                                                      Result can not be less
                                                      than Ref.Min value.
                                                    </span>
                                                  </p>
                                                </div>
                                              </>
                                            );
                                          default:
                                            return null;
                                        }
                                      })()}
                                    </>
                                  );
                                default:
                                  return null;
                              }
                            })()}
                          </React.Fragment>
                        ))
                      }
                    </>
                  )}

                  {/* <div className="save-test-btn d-flex justify-content-end">
                    <button
                      onClick={handleClickSaveTest}
                      className="update-btn-customer-add-test fw-semibold"
                    >
                      Save
                    </button>
                  </div> */}
                </div>

                <div className="second-box-customer-add-test">
                  <h2>Recommendations</h2>
                  <p>Add upto 5 recommendations</p>
                  <div className=" customerrecom">
                    {selectedRecommendations.length > 0 && selectedRecommendations.map((item, index) => {
                      return <button key={index} className='active' onClick={() => removeSelected(index, item)}>{item.title}</button>
                    })}
                  </div>


                  <div className="">

                    <input type="text" onChange={handleRecommendationChange} value={recommendationSearch} />
                    {
                      (!recommendationSearch && !filteredRecommendations.length > 0)
                        ? <p> please search to see the available recommendation.</p>
                        : (recommendationSearch && !filteredRecommendations.length > 0)
                          ? <p> Could not find any recommendation based on the the input value</p>
                          : <div className="customerrecom mt-2">
                            {filteredRecommendations.length > 0 && filteredRecommendations.map((item, index) => {
                              return <button key={index} onClick={() => addRecommendation(item)}>{item?.title}</button>
                            })}
                          </div>
                    }


                    {/* <div>
                      <button className={isActive ? 'active' : ''}
                        onClick={toggleActive}>Take your blood pressure</button>
                      <button className="">Manage your cholesterol</button>
                      <button className="">Optimise your vitamin D levels</button>
                    </div> */}



                    {/* {showAll && (
                      <>

                        <button className="">Check in with your GP</button>
                        <button className="">Manage your cholesterol</button>
                        <button className="">Take your blood pressure</button>
                        <button className="">Take your blood pressure</button>
                        <button className="">Manage your cholesterol</button>
                        <button className="">Optimise your vitamin D levels</button>
                        <button className="">Check in with your GP</button>
                        <button className="">Manage your cholesterol</button>
                        <button className="">Take your blood pressure</button>
                        <button className="">Take your blood pressure</button>
                        <button className="">Manage your cholesterol</button>
                        <button className="">Optimise your vitamin D levels</button>
                        <button className="">Check in with your GP</button>
                        <button className="">Manage your cholesterol</button>
                        <button className="">Take your blood pressure</button>
                        <button className="">Take your blood pressure</button>
                        <button className="">Manage your cholesterol</button>
                        <button className="">Optimise your vitamin D levels</button>
                        <button className="">Check in with your GP</button>
                        <button className="">Manage your cholesterol</button>
                        <button className="">Take your blood pressure</button>
                      </>
                    )} */}

                  </div>



                  <div className="save-test-btn d-flex justify-content-center">

                    <button className="update-btn-customer-add-test fw-semibold" onClick={handleClickSaveTest}>
                      Save
                    </button>

                    {/* <button className="update-btn-customer-add-test fw-semibold" onClick={toggleShowAll}>
                      {showAll ? 'See Less' : 'See More'}
                    </button> */}

                  </div>

                </div>
                <div className="add-test-btn d-flex justify-content-end mb-4">
                  {/* <button className="update-btn-customer-add-test fw-semibold">
                    Add Test
                  </button> */}
                </div>
              </div>
            </div>
          </section>
        </div>
        {loading && (
          <ErrorPopup
            text={popupMessage}
            setText={setPopupMessage}
            status={status}
            handleShow={setLoading}
          />
        )}

        {confirmedModal && (
          <Modal
            className="logoutmodal delet-modale"
            show={true}
            onHide={() => setConfirmedModal(false)}
          >
            <Modal.Body>
              {/* <img src={deletimg} alt="" className="pb-2" /> */}
              <h1>Once result has been uploaded it cannot be changed</h1>
              <i
                className="fa-solid fa-xmark close-mod"
                onClick={() => setConfirmedModal(false)}
              ></i>
            </Modal.Body>
            <Modal.Footer>
              <button
                className="color-set-modal"
                onClick={() => setConfirmedModal(false)}
              >
                Close
              </button>

              <button
                style={{ backgroundColor: "#7a9ea0" }}
                className="delete-modal-btn"
                onClick={cinfredSaveTest}
              >
                Save
              </button>
            </Modal.Footer>
          </Modal>
        )}
      </div>
    </div>
  );
}
CustomerAddTest
export default CustomerAddTest;
