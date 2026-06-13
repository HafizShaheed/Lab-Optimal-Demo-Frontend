import React, { useEffect, useState, useRef } from "react";
import { getCookie } from "../../assets/helpers/Helpers";
import axios from "axios";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import CircularProgressBar from "./CircularProgressBar/CircularProgressBar";
import { useDispatch, useSelector } from "react-redux";
import { customerProfileUpdated } from "../../assets/Store/reducers/CurrentUser";

function MedicalHistory({ completedPerecntages }) {
  const accordionRefBody = useRef(null);
  const accordionRefButton = useRef(null);
  const { currentUser } = useSelector((store) => store.currentUser);
  const [GENDER, SETGENDER] = useState("");
  const dispatch = useDispatch();
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);
  const token = getCookie();
  const payload = token.split(".");
  const payloadValue = JSON.parse(atob(payload[1]));
  const userId = payloadValue?.id;

  const multiDiscribe = [
    {
      question: "Have you been diagnosed with any of the following conditions?",
      answers: [
        { id: 1, option: "Type 1 Diabetes" },
        { id: 2, option: "Type 2 Diabetes" },
        { id: 3, option: "Prediabetes" },
        { id: 4, option: "High Cholesterol" },
        { id: 5, option: "Anemia" },
        { id: 6, option: "Autoimmune Disorder Sex" },
        { id: 7, option: "Cancer" },
        { id: 8, option: "Digestive Disorders (Crohn's disease, etc.)" },
        { id: 9, option: "Arthritis" },
        { id: 10, option: "Eating disorders" },
        { id: 11, option: "Cardiovascular disease" },
        { id: 12, option: "High blood pressure" },
        { id: 13, option: "Always low blood pressure" },
        { id: 14, option: "None of the above" },
      ],
      backendKey: "DiagnosedDiseases",
    },
    {
      question:
        "Have any of your family members been diagnosed with any of the following conditions?",
      answers: [
        { id: 1, option: "Type 1 Diabetes" },
        { id: 2, option: "Type 2 Diabetes" },
        { id: 3, option: "Stroke" },
        { id: 4, option: "Autoimmune disorders" },
        { id: 5, option: "Cancer" },
        { id: 6, option: "Digestive disorders" },
        { id: 7, option: "High cholesterol" },
        {
          id: 8,
          option: "Neurodegenerative disease (Alzheimer’s, Parkinson’s, etc.)",
        },
        { id: 9, option: "Cardiovascular diseases / High blood pressure" },
        { id: 10, option: "None of the above" },
      ],
      backendKey: "FamilyDiseases",
    },
    {
      question:
        "Do you think you've had any unpleasant symptoms in the nervous system?",
      answers: [
        { id: 1, option: "Increased excitability" },
        { id: 2, option: "Drowsiness" },
        { id: 3, option: "Worsening memory" },
        { id: 4, option: "Attention span issues" },
        { id: 5, option: "Insomnia" },
        { id: 6, option: "Depression" },
        { id: 7, option: "None of the above" },
      ],
      backendKey: "SymptomsNervous",
    },
    {
      question:
        "Lets talk about the hormonal system. Do you have any of these problems?",
      answers: [
        { id: 1, option: "Chronic fatigue" },
        { id: 2, option: "Excessive sweating" },
        { id: 3, option: "Increased heart rate" },
        {
          id: 4,
          option: "A decrease in weight regardless of how much you eat",
        },
        { id: 5, option: "Severe dryness of the skin" },
        { id: 6, option: "Dull, lifeless hair and hair loss" },
        { id: 7, option: "Swelling of the face, fingers, or legs" },
        {
          id: 8,
          option:
            "Excess weight gain that does not decrease even with physical activity and dieting",
        },
        { id: 9, option: "Trembling fingers or twitching muscles" },
        { id: 10, option: "Cravings for sweets" },
        { id: 11, option: "None of the above" },
      ],
      backendKey: "HormonalSymptoms",
    },
    {
      question:
        "Have you suffered from any other conditions in the past months?",
      answers: [
        { id: 1, option: "Frequent headaches" },
        { id: 2, option: "Weakness" },
        { id: 3, option: "Anxiety" },
        { id: 4, option: "Shedding hair or peeling nails" },
        { id: 5, option: "Recurrent thrush / herpes" },
        { id: 6, option: "Frequent constipation" },
        { id: 7, option: "A tendency for loose stools" },
        { id: 8, option: "Cramps" },
        { id: 9, option: "Decreased sex drive" },
        { id: 10, option: "None of the above" },
      ],
      backendKey: "SufferedConditions",
    },
    {
      question: "Do you have any allergies?",
      answers: [
        { id: 1, option: "Food" },
        { id: 2, option: "Medications" },
        { id: 3, option: "Dust mites" },
        { id: 4, option: "Animal fur" },
        { id: 5, option: "Mold and yeast" },
        { id: 6, option: "Household chemicals" },
        { id: 7, option: "Tree or plant pollen" },
        { id: 8, option: "Insect bites" },
        { id: 9, option: "Other" },
        { id: 10, option: "I have no allergies" },
      ],
      backendKey: "Allergies",
    },
    {
      question:
        "Which medications or supplements do you take on a regular basis?",
      answers: [
        { id: 1, option: "Vitamins and supplements" },
        { id: 2, option: "Hormones, including oral contraceptives" },
        { id: 3, option: "Antibiotics" },
        { id: 4, option: "Blood pressure normalizers" },
        { id: 5, option: "Sugar-lowering therapy" },
        { id: 6, option: "Chemotherapy" },
        { id: 7, option: "Antidepressants" },
        { id: 8, option: "Other" },
        { id: 9, option: "I don't take anything" },
      ],
      backendKey: "Medications",
    },
  ];

  const accordions = [
    {
      question:
        "How often do you get distracted doing activities like reading a book, attending a meeting or working?",
      answers: [
        { id: 1, option: "Never" },
        { id: 2, option: "Seldomly" },
        { id: 3, option: "Quite often" },
        { id: 4, option: "Very often" },
        { id: 5, option: "Always" },
      ],
      backendKey: "Distraction",
    },
    {
      question:
        "In the last few months, how often have you felt very nervous or anxious?",
      answers: [
        { id: 1, option: "Never" },
        { id: 2, option: "Seldomly" },
        { id: 3, option: "Quite often" },
        { id: 4, option: "Very often" },
        { id: 5, option: "Always" },
      ],
      backendKey: "Anxious",
    },
    {
      question: "How would you describe your current menstrual status?",
      answers: [
        { id: 1, option: "Pre-menopause" },
        { id: 2, option: "Peri-menopause" },
        { id: 3, option: "Post-menopause" },
      ],
      backendKey: "MenstrualStatus",
    },
    {
      question: "Is your mentrual cycle typically regular?",
      answers: [
        { id: 1, option: "Yes" },
        { id: 2, option: "No" },
      ],
      backendKey: "MenstrualRegularity",
    }
  ];

  const [selectedOption, setSelectedOption] = useState({
    DiagnosedDiseases: "",
    FamilyDiseases: "",
    SymptomsNervous: "",
    HormonalSymptoms: "",
    SufferedConditions: "",
    Allergies: "",
    Medications: "",
    Distraction: "",
    Anxious: "",
    MenstrualStatus: "",
    MenstrualRegularity: "",
    LastPeriod: "",
    CycleTime: "",
  });

  const handleOptionChange = (key, value) => {
    if (selectedOption[key] === value) {
      setSelectedOption({ ...selectedOption, [key]: "" });
    } else {
      setSelectedOption({ ...selectedOption, [key]: value });
    }
  };


  const handledescribesMulti = (backendKey, value, answer) => {
    if (answer === 'None of the above') {
      if (selectedOption[backendKey] === String(value)) {
        setSelectedOption(prev => ({
          ...prev,
          [backendKey]: "",
        }));
      } else {
        setSelectedOption(prev => ({
          ...prev,
          [backendKey]: String(value),
        }));
      }
      return; // Exit the function early
    }

    let updatedSelected = selectedOption[backendKey]
    let myObj = multiDiscribe.find((item) => item.backendKey === backendKey)

    const myIndex = myObj.answers.findIndex(item => item.option === 'None of the above') + 1
    let updatedSelectedArr;
    if (updatedSelected) {
      updatedSelectedArr = updatedSelected.split("^^^")
      if (updatedSelectedArr.includes(myIndex.toString())) {
        updatedSelectedArr = []
      }
    }




    if (!selectedOption[backendKey]) {
      setSelectedOption({ ...selectedOption, [backendKey]: String(value) });
    }
    else {

      if (updatedSelectedArr.includes(value.toString())) {
        const deleteIndex = updatedSelectedArr.findIndex(item => item === value.toString())

        updatedSelectedArr.splice(deleteIndex, 1)
      }
      else {
        updatedSelectedArr.push(value)
      }

      setSelectedOption({ ...selectedOption, [backendKey]: updatedSelectedArr.join('^^^') })
    }
  };

  const numericValueValidation = (key, value) => {
    // Allow positive integers and decimal numbers up to a length of 4
    const regex = /^(\d{0,2}|\d{0,2})$/;

    if (value === "") {
      setSelectedOption({ ...selectedOption, [key]: "" });
    } else if (value.length > 2) {
      // Adjust the maximum length as needed
      return;
    } else if (regex.test(value)) {
      setSelectedOption({ ...selectedOption, [key]: value });
    }
  };
  const getSelectedOptions = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/health-profile/medical-history/get/${userId}`,
        {
          headers: {
            Authorization: token,
          },
        }
      );
      if (res?.status === 200) {
        setSelectedOption(res?.data.medicalHistory);
      } else {
        res?.status === 404;
      }
    } catch (error) { }
  };

  const handleSaveClick = async () => {
    try {
      const res = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/health-profile/medical-history/add/${userId}`,
        {
          DiagnosedDiseases: selectedOption.DiagnosedDiseases
            ? selectedOption.DiagnosedDiseases
            : null,
          FamilyDiseases: selectedOption.FamilyDiseases
            ? selectedOption.FamilyDiseases
            : null,
          SymptomsNervous: selectedOption.SymptomsNervous
            ? selectedOption.SymptomsNervous
            : null,
          HormonalSymptoms: selectedOption.HormonalSymptoms
            ? selectedOption.HormonalSymptoms
            : null,
          SufferedConditions: selectedOption.SufferedConditions
            ? selectedOption.SufferedConditions
            : null,
          Allergies: selectedOption.Allergies ? selectedOption.Allergies : null,
          Medications: selectedOption.Medications
            ? selectedOption.Medications
            : null,
          Distraction: selectedOption.Distraction
            ? selectedOption.Distraction
            : null,
          Anxious: selectedOption.Anxious ? selectedOption.Anxious : null,
          MenstrualStatus:
            GENDER === "Male"
              ? 1
              : selectedOption.MenstrualStatus
                ? selectedOption.MenstrualStatus
                : null,
          MenstrualRegularity:
            GENDER === "Male"
              ? 1
              : selectedOption.MenstrualRegularity
                ? selectedOption.MenstrualRegularity
                : null,
          LastPeriod:
            GENDER === "Male"
              ? 1
              : selectedOption.LastPeriod
                ? parseInt(selectedOption.LastPeriod)
                : null,
          CycleTime:
            GENDER === "Male"
              ? 1
              : selectedOption.CycleTime
                ? parseInt(selectedOption.CycleTime)
                : null,
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      dispatch(customerProfileUpdated());

      if (res.status === 200) {
        setPopupMessage(res?.data?.message);
        setLoading(true);
        setStatus(true);
        if (accordionRefBody.current && accordionRefButton.current) {
          accordionRefButton.current.classList.add("collapsed");
          accordionRefButton.current.setAttribute("aria-expanded", "false");
          accordionRefBody.current.classList.remove("show");
        }
      }
    } catch (error) { }
  };

  useEffect(() => {
    SETGENDER(currentUser?.gender);
  }, [currentUser]);
  useEffect(() => {
    getSelectedOptions();
  }, []);

  return (
    <>
      <div class="accordion-item">
        <h2 class="accordion-header" id="panelsStayOpen-headingThree">
          <button
            class="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#panelsStayOpen-collapseThree"
            aria-expanded="false"
            aria-controls="panelsStayOpen-collapseThree"
            ref={accordionRefButton}
          >
            Medical History
            <CircularProgressBar value={completedPerecntages} completedValue={15} />
          </button>
        </h2>
        <div
          id="panelsStayOpen-collapseThree"
          class="accordion-collapse collapse"
          aria-labelledby="panelsStayOpen-headingThree"
          ref={accordionRefBody}
        >
          <div class="accordion-body">
            <div className="content-accordion-body-customer-health">
              {multiDiscribe.map((pairKey, index) => (
                <div
                  className="parent-inputlabel-body-customer-health"
                  key={index}
                >
                  <label
                    className="w-100 label-customer-health"
                    htmlFor=""
                  >
                    {pairKey.question}
                  </label>
                  <div className="">
                    {pairKey?.answers.map((answer, indAnswer) => {
                      return (
                        <div>
                          <input
                            key={indAnswer}
                            type="checkbox"
                            className="btn-check"
                            name={pairKey.backendKey}
                            id={answer.id + pairKey.backendKey}
                            value={selectedOption[pairKey.backendKey]}
                            onClick={() => {
                              handledescribesMulti(
                                pairKey.backendKey,
                                answer.id,
                                answer.option
                              );
                            }}
                            checked={
                              selectedOption[pairKey.backendKey] &&
                              selectedOption[pairKey.backendKey]
                                .replace(/["\\]/g, "")
                                .split("^^^")
                                .includes(answer.id.toString())
                            }
                          />
                          <label
                            className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                            htmlFor={answer.id + pairKey.backendKey}
                          >
                            {answer.option}
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
              {/* First Inner Accordion Question Box  */}
              {GENDER === "Male"
                ? accordions.slice(0, 2).map((pairKey, indexQuestion) => {
                  return (
                    <div
                      className="parent-inputlabel-body-customer-health"
                      key={indexQuestion}
                    >
                      <label
                        className="w-100 label-customer-health"
                        htmlFor=""
                      >
                        {pairKey.question}
                      </label>
                      <div className="">
                        {pairKey?.answers.map((answer, indAnswer) => {
                          return (
                            <div>
                              <input
                                key={indAnswer}
                                type="radio"
                                className="btn-check"
                                name={pairKey.backendKey}
                                id={answer.id + pairKey.backendKey}
                                value={selectedOption[pairKey.backendKey]}
                                onClick={() => {
                                  handleOptionChange(
                                    pairKey.backendKey,
                                    answer.id
                                  );
                                }}
                                checked={
                                  selectedOption[pairKey.backendKey] ===
                                  answer.id
                                }
                              />
                              <label
                                className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                                htmlFor={answer.id + pairKey.backendKey}
                              >
                                {answer.option}
                              </label>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
                : accordions.map((pairKey, indexQuestion) => {
                  return (
                    <div
                      className="parent-inputlabel-body-customer-health"
                      key={indexQuestion}
                    >
                      <label
                        className="w-100 label-customer-health"
                        htmlFor=""
                      >
                        {pairKey.question}
                      </label>
                      <div className="">
                        {pairKey?.answers.map((answer, indAnswer) => {
                          return (
                            <div>
                              <input
                                type="radio"
                                className="btn-check"
                                name={pairKey.backendKey}
                                id={answer.id + pairKey.backendKey}
                                value={selectedOption[pairKey.backendKey]}
                                onClick={() => {
                                  handleOptionChange(
                                    pairKey.backendKey,
                                    answer.id
                                  );
                                }}
                                checked={
                                  selectedOption[pairKey.backendKey] ===
                                  answer.id
                                }
                              />
                              <label
                                className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                                htmlFor={answer.id + pairKey.backendKey}
                              >
                                {answer.option}
                              </label>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              { }
              {/* First Inner Accordion Question Box  */}
              {GENDER === "Male" ? (
                <></>
              ) : (
                <>
                  {" "}
                  <div className="parent-inputlabel-body-customer-health">
                    <label className="w-100 label-customer-health" htmlFor="">
                      How old were you when you had your last period?
                    </label>
                    <div className="input-area">
                      <div>
                        <input
                          className="text-center"
                          type="text"
                          placeholder="Age"
                          value={selectedOption.LastPeriod}
                          onChange={(e) =>
                            numericValueValidation("LastPeriod", e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                  <div className="parent-inputlabel-body-customer-health">
                    <label className="w-100 label-customer-health" htmlFor="">
                      How many days does your menstrual cycle typically last
                    </label>
                    <div className="input-area">
                      <div>
                        <input
                          className="text-center"
                          type="text"
                          placeholder="Day"
                          value={selectedOption.CycleTime}
                          onChange={(e) =>
                            numericValueValidation("CycleTime", e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}
              <div className="d-flex justify-content-between align-items-center">
                <button className="cancel-save-btn">Cancel</button>
                <button className="cancel-save-btn" onClick={handleSaveClick}>
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
        {loading && (
          <ErrorPopup
            text={popupMessage}
            setText={setPopupMessage}
            status={status}
            handleShow={setLoading}
          />
        )}
      </div>
    </>
  );
}

export default MedicalHistory;
