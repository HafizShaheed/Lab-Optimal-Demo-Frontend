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
      question: "Have you noticed any changes in urination?",
      answers: [
        { id: 1, option: "Pain when urinating" },
        { id: 2, option: "Blood when urinating" },
        { id: 3, option: "Full-feeling bladder" },
        {
          id: 4,
          option:
            "Urination requires great difficulty or pressure on the lower abdomen",
        },
        { id: 5, option: "Itching in the urethra" },
        { id: 6, option: "Decreased urine output" },
        { id: 7, option: "No" },
      ],
      backendKey: "Urination",
      isMultiSelect: false,
    },
    {
      question: "Which best describes your urine?",
      answers: [
        { id: 1, option: "Normal" },
        { id: 2, option: "A sharp, bad odor" },
        { id: 3, option: "Foamy" },
        { id: 4, option: "Cloudy with foul odor" },
        { id: 5, option: "Milk-white" },
      ],
      backendKey: "Description",
      isMultiSelect: false,
    },
    {
      question: "Do you commonly experience any of these symptoms?",
      answers: [
        { id: 1, option: "Swelling of the eyelids, face arms, and legs" },
        { id: 2, option: "Lower back pain" },
        { id: 3, option: "Slightly elevated temperature" },
        { id: 4, option: "Fatigue" },
        { id: 5, option: "Headaches" },
        { id: 6, option: "Unusual discharge from the urinary tract" },
        { id: 7, option: "Discomfort and brining sensation in the genitals" },
        { id: 8, option: "High blood pressure" },
        { id: 9, option: "None of the above" },
      ],
      backendKey: "SymptomsUG",
      isMultiSelect: true,
    },
    {
      question:
        "Do you commonly experience pain? Choose the option that best describes it:",
      answers: [
        { id: 1, option: "Aching, heavy pain on both sides of the lower back" },
        { id: 2, option: "Intense pain on one side of the lower back" },
        { id: 3, option: "A pulling sensation in the lower abdomen" },
        { id: 4, option: "Sharp pain radiating to the urethra and genitals" },
        { id: 5, option: "Aching pain in the groin" },
        { id: 6, option: "Renal colic" },
        { id: 7, option: "No pain" },
      ],
      backendKey: "GenitalPain",
      isMultiSelect: false,
    },
    {
      question: "Have you ever been diagnosed with kidney disease?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "I don't know" },
        { id: 3, option: "Yes, with inflammation" },
        { id: 4, option: "Yes, due to a chronic kidney problem" },
        { id: 5, option: "Yes, due to congenital kidney changes" },
      ],
      backendKey: "KidneyDisease",
      isMultiSelect: false,
    },
    {
      question: "Do you take any medication on regular basis?",
      answers: [
        { id: 1, option: "Nonsteriodal anti-inflammatory drugs" },
        { id: 2, option: "Aminoglycosides" },
        { id: 3, option: "Antifungal drugs" },
        { id: 4, option: "Antineoplastic drugs" },
        {
          id: 5,
          option: "ACE inhibitors (Angiotensin converting enzyme inhibitors)",
        },
        { id: 6, option: "Cyclosporines" },
        { id: 7, option: "None of these" },
      ],
      backendKey: "MedicationsUG",
      isMultiSelect: true,
    },
    {
      question: "Do you have any hereditary kidney diseases?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "Vitamin D-dependent rickets" },
        { id: 3, option: "Renal dysgenesis" },
        { id: 4, option: "Alport syndrome" },
        { id: 5, option: "Other" },
      ],
      backendKey: "HereditaryKidneyDisease",
      isMultiSelect: false,
    },
    {
      question: "How much fluid do you drink per day?",
      answers: [
        { id: 1, option: "600-900mL" },
        { id: 2, option: "900-1300mL" },
        { id: 3, option: "1300-1600mL" },
        { id: 4, option: "1600-2000mL" },
        { id: 5, option: "2000mL +" },
      ],
      backendKey: "QtyOfDrink",
      isMultiSelect: false,
    },
    {
      question: "Have you had any of these injuries?",
      answers: [
        { id: 1, option: "Contusion of the lumbar region" },
        { id: 2, option: "Burns over a large part of the body" },
        { id: 3, option: "Crush syndrome" },
        { id: 4, option: "None of the above" },
      ],
      backendKey: "Injuries",
      isMultiSelect: true,
    },
    {
      question:
        "Have you been diagnosed with any sexually transmitted diseases?",
      answers: [
        { id: 1, option: "Yes, treated" },
        { id: 2, option: "Yes, untreated" },
        { id: 3, option: "I have not, but my partner has" },
        { id: 4, option: "No" },
      ],
      backendKey: "STD",
      isMultiSelect: false,
    },
  ];

  const [selectedOption, setSelectedOption] = useState({
    Urination: "",
    Description: "",
    SymptomsUG: "",
    GenitalPain: "",
    KidneyDisease: "",
    MedicationsUG: "",
    HereditaryKidneyDisease: "",
    QtyOfDrink: "",
    Injuries: "",
    STD: "",
  });


  const getSelectedOptions = async () => {
    try {
      const targetButton = document.querySelector("#urogenitalAccordion");
      if (!targetButton.classList.contains("collapsed")) {
        const res = await axios.get(
          `${process.env.REACT_APP_BASE_URL}/health-profile/urogenital/get/${userId}`,
          {
            headers: {
              Authorization: token,
            },
          }
        );

        console.log("GETDATA", res?.data?.urogenital);

        if (res?.status === 200) {
          setSelectedOption(res?.data?.urogenital);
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
        `${process.env.REACT_APP_BASE_URL}/health-profile/urogenital/add/${userId}`,
        selectedOption,
        {
          headers: {
            Authorization: token,
          },
        }
      );

      console.log("POSTDATA", selectedOption);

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
      <h2 class="accordion-header" id="panelsStayOpen-headingfour-innernine">
        <button
          id="urogenitalAccordion"
          className="accordion-button collapsed"
          // class="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#panelsStayOpen-collapsefour-innernine"
          aria-expanded="false"
          aria-controls="panelsStayOpen-collapsefour-innernine"
          onClick={getSelectedOptions}
          ref={accordionRefButton}
        >
          Urogenital
          <CircularProgressBar value={completedPerecntages} completedValue={2} />
        </button>
      </h2>
      <div
        id="panelsStayOpen-collapsefour-innernine"
        class="accordion-collapse collapse"
        aria-labelledby="panelsStayOpen-headingfour-innernine"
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
