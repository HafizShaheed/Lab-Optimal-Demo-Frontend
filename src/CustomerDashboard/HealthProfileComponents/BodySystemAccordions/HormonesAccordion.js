import React, { useEffect, useState, useRef } from "react";
import ErrorPopup from "../../../Components/Popups/ErrorPopup";
import axios from "axios";
import { getCookie } from "../../../assets/helpers/Helpers";
import CircularProgressBar from "../CircularProgressBar/CircularProgressBar";
import { useDispatch } from "react-redux";
import { customerProfileUpdated } from "../../../assets/Store/reducers/CurrentUser";

export default function HormonesAccordion({ completedPerecntages }) {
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
      question: "Select all options that best describe you:",
      answers: [
        { id: 1, option: "Overweight" },
        { id: 2, option: "Prone to swelling" },
        { id: 3, option: "Low body temperature" },
        { id: 4, option: "Heart palpitations" },
        { id: 5, option: "Excess sweating" },
        { id: 6, option: "Rapid weight gain or loss" },
        { id: 7, option: "Shivering in the body, increased body temperature" },
        { id: 8, option: "Constant thinness with increased appetite" },
        { id: 9, option: "High blood pressure" },
        { id: 10, option: "Stretch marks on the body" },
        { id: 11, option: "None of these" },
      ],
      backendKey: "DescribeYouBest",
      isMultiSelect: true,
    },
    {
      question: "Have you noticed any unusual peculiarities or sensations?",
      answers: [
        { id: 1, option: "Ice water required to quench thirst" },
        { id: 2, option: "Tingling and burning in the fingers and toes" },
        { id: 3, option: "Frequent nightmares" },
        { id: 4, option: "Waking up with headaches and hunger" },
        { id: 5, option: "High collars cause a choking sensation" },
        { id: 6, option: "Fidgetiness and extreme emotionality" },
        { id: 7, option: "Frequent dry mouth even after drinking" },
        { id: 8, option: "Sudden visual disturbances" },
        { id: 9, option: "None of the above" },
      ],
      backendKey: "Peculiarities",
      isMultiSelect: true,
    },
    {
      question: "What is your blood pressure?",
      answers: [
        { id: 1, option: "Within normal ranges" },
        { id: 2, option: "Always low" },
        { id: 3, option: "Sometimes high" },
        { id: 4, option: "Always high" },
        { id: 5, option: "Sometimes extremely high (hypertensive crisis)" },
      ],
      backendKey: "BloodPressure",
      isMultiSelect: false,
    },
    {
      question: "Are you experiencing any hair problems?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "Broken, split ends" },
        { id: 3, option: "Widespread hair loss at the back of the head" },
        { id: 4, option: "Gray hair" },
        { id: 5, option: "Widespread hair loss" },
        { id: 6, option: "Nested baldness with full losses in some places" },
        { id: 7, option: "Short locks of hair up to 1/2 in in length" },
        { id: 8, option: "Dull, lifeless hair and hair loss" },
        { id: 9, option: "Prefer not to answer" },
      ],
      backendKey: "HairProblems",
      isMultiSelect: false,
    },
    {
      question: "Do you have any plaque on your tongue?",
      answers: [
        { id: 1, option: "No or the plaque is transparent" },
        { id: 2, option: "White plaque" },
        { id: 3, option: "Yellow plaque" },
        { id: 4, option: "Green plaque" },
        { id: 5, option: "Orange plaque" },
        { id: 6, option: "Blue plaque" },
        { id: 7, option: "green-black plaque" },
        { id: 8, option: "Grey plaque" },
        { id: 9, option: "Prefer not to answer" },
      ],
      backendKey: "Plaque",
      isMultiSelect: false,
    },
    {
      question: "Do you take any metabolic medications on a regular basis?",
      answers: [
        { id: 1, option: "Blood glucose tablets" },
        { id: 2, option: "Sugar-lowering injectables" },
        { id: 3, option: "Hypertensive" },
        { id: 4, option: "Estrogen (androgen replacement therapy)" },
        { id: 5, option: "Combined oral contraceptives" },
        { id: 6, option: "Glucorticosteroids" },
        { id: 7, option: "Thyroid hormones" },
        { id: 8, option: "Other" },
        { id: 9, option: "No" },
      ],
      backendKey: "MetabolicMedications",
      isMultiSelect: false,
    },
    {
      question:
        "Are any of the following traceable among your close relatives?",
      answers: [
        { id: 1, option: "Multiple close relatives are overweight" },
        { id: 2, option: "Multiple close relatives are hypertensive" },
        { id: 3, option: "Both parents have type 2 diabetes" },
        { id: 4, option: "Thyroid abnormalities are common among relatives" },
        { id: 5, option: "None of the above" },
      ],
      backendKey: "TraceableRelatives",
      isMultiSelect: true,
    },
    {
      question: "Have you been diagnosed with a hormonal disorder?",
      answers: [
        { id: 1, option: "Somatotropin insufficiency" },
        { id: 2, option: "Autoimmune thyroiditis" },
        { id: 3, option: "Metabolic syndrome" },
        { id: 4, option: "Type 1 diabetes" },
        { id: 5, option: "Type 2 diabetes or prediabetes" },
        { id: 6, option: "Non-sugar diabetes" },
        { id: 7, option: "Osteoporosis" },
        { id: 8, option: "Vitamin deficiency" },
        { id: 9, option: "Vitamin overdoes" },
        { id: 10, option: "Infertility" },
        { id: 11, option: "Impotence" },
        { id: 12, option: "None of the above" },
      ],
      backendKey: "HormonalDisorders",
      isMultiSelect: true,
    },
    {
      question: "Have you had any specific surgical interventions?",
      answers: [
        { id: 1, option: "Thyroid gland removal" },
        { id: 2, option: "Thyroid nodules removal" },
        { id: 3, option: "Removal of the prostate" },
        { id: 4, option: "No" },
      ],
      backendKey: "SurgicalInterventionsHM",
      isMultiSelect: false,
    },
    {
      question: "Are you taking any of these vitamins and minerals?",
      answers: [
        { id: 1, option: "Vitamin D in high doses" },
        { id: 2, option: "Vitamin D in prophylactic doses" },
        { id: 3, option: "Iron supplements" },
        { id: 4, option: "Zinc" },
        { id: 5, option: "Selenium" },
        { id: 6, option: "Calcium" },
        { id: 7, option: "None of the above" },
      ],
      backendKey: "Vitamins",
      isMultiSelect: true,
    },
  ];

  const [selectedOption, setSelectedOption] = useState({
    DescribeYouBest: "",
    Peculiarities: "",
    BloodPressure: "",
    HairProblems: "",
    Plaque: "",
    MetabolicMedications: "",
    TraceableRelatives: "",
    HormonalDisorders: "",
    SurgicalInterventionsHM: "",
    Vitamins: "",
  });

  const getSelectedOptions = async () => {
    try {
      const targetButton = document.querySelector("#hormonesAccordion");
      if (!targetButton.classList.contains("collapsed")) {
        const res = await axios.get(
          `${process.env.REACT_APP_BASE_URL}/health-profile/hormones/get/${userId}`,
          {
            headers: {
              Authorization: token,
            },
          }
        );

        if (res?.status === 200) {
          setSelectedOption(res?.data?.hormones);
        }
      }
    } catch (error) {
      console.error("ERROR", error)
    }
  };

  const handleOptionChange = (key, value) => {

    if (selectedOption[key] === value) {
      setSelectedOption({ ...selectedOption, [key]: "" });
    } else {
      setSelectedOption({ ...selectedOption, [key]: value });
    }
  };

  const handleSaveClick = async () => {
    try {
      const res = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/health-profile/hormones/add/${userId}`,
        selectedOption,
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
    } catch (error) {
      console.error("ERROR", error)
    }
  };

  const handledescribesMulti = (backendKey, value, answer) => {
    if (answer === 'None of the above' || answer === 'None of these') {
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
    let myObj = accordions.find((item) => item.backendKey === backendKey)
    const myIndex = myObj.answers.findIndex(item => item.option === 'None of the above' || item.option === 'None of these') + 1;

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
  }

  return (
    <div className="accordion-item inner-accordion-body-syst">
      <h2 className="accordion-header" id="panelsStayOpen-headingfour-innersix">
        <button
          // className="accordion-button collapsed"
          id="hormonesAccordion"
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#panelsStayOpen-collapsefour-innersix"
          aria-expanded="false"
          aria-controls="panelsStayOpen-collapsefour-innersix"
          onClick={getSelectedOptions}
          ref={accordionRefButton}
        >
          Hormones
          <CircularProgressBar value={completedPerecntages} completedValue={2.5} />
        </button>
      </h2>
      <div
        id="panelsStayOpen-collapsefour-innersix"
        className="accordion-collapse collapse"
        aria-labelledby="panelsStayOpen-headingfour-innersix"
        ref={accordionRefBody}
      >
        <div className="accordion-body">
          <div className="content-accordion-body-customer-health">
            {/* First Inner Accordion Question Box  */}

            {accordions?.map((pairKey, indexQuestion) => {
              return (
                <div
                  className="parent-inputlabel-body-customer-health"
                  key={indexQuestion}
                >
                  <label className="w-100 label-customer-health" htmlFor="">
                    {pairKey?.question}
                  </label>
                  <div className="">
                    {pairKey?.answers.map((answer, indAnswer) => {
                      return (
                        <div key={indAnswer}>
                          <input
                            type={pairKey.isMultiSelect ? 'checkbox' : 'radio'}
                            className="btn-check"
                            name={pairKey?.backendKey}
                            id={answer?.id + pairKey?.backendKey}
                            value={selectedOption[pairKey?.backendKey]}
                            onClick={() => {
                              pairKey.isMultiSelect ?
                                handledescribesMulti(pairKey.backendKey, answer.id, answer.option)
                                :
                                handleOptionChange(pairKey.backendKey, answer.id)
                            }}
                            checked={pairKey.isMultiSelect ?
                              selectedOption[pairKey.backendKey] &&
                              selectedOption[pairKey.backendKey]
                                .replace(/["\\]/g, "")
                                .split("^^^")
                                .includes(answer.id.toString())
                              :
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
  );
}
