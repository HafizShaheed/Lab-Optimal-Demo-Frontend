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
      question:
        "Do any of your close relatives have heart and vascular problems?",
      answers: [
        { id: 1, option: "Yes" },
        { id: 2, option: "No" },
        { id: 3, option: "I don't know" },
      ],
      backendKey: "RelativesWithDisease",
      isMultiSelect: false,
    },
    {
      question:
        "What heart and vascular problems do your close relatives have?",
      answers: [
        { id: 1, option: "High blood pressure" },
        { id: 2, option: "Myocardial infraction (heart attack)" },
        { id: 3, option: "Stroke" },
        { id: 4, option: "Type 2 diabetes" },
        { id: 5, option: "None of the above" },
      ],
      backendKey: "RelativesMeasurment",
      isMultiSelect: true,
    },
    {
      question: "Are you experiencing any of these symptoms?",
      answers: [
        { id: 1, option: "Increased fatigue" },
        { id: 2, option: "Shaking hands" },
        { id: 3, option: "Pale face or earlobes, blue lips" },
        { id: 4, option: "Spinal pain" },
        { id: 5, option: "Swelling in the lower extremities" },
        { id: 6, option: "Changes in pulse frequency or rythm" },
        {
          id: 7,
          option: "Irregular heart rhythm, feelings of sudden heart movements",
        },
        { id: 8, option: "Fainting for no reason" },
        { id: 9, option: "None of the above" },
      ],
      backendKey: "SymptomsCD",
      isMultiSelect: true,
    },
    {
      question: "What best describes your average blood pressure?",
      answers: [
        { id: 1, option: "Within the normal range" },
        { id: 2, option: "Always low" },
        { id: 3, option: "Sometime high" },
        { id: 4, option: "Always high" },
        { id: 5, option: "Sometimes extremely high (hypertensive crisis)" },
        { id: 6, option: "I don't know" },
      ],
      backendKey: "AverageBP",
      isMultiSelect: false,
    },
    {
      question: "Do you take any medication on a regular basis?",
      answers: [
        { id: 1, option: "Nonsteriodal anti-inflammatories" },
        { id: 2, option: "Sulfonylurea class antidiabetic pills" },
        { id: 3, option: "Hypertensive" },
        { id: 4, option: "Asthma medications" },
        { id: 5, option: "Anti arrhythmic" },
        { id: 6, option: "Antineoplatic" },
        { id: 7, option: "Antiaggregants" },
        { id: 8, option: "None of these" },
      ],
      backendKey: "MedicationsCD",
      isMultiSelect: true,
    },
    {
      question: "What is your cholesterol level?",
      answers: [
        { id: 1, option: "I don't know" },
        { id: 2, option: "Within the normal range" },
        { id: 3, option: "Slightly above normal" },
        { id: 4, option: "Twice the normal level" },
      ],
      backendKey: "CholestrolCD",
      isMultiSelect: false,
    },
    {
      question: "Have you had any heart surgeries?",
      answers: [
        { id: 1, option: "Coronary artery bypass surgery" },
        { id: 2, option: "Recurrent aorto-coronary bypass" },
        { id: 3, option: "Valve replacement" },
        { id: 4, option: "Donor heart transplantation" },
        { id: 5, option: "No" },
      ],
      backendKey: "HeartSurgeries",
      isMultiSelect: false,
    },
    {
      question: "Do you have any chronic diseases?",
      answers: [
        { id: 1, option: "Arterial hypertension" },
        { id: 2, option: "Type 2 diabetes" },
        { id: 3, option: "Aortic aneurysm" },
        { id: 4, option: "Rheumatism" },
        { id: 5, option: "Asthma" },
        { id: 6, option: "None of these" },
      ],
      backendKey: "ChronicDisease",
      isMultiSelect: true,
    },
    {
      question:
        "Which of these best describes your diet over the past 3 months?",
      answers: [
        { id: 1, option: "Standard" },
        { id: 2, option: "Mediterranean" },
        { id: 3, option: "Vegetarian" },
        { id: 4, option: "Vegan" },
        { id: 5, option: "Mostly processed and sugar foods" },
        { id: 6, option: "Keto / LCHF" },
        { id: 7, option: "Paleo" },
        { id: 8, option: "Carnivore" },
        { id: 9, option: "Pescatarian" },
        { id: 10, option: "High protein" },
        { id: 11, option: "Autoimmune protocols" },
        { id: 12, option: "Other" },
      ],
      backendKey: "Diet",
      isMultiSelect: false,
    },
    {
      question: "Do you practice intermittent fasting?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "Yes" },
        { id: 3, option: "Sometimes I fast for 72 hours" },
      ],
      backendKey: "Fasting",
      isMultiSelect: false,
    },
    {
      question:
        "How often do you workouts? (Working out raises your heartbeat to at least 120-150bpm)",
      answers: [
        { id: 1, option: "Never" },
        { id: 2, option: "1-2 hrs per week" },
        { id: 3, option: "3-5hrs per week" },
        { id: 4, option: "6+hrs per week" },
      ],
      backendKey: "Workout",
      isMultiSelect: false,
    },
  ];

  const [selectedOption, setSelectedOption] = useState({
    RelativesWithDisease: "",
    RelativesMeasurment: "",
    SymptomsCD: "",
    AverageBP: "",
    MedicationsCD: "",
    CholestrolCD: "",
    HeartSurgeries: "",
    ChronicDisease: "",
    Diet: "",
    Fasting: "",
    Workout: "",
  });

  const getSelectedOptions = async () => {
    try {
      const targetButton = document.querySelector("#cardiovascularAccordion");
      if (!targetButton.classList.contains("collapsed")) {
        const res = await axios.get(
          `${process.env.REACT_APP_BASE_URL}/health-profile/cardio/get/${userId}`,
          {
            headers: {
              Authorization: token,
            },
          }
        );

        if (res?.status === 200) {
          setSelectedOption(res?.data?.cardiovascular);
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
        `${process.env.REACT_APP_BASE_URL}/health-profile/cardio/add/${userId}`,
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
      console.error("ERROR", error);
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
    <div class="accordion-item inner-accordion-body-syst">
      <h2 class="accordion-header" id="panelsStayOpen-headingfour-innereight">
        <button
          // class="accordion-button collapsed"
          id="cardiovascularAccordion"
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#panelsStayOpen-collapsefour-innereight"
          aria-expanded="false"
          aria-controls="panelsStayOpen-collapsefour-innereight"
          onClick={getSelectedOptions}
          ref={accordionRefButton}
        >
          Cardiovascular
          <CircularProgressBar value={completedPerecntages} completedValue={3} />
        </button>
      </h2>
      <div
        id="panelsStayOpen-collapsefour-innereight"
        class="accordion-collapse collapse"
        aria-labelledby="panelsStayOpen-headingfour-innereight"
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
