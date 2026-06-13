import React, { useEffect, useState, useRef } from "react";
import { getCookie } from "../../../assets/helpers/Helpers";
import axios from "axios";
import ErrorPopup from "../../../Components/Popups/ErrorPopup";
import CircularProgressBar from "../CircularProgressBar/CircularProgressBar";
import { useDispatch } from "react-redux";
import { customerProfileUpdated } from "../../../assets/Store/reducers/CurrentUser";

export default function ImmunityAccordion({ completedPerecntages }) {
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

  const multiSelectAccordion = [
    {
      question: "Which describes you best?",
      answers: [
        { id: 1, option: "I get sick more than 10 times a year" },
        { id: 2, option: "Cold related illness always last for a long time" },
        {
          id: 3,
          option:
            "I always have to take antibiotics after a viral illness because of possible complications",
        },
        { id: 4, option: "My throat, ears, and nose are constantly weak" },
        {
          id: 5,
          option:
            "Inflammatory diseases don't last long, but they're often bad with very high temperatures",
        },
        { id: 6, option: "I never catch colds" },
        { id: 7, option: "None of the above" },
      ],
      backendKey: "DescribesYouBestIM",
    },
    {
      question: "Do any of these apply to your lifestyle?",
      answers: [
        { id: 1, option: "Unbalanced diet" },
        { id: 2, option: "Low physical activity" },
        { id: 3, option: "Stress" },
        { id: 4, option: "Lack of sleep" },
        { id: 5, option: "None of the above" },
      ],
      backendKey: "LifeStyle",
    },
    {
      question: "Do you have any chronic immune related diseases?",
      answers: [
        { id: 1, option: "Cystic fibrosis" },
        { id: 2, option: "Bronchial asthma" },
        { id: 3, option: "Immunodeficiency" },
        { id: 4, option: "Other" },
        { id: 5, option: "None of the above" },
      ],
      backendKey: "ChronicDiseases",
    },
  ];

  const accordions = [
    {
      question: "Do you maintain your gut microbiome in any way?",
      answers: [
        {
          id: 1,
          option: " I regularly take fermented milk drinks and probiotics.",
        },
        {
          id: 2,
          option:
            " I take a course of lactobacillus after antibiotic treatment.",
        },
        {
          id: 3,
          option:
            " I eat 14 ounces of vegetables and fruit every day, get the right fats, and have adequate protein.",
        },
        { id: 4, option: " I don't know what that is" },
      ],
      backendKey: "Microbiome",
    },
    {
      question: "What colour is your urine?",
      answers: [
        { id: 1, option: "Light yellow or almost transparent" },
        { id: 2, option: "Blue colour" },
        { id: 3, option: "Pink Colour" },
        { id: 4, option: "Brown Colour" },
        { id: 5, option: "Orange Colour" },
        { id: 6, option: "Dark Colour" },
        { id: 7, option: "Red Colour" },
        { id: 8, option: "Prefer not to answer  " },
      ],
      backendKey: "Urine",
    },

    {
      question: "Do you take any immune-boosting medications?",
      answers: [
        { id: 1, option: "Vitamin D" },
        { id: 2, option: "Vitamin C" },
        { id: 3, option: "Zinc" },
        { id: 4, option: "Selenium" },
        { id: 5, option: "Iron" },
        { id: 6, option: "Multivitamins for a stronger immune system" },
        { id: 7, option: "No" },
      ],
      backendKey: "ImmuneBoostingMedication",
    },
    {
      question: "Have you had any infectious diseases?",
      answers: [
        { id: 2, option: "Chicken pox Rubella" },
        { id: 3, option: "Hepatitis" },
        { id: 1, option: "Mups" },
        { id: 4, option: "Measles" },
        { id: 5, option: "Whooping cough" },
        { id: 7, option: "Tuberculosis" },
        { id: 6, option: "No" },
      ],
      backendKey: "InfectiousDiseases",
    },
    {
      question: "Do you have vaccinations?",
      answers: [
        { id: 1, option: "I vaccinate according to the calendar" },
        { id: 2, option: "I vaccinate due to epidemiological conditions" },
        { id: 3, option: "I vaccinate if I travel to specific countries" },
        { id: 4, option: "Other" },
        { id: 5, option: "I don't vaccinate" },
      ],
      backendKey: "Vaccinations",
    },
    {
      question:
        "Have any of your family members been diagnosed with autoimmune diseases?",
      answers: [
        { id: 1, option: "I don't know" },
        { id: 2, option: "Rheumatoid arthritis" },
        { id: 3, option: "Systemic lupus erythematosus" },
        { id: 4, option: "Autoimmune thyroiditis" },
        { id: 7, option: "Type 1 diabetes" },
        { id: 5, option: "Other" },
        { id: 6, option: "No, no family members have any autoimmune diseases" },
      ],
      backendKey: "AutimmuneDiseases",
    },
  ];

  const [selectedOption, setSelectedOption] = useState({
    DescribesYouBestIM: "",
    LifeStyle: "",
    ChronicDiseases: "",
    Microbiome: "",
    Urine: "",
    ImmuneBoostingMedication: "",
    InfectiousDiseases: "",
    Vaccinations: "",
    AutimmuneDiseases: "",
  });

  const getSelectedOptions = async () => {
    try {
      const targetButton = document.querySelector("#immunityAccordion");
      if (!targetButton.classList.contains("collapsed")) {
        const res = await axios.get(
          `${process.env.REACT_APP_BASE_URL}/health-profile/immunity/get/${userId}`,
          {
            headers: {
              Authorization: token,
            },
          }
        );


        if (res?.status === 200) {
          setSelectedOption(res?.data?.immunity);
        }
      }
    } catch (error) {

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
        `${process.env.REACT_APP_BASE_URL}/health-profile/immunity/add/${userId}`,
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
      console.error("ERROR", err)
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

    let updatedSelected = selectedOption[backendKey];
    let myObj = multiSelectAccordion.find((item) => item.backendKey === backendKey);
    const myIndex = myObj.answers.findIndex(item => item.option === 'None of the above') + 1;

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
    <div class="accordion-item inner-accordion-body-syst">
      <h2 class="accordion-header" id="panelsStayOpen-headingfour-innerone">
        <button
          className="accordion-button collapsed"
          id="immunityAccordion"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#panelsStayOpen-collapsefour-innerone"
          aria-expanded="false"
          aria-controls="panelsStayOpen-collapsefour-innerone"
          onClick={getSelectedOptions}
          ref={accordionRefButton}
        >
          Immunity
          <CircularProgressBar value={completedPerecntages} completedValue={2} />
        </button>
      </h2>
      <div
        id="panelsStayOpen-collapsefour-innerone"
        class="accordion-collapse collapse"
        aria-labelledby="panelsStayOpen-headingfour-innerone"
        ref={accordionRefBody}
      >
        <div class="accordion-body">
          <div className="content-accordion-body-customer-health">
            {/* multi select accordion question */}
            {multiSelectAccordion.map((pairKey, indexQuestion) => {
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
                        <div key={indAnswer}>
                          <input
                            type="checkbox"
                            className="btn-check"
                            name={pairKey.backendKey}
                            id={answer.id + pairKey.backendKey}
                            value={selectedOption[pairKey.backendKey]}
                            onClick={() => {
                              handledescribesMulti(pairKey.backendKey, answer.id, answer.option);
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
              );
            })}
            {/* multi select accordion question */}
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
                        <div key={indAnswer}>
                          <input
                            type="radio"
                            className="btn-check"
                            name={pairKey.backendKey}
                            id={answer.id + pairKey.backendKey}
                            value={selectedOption[pairKey.backendKey]}
                            onClick={() => {
                              handleOptionChange(pairKey.backendKey, answer.id);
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
