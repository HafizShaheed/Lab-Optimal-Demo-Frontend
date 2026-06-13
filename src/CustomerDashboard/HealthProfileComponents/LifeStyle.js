import React, { useEffect, useState, useRef } from "react";
import { getCookie } from "../../assets/helpers/Helpers";
import axios from "axios";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import CircularProgressBar from "./CircularProgressBar/CircularProgressBar";
import { useDispatch } from "react-redux";
import { customerProfileUpdated } from "../../assets/Store/reducers/CurrentUser";

function LifeStyle({ completedPerecntages }) {
  const accordionRefBody = useRef(null);
  const accordionRefButton = useRef(null);
  const dispatch = useDispatch();
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);
  const token = getCookie();
  const payload = token.split(".");
  const payloadValue = JSON.parse(atob(payload[1]));
  const userId = payloadValue?.id;
  const accordions = [
    {
      question: "Do you smoke?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "Used to smoke but no longer do" },
        { id: 3, option: "Passive smoker" },
        { id: 4, option: "I smoke" },
      ],
      backendKey: "smoke",
    },
    {
      question: "How would you rate your diet?",
      answers: [
        { id: 1, option: "Standard - A blend of healthy and unhealthy foods" },
        { id: 2, option: "Mostly processed – No restrictions" },
        { id: 3, option: "Vegetarian - No meat" },
        { id: 4, option: "Vegan – No animal base products" },
        { id: 5, option: "Others" },
      ],
      backendKey: "diet",
    },
    {
      question: "Do you drink alcohol?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "Former Drinker" },
        { id: 3, option: "Occasionally" },
        { id: 4, option: "On Weekend" },
        { id: 5, option: "Drink Daily" },
      ],
      backendKey: "alcohol",
    },
    {
      question: "How many units of alcohol do you drink per week?",
      answers: [
        { id: 1, option: "None" },
        { id: 2, option: "2-4 standard drink" },
        { id: 3, option: "4-8 standard drink" },
        { id: 4, option: "8-10 standard drink" },
        { id: 5, option: "10+ standard drink" },
      ],
      backendKey: "unitsOfAlcohol",
    },
    {
      question: "How often do you exercise per week?",
      answers: [
        { id: 1, option: "Never" },
        { id: 2, option: "1-2hrs" },
        { id: 3, option: "3-5hrs" },
        { id: 4, option: "6+hrs" },
      ],
      backendKey: "exercise",
    },
    {
      question: "How many hours do you sleep on an average?",
      answers: [
        { id: 1, option: "Less than 6 hrs" },
        { id: 2, option: "6 - 7 hrs" },
        { id: 3, option: "7 - 8.5 hrs" },
        { id: 4, option: "8.5 - 10 hrs" },
        { id: 5, option: "More than 10 hrs" },
      ],
      backendKey: "hoursOfSleep",
    },
    {
      question: "How often do you feel under stress?",
      answers: [
        { id: 1, option: "Rarely" },
        { id: 2, option: "Occassionally" },
        { id: 3, option: "Often" },
      ],
      backendKey: "underStress",
    },
    {
      question:
        "How long do you stand per day (How sedentary is your occupation or how long do you stay sitting during the day)?",
      answers: [
        { id: 1, option: "4-8 hrs" },
        { id: 2, option: "8 hrs+" },
      ],
      backendKey: "standPerDay",
    },
    {
      question: "How many steps do you take on an average per day?",
      answers: [
        { id: 1, option: "4 Sedentary - Working at a desk, not walking much" },
        { id: 2, option: "Lightly active - 1.5-3k steps per day" },
        { id: 3, option: "Moderately active - 3-10k steps per day" },
        { id: 4, option: "Strenuous work - More than 10k steps per day" },
      ],
      backendKey: "stepsPerDay",
    },
  ];

  const accordionsSecond = [
    {
      question: "When did you last check your blood pressure?",
      answers: [
        { id: 1, option: "Less than a month" },
        { id: 2, option: "Less than 3 months" },
        { id: 3, option: "Less than 6 months" },
        { id: 4, option: "A year ago" },
        { id: 5, option: "1yr +" },
      ],
      backendKey: "lastBPcheck",
    },
  ];

  const [selectedOption, setSelectedOption] = useState({
    smoke: "",
    diet: "",
    alcohol: "",
    unitsOfAlcohol: "",
    exercise: "",
    hoursOfSleep: "",
    underStress: "",
    standPerDay: "",
    stepsPerDay: "",
    BDM: "",
    bodyFat: "",
    lastBPcheck: "",
    lastBP: "",
    restingHeart: "",
  });

  const handleOptionChange = (key, value) => {
    // console.log("jecl",key, value )
    if (selectedOption[key] === value) {
      setSelectedOption({ ...selectedOption, [key]: "" });
    } else {
      setSelectedOption({ ...selectedOption, [key]: value });
    }
  };

  const handleBDMValidate = (key, value) => {
    // Allow positive integers and decimal numbers up to a length of 7
    const regex = /^\d*(?:-\d*)?(?:\.\d{0,7})?$/;

    if (value === "") {
      setSelectedOption({ ...selectedOption, [key]: "" });
    } else if (value.length > 7) {
      // Adjust the maximum length as needed
      return;
    } else if (regex.test(value)) {
      setSelectedOption({ ...selectedOption, [key]: value });
    }
  };

  const numericValueValidation = (key, value) => {
    // Allow positive integers and decimal numbers up to a length of 4
    const regex = /^(\d*\.\d{0,4}|\d{0,4})$/;

    if (value === "") {
      setSelectedOption({ ...selectedOption, [key]: "" });
    } else if (value.length > 4) {
      // Adjust the maximum length as needed
      return;
    } else if (regex.test(value)) {
      setSelectedOption({ ...selectedOption, [key]: value });
    }
  };

  const getSelectedOptions = async () => {
    try {
      const targetButton = document.querySelector("#lifestyleAccordion");
      if (!targetButton.classList.contains("collapsed")) {
        const res = await axios.get(
          `${process.env.REACT_APP_BASE_URL}/health-profile/lifestyle/get/${userId}`,
          {
            headers: {
              Authorization: token,
            },
          }
        );
        console.log("lifestyleGetRes>>>", res);

        if (res?.status === 200) {
          setSelectedOption(res?.data?.lifestyle);
        }
      }
    } catch (error) {
      // console.log("lifestyleGetError>>>", error);
    }
  };

  const handleSaveClick = async () => {
    if (
      selectedOption.restingHeart &&
      (selectedOption.restingHeart > 100 || selectedOption.restingHeart < 20)
    ) {
      setPopupMessage("Please enter a (RHR) should be within 20 - 100");
      setLoading(true);
      setStatus(true);
    } else {
      try {
        const res = await axios.post(
          `${process.env.REACT_APP_BASE_URL}/health-profile/lifestyle/add/${userId}`,
          {
            smoke: selectedOption.smoke ? selectedOption.smoke : null,
            diet: selectedOption.diet ? selectedOption.diet : null,
            alcohol: selectedOption.alcohol ? selectedOption.alcohol : null,
            unitsOfAlcohol: selectedOption.unitsOfAlcohol
              ? selectedOption.unitsOfAlcohol
              : null,
            exercise: selectedOption.exercise ? selectedOption.exercise : null,
            hoursOfSleep: selectedOption.hoursOfSleep
              ? selectedOption.hoursOfSleep
              : null,
            underStress: selectedOption.underStress
              ? selectedOption.underStress
              : null,
            standPerDay: selectedOption.standPerDay
              ? selectedOption.standPerDay
              : null,
            stepsPerDay: selectedOption.stepsPerDay
              ? selectedOption.stepsPerDay
              : null,
            BDM: selectedOption.BDM ? parseInt(selectedOption.BDM) : null,
            bodyFat: selectedOption.bodyFat
              ? parseInt(selectedOption.bodyFat)
              : null,
            lastBPcheck: selectedOption.lastBPcheck
              ? selectedOption.lastBPcheck
              : null,
            lastBP: selectedOption.lastBP
              ? selectedOption.lastBP
              : null,
            restingHeart: selectedOption.restingHeart
              ? parseInt(selectedOption.restingHeart)
              : null,
          },
          {
            headers: {
              Authorization: token,
            },
          }
        );

        // console.log(res);
        dispatch(customerProfileUpdated());

        if (res.status === 200 || res.status === 201) {
          setPopupMessage(res?.data?.message);
          setLoading(true);
          setStatus(true);
          if (accordionRefBody.current && accordionRefButton.current) {
            accordionRefButton.current.classList.add("collapsed");
            accordionRefButton.current.setAttribute("aria-expanded", "false");
            accordionRefBody.current.classList.remove("show");
          }
        }
      } catch (error) {
        console.log(error);
      }
    }
  };

  // useEffect(() => {
  //   getSelectedOptions();
  // }, []);

  return (
    <>
      <div class="accordion-item">
        <h2 class="accordion-header" id="panelsStayOpen-headingTwo">
          <button
            className="accordion-button collapsed"
            id="lifestyleAccordion"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#panelsStayOpen-collapseTwo"
            aria-expanded="false"
            aria-controls="panelsStayOpen-collapseTwo"
            onClick={getSelectedOptions}
            ref={accordionRefButton}
          >
            Lifestyle
            <CircularProgressBar value={completedPerecntages} completedValue={15} />
          </button>
        </h2>
        <div
          id="panelsStayOpen-collapseTwo"
          class="accordion-collapse collapse"
          aria-labelledby="panelsStayOpen-headingTwo"
          ref={accordionRefBody}
        >
          <div class="accordion-body">
            <div className="content-accordion-body-customer-health">
              {/* First Inner Accordion Question Box  */}
              {accordions.map((pairKey, indexQuestion) => {
                return (
                  <div
                    className="parent-inputlabel-body-customer-health"
                    key={indexQuestion}
                  >
                    <label className="w-100 label-customer-health" htmlFor="">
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
                                selectedOption[pairKey.backendKey] === answer.id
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
              {/* First Inner Accordion Question Box  */}
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  What is your Bone Mineral Density (BDM)
                </label>
                <div className="input-area">
                  <div>
                    <input
                      className="text-center"
                      type="number"
                      placeholder="BDM"
                      value={selectedOption.BDM}
                      onChange={(e) =>
                        numericValueValidation("BDM", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  Do you know your body fat %?
                </label>
                <div className="input-area">
                  <div>
                    <input
                      className="text-center"
                      type="number"
                      placeholder="%"
                      value={selectedOption.bodyFat}
                      onChange={(e) =>
                        numericValueValidation("bodyFat", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
              {accordionsSecond.map((pairKey, indexQuestion) => {
                return (
                  <div
                    className="parent-inputlabel-body-customer-health"
                    key={indexQuestion}
                  >
                    <label className="w-100 label-customer-health" htmlFor="">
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
                                selectedOption[pairKey.backendKey] === answer.id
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
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  What was your last blood pressure reading (if known) (mmHg)?
                </label>
                <div className="input-area">
                  <div>
                    <input
                      className="text-center"
                      type="text"
                      placeholder="(mmHg)?"
                      value={selectedOption.lastBP}
                      onChange={(e) =>
                        handleBDMValidate("lastBP", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  What is your resting heart rate (RHR)?
                </label>
                <div className="input-area">
                  <div>
                    <input
                      className="text-center"
                      type="number"
                      placeholder="20-100"
                      value={selectedOption.restingHeart}
                      onChange={(e) =>
                        numericValueValidation("restingHeart", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>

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

export default LifeStyle;
