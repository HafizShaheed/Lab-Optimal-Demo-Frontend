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
      question: "Have you ever been diagnosed with viral hepatitis (jaundice)?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "I had jaundice as a child" },
        { id: 3, option: "I have hepatitis B" },
        { id: 4, option: "I have hepatitis C" },
        { id: 5, option: "I don't know" },
      ],
      backendKey: "Hepatitis",
      isMultiSelect: false,
    },
    {
      question: "Have you noticed any changes in your bodily waste?",
      answers: [
        { id: 1, option: "No change" },
        { id: 2, option: "Dark urine and light stool" },
        { id: 3, option: "Brown-tinged urine" },
        { id: 4, option: "Pale yellow or green liquid stools" },
        { id: 5, option: "Unstable stools, severe flatulence" },
        { id: 6, option: "Black stools" },
        { id: 7, option: "Whitish urine, like milk" },
      ],
      backendKey: "ChangeInBodilyWaste",
      isMultiSelect: false,
    },
    {
      question: "Do you take any medications on a regular basis?",
      answers: [
        { id: 1, option: "Drugs for gout" },
        { id: 2, option: "Drugs for tuberculosis" },
        {
          id: 3,
          option:
            "Nonsteriodal anti-inflammatory drugs (For example, paracetamol and ibuprofen.)",
        },
        { id: 4, option: "Tetracycline antibiotics" },
        { id: 5, option: "Corticosteroid hormones" },
        { id: 6, option: "Antifungal agents" },
        { id: 7, option: "Valproic acid epilepsy medications" },
        { id: 8, option: "None of the above" },
      ],
      backendKey: "MedicationsLV",
      isMultiSelect: true,
    },
    {
      question: "Do you have any genetic conditions?",
      answers: [
        { id: 1, option: "Gilbert syndrome" },
        { id: 2, option: "Wilson's disease" },
        { id: 3, option: "Hemochromatosis" },
        { id: 4, option: "Tyrosinemia" },
        { id: 5, option: "Congenital liver and bile duct abnormalities" },
        { id: 6, option: "None of the above" },
      ],
      backendKey: "GeneticConditions",
      isMultiSelect: true,
    },
    {
      question: "How frequently do you eat fatty foods?",
      answers: [
        { id: 1, option: "Not at all" },
        { id: 2, option: "Rarely" },
        { id: 3, option: "Regularly" },
        { id: 4, option: "Frequently" },
        { id: 5, option: "Constantly" },
      ],
      backendKey: "FattyFoods",
      isMultiSelect: false,
    },
    {
      question:
        "Does your job involve toxic substances? (Pesticides, insecticides, arsenic, aldehydes, phenols, etc.)",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "Yes" },
      ],
      backendKey: "ToxicSubstance",
      isMultiSelect: false,
    },
    {
      question: "Have you ever suffered from poisoning?",
      answers: [
        {
          id: 1,
          option:
            "Poisoning by industrial toxins (Pesticides, insecticides, arsenic, aldehydes, phenols, etc.)",
        },
        { id: 2, option: "Poisoning by mushrooms or plants" },
        { id: 3, option: "Poisoning from canned food (botulism)" },
        { id: 4, option: "Poisoning caused by salmonella" },
        { id: 5, option: "No" },
      ],
      backendKey: "Poisoning",
      isMultiSelect: false,
    },
    {
      question: "Select all symptoms you're currently experiencing:",
      answers: [
        { id: 1, option: "Burping rotten" },
        { id: 2, option: "Heartburn" },
        { id: 3, option: "Heaviness under the right side of the ribs" },
        { id: 4, option: "Bruising" },
        { id: 5, option: "Bright veins around navel" },
        { id: 6, option: "A bitter taste in the mouth" },
        { id: 7, option: "Constant thirst" },
        { id: 8, option: "Nausea and vomiting" },
        { id: 9, option: "Itchy skin" },
        { id: 10, option: "Fever" },
        { id: 11, option: "Constant fatigue or weakness" },
        { id: 12, option: "Yellowing eyeballs" },
        { id: 13, option: "Abdominal pain" },
        { id: 14, option: "None of these" },
      ],
      backendKey: "SymptomsLV",
      isMultiSelect: true,
    },
    {
      question: "Is there pain in your abdomen? If yes, describe it:",
      answers: [
        { id: 1, option: "No pain" },
        { id: 2, option: "Occasionally, unrelated to anything" },
        { id: 3, option: "Occasionally, elated to eating" },
        { id: 4, option: "Cramping on the right side" },
        { id: 5, option: "Slightly dull or aching pain in right upper side" },
        {
          id: 6,
          option:
            "Pain on the right side, radiating to clavicle and shoulder blade",
        },
      ],
      backendKey: "AbdominalPain",
      isMultiSelect: false,
    },
  ];

  const [selectedOption, setSelectedOption] = useState({
    Hepatitis: "",
    ChangeInBodilyWaste: "",
    MedicationsLV: "",
    GeneticConditions: "",
    FattyFoods: "",
    ToxicSubstance: "",
    Poisoning: "",
    SymptomsLV: "",
    AbdominalPain: "",
  });

  const getSelectedOptions = async () => {
    try {
      const targetButton = document.querySelector("#liverAccordion");
      if (!targetButton.classList.contains("collapsed")) {
        const res = await axios.get(
          `${process.env.REACT_APP_BASE_URL}/health-profile/liver/get/${userId}`,
          {
            headers: {
              Authorization: token,
            },
          }
        );

        if (res?.status === 200) {
          setSelectedOption(res?.data?.liver);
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
        `${process.env.REACT_APP_BASE_URL}/health-profile/liver/add/${userId}`,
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
      <h2 class="accordion-header" id="panelsStayOpen-headingfour-innersix">
        <button
          // class="accordion-button collapsed"
          className="accordion-button collapsed"
          id="liverAccordion"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#panelsStayOpen-collapsefour-innerseven"
          aria-expanded="false"
          aria-controls="panelsStayOpen-collapsefour-innerseven"
          onClick={getSelectedOptions}
          ref={accordionRefButton}
        >
          Liver
          <CircularProgressBar value={completedPerecntages} completedValue={2} />
        </button>
      </h2>
      <div
        id="panelsStayOpen-collapsefour-innerseven"
        class="accordion-collapse collapse"
        aria-labelledby="panelsStayOpen-headingfour-innerseven"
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
