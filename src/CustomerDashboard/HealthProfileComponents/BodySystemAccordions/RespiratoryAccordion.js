import React, { useEffect, useState, useRef } from "react";
import { getCookie } from "../../../assets/helpers/Helpers";
import axios from "axios";
import ErrorPopup from "../../../Components/Popups/ErrorPopup";
import CircularProgressBar from "../CircularProgressBar/CircularProgressBar";
import { useDispatch } from "react-redux";
import { customerProfileUpdated } from "../../../assets/Store/reducers/CurrentUser";

export default function RespiratoryAccordion({ completedPerecntages }) {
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
      question: "Do you have any chronic illnesses or breathing problems?",
      answers: [
        { id: 1, option: "Bronchial asthma" },
        { id: 2, option: "Chronic bronchitis" },
        { id: 3, option: "Lung inflammation several times a year" },
        { id: 4, option: "Cystic fibrosis" },
        { id: 5, option: "Other" },
        { id: 6, option: "None of the above" },
      ],
      backendKey: "BreathingProblems",
      isMultiSelect: true,
    },
    {
      question: "Do you have any of these symptoms?",
      answers: [
        { id: 1, option: "Common fevers" },
        { id: 2, option: "Dry cough" },
        { id: 3, option: "Cough with phlegm" },
        { id: 4, option: "Sharp pain in the chest on deep inhalation" },
        { id: 5, option: "Difficulty breathing while exercising" },
        { id: 6, option: "Difficulty breathing while at rest" },
        { id: 7, option: "Other" },
        { id: 8, option: "None of the above" },
      ],
      backendKey: "SymptomsRP",
      isMultiSelect: true,
    },
    {
      question:
        "Do you work in a factory with asbestos dust, flour dust, or construction dust?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "Yes" },
        { id: 3, option: "I used to" },
      ],
      backendKey: "Working",
      isMultiSelect: false,
    },
    {
      question: "Do you have seasonal allergies?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "When i was a kid" },
        { id: 3, option: "Occasionally, but not every year" },
        { id: 4, option: "Yes, every Spring" },
        { id: 5, option: "Yes, all year round" },
      ],
      backendKey: "SeasonalAllergies",
      isMultiSelect: false,
    },
  ];

  const [selectedOption, setSelectedOption] = useState({
    BreathingProblems: "",
    SymptomsRP: "",
    Working: "",
    SeasonalAllergies: "",
  });

  const getSelectedOptions = async () => {
    try {
      const targetButton = document.querySelector("#respiratoryAccordion");
      if (!targetButton.classList.contains("collapsed")) {
        const res = await axios.get(
          `${process.env.REACT_APP_BASE_URL}/health-profile/respiratory/get/${userId}`,
          {
            headers: {
              Authorization: token,
            },
          }
        );

        if (res?.status === 200) {
          setSelectedOption(res?.data?.respiratory);
        }
      }
    } catch (error) {
      console.error("ERROR", error);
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
        `${process.env.REACT_APP_BASE_URL}/health-profile/respiratory/add/${userId}`,
        selectedOption,
        {
          headers: {
            Authorization: token,
          },
        }
      );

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
      console.error("ERROR", error);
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
    let myObj = accordions.find((item) => item.backendKey === backendKey)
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
      <h2 class="accordion-header" id="panelsStayOpen-headingfour-innerfour">
        <button
          className="accordion-button collapsed"
          id="respiratoryAccordion"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#panelsStayOpen-collapsefour-innerfour"
          aria-expanded="false"
          aria-controls="panelsStayOpen-collapsefour-innerfour"
          onClick={getSelectedOptions}
          ref={accordionRefButton}
        >
          Respiratory
          <CircularProgressBar value={completedPerecntages} completedValue={2} />
        </button>
      </h2>
      <div
        id="panelsStayOpen-collapsefour-innerfour"
        class="accordion-collapse collapse"
        aria-labelledby="panelsStayOpen-headingfour-innerfour"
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
                        <div key={indAnswer}>
                          <input
                            type={pairKey.isMultiSelect ? 'checkbox' : 'radio'}
                            className="btn-check"
                            name={pairKey.backendKey}
                            id={answer.id + pairKey.backendKey}
                            value={selectedOption[pairKey.backendKey]}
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
