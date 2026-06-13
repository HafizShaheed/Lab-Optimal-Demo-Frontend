import React, { useEffect, useState, useRef } from "react";
import { getCookie } from "../../../assets/helpers/Helpers";
import axios from "axios";
import ErrorPopup from "../../../Components/Popups/ErrorPopup";
import CircularProgressBar from "../CircularProgressBar/CircularProgressBar";
import { useDispatch } from "react-redux";
import { customerProfileUpdated } from "../../../assets/Store/reducers/CurrentUser";
import { useSelector } from "react-redux";

export default function BloodAccordion({ completedPerecntages }) {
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

  const accordions = [
    {
      question: "Do you have any of the following symptoms?",
      answers: [
        { id: 1, option: "Dizziness" },
        { id: 2, option: "Flickers in front of eyes during physical activity" },
        { id: 3, option: "Increased fatigue" },
        { id: 4, option: "Weakness" },
        { id: 5, option: "Bleeding gums" },
        { id: 6, option: "Fine skin rash" },
        { id: 7, option: "Bruising and bruising easily" },
        { id: 8, option: "Frequent heavy nosebleeds" },
        { id: 9, option: "Enlarged lumphnodes" },
        { id: 10, option: "Rapid pulse" },
        { id: 11, option: "None of the above" },
      ],
      backendKey: "SymptomsBD",
      isMultiSelect: true,
    },
    {
      question: "Do you have an enlarged liver or spleen?",
      answers: [
        { id: 1, option: "Enlarged spleen" },
        { id: 2, option: "Enlarged liver" },
        { id: 3, option: "Enlarged liver and spleen" },
        { id: 4, option: "I don't know" },
        { id: 5, option: "No" },
      ],
      backendKey: "Enlarged",
      isMultiSelect: false,
    },
    {
      question: "Do you take any medication on a regular basis?",
      answers: [
        { id: 1, option: "Nonsteroidal anti-inflammatory drugs" },
        { id: 2, option: "Antiaggregants" },
        { id: 3, option: "Iron supplements" },
        { id: 4, option: "Vitamin B12 supplements" },
        { id: 5, option: "Antihemophilic drugs" },
        { id: 6, option: "Antineoplastic drugs" },
        { id: 7, option: "Combined oral contraceptives" },
        { id: 8, option: "None of the above" },
      ],
      backendKey: "MedicationsBD",
      isMultiSelect: true,
    },
    {
      question: "Which of these best describes your natural skin colour?",
      answers: [
        { id: 1, option: "My skin color is normal" },
        { id: 2, option: "My skin has a yellow hue" },
        { id: 3, option: "My skin is pale" },
        { id: 4, option: "My skin has a bluish hue" },
        { id: 5, option: "My skin has a green hue" },
        { id: 6, option: "My skin is flushed" },
      ],
      backendKey: "SkinColor",
      isMultiSelect: false,
    },
    {
      question: "What do your nails look like?",
      answers: [
        { id: 1, option: "Good" },
        { id: 2, option: "Vertical eidges" },
        { id: 3, option: "Yellow-ish colour " },
        { id: 4, option: "White lines and/or dots" },
        { id: 5, option: "Nail pitting" },
        { id: 6, option: "Barely visible lunulae" },
        { id: 7, option: "Breaking or splitting" },
        { id: 8, option: "Horizontal ridges" },
        { id: 9, option: "Continue" },
      ],
      backendKey: "Nails",
      isMultiSelect: false,
    },
    {
      question: "What colour is your stool?",
      answers: [
        { id: 1, option: "Brown" },
        { id: 2, option: "Dark brown" },
        { id: 3, option: "Light brown " },
        { id: 4, option: "Orange-coloured" },
        { id: 5, option: "Raddish-coloured" },
        { id: 6, option: "Green-coloured" },
        { id: 7, option: "Light yellow " },
        { id: 8, option: "Black-coloured" },
        { id: 9, option: "Greenish-black" },
        { id: 10, option: "Greyish-white" },
        { id: 11, option: "Prefer not to answer" },
      ],
      backendKey: "StoolColor",
      isMultiSelect: false,
    },
    {
      question: "Do you have or have you ever had a blood disorder?",
      answers: [
        { id: 1, option: "I don't know" },
        { id: 2, option: "Hemophilia" },
        { id: 3, option: "Thrombocytopenia " },
        { id: 4, option: "Thrombosis" },
        { id: 5, option: "Immunodeficiency, including HIV" },
        { id: 6, option: "Anemia" },
        { id: 7, option: "Leukemia " },
        { id: 8, option: "None of the above" },
      ],
      backendKey: "BloodDisorder",
      isMultiSelect: true,
    },
    {
      question: "Have you had a blood transfusion or blood components?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "I don't know" },
        { id: 3, option: "Yes, with transfused red blood cells " },
        { id: 4, option: "Yes, with transfused plasma" },
        { id: 5, option: "Other" },
      ],
      backendKey: "BloodTransfusion",
      isMultiSelect: false,
    },
    {
      question: "Do you regularly experience pain in any part of your body?",
      answers: [
        { id: 1, option: "No, everything feels good" },
        { id: 2, option: "Pain in the central upper part of the chest" },
        { id: 3, option: "Abdominal pain on the right side" },
        { id: 4, option: "Pain in the head" },
        { id: 5, option: "Pain in the central upper part of the chest" },
        { id: 6, option: "Lower abdominal pain" },
        { id: 7, option: "Prefer not to answer" },
      ],
      backendKey: "Pain",
      isMultiSelect: false,
    },
    {
      question: "Have you had any of the following exotic diseases?",
      answers: [
        { id: 1, option: "Malaria" },
        { id: 2, option: "Yellow fever" },
        { id: 3, option: "Lyme disease" },
        { id: 4, option: "Typhus fever" },
        { id: 5, option: "Other" },
        { id: 6, option: "No" },
      ],
      backendKey: "ExoticDisease",
      isMultiSelect: false,
    },
  ];

  const [selectedOption, setSelectedOption] = useState({
    SymptomsBD: "",
    Enlarged: "",
    MedicationsBD: "",
    SkinColor: "",
    Nails: "",
    StoolColor: "",
    BloodDisorder: "",
    BloodTransfusion: "",
    Pain: "",
    ExoticDisease: "",
  });

  const getSelectedOptions = async () => {
    try {
      const targetButton = document.querySelector("#bloodAccordion");
      if (!targetButton.classList.contains("collapsed")) {
        const res = await axios.get(
          `${process.env.REACT_APP_BASE_URL}/health-profile/blood/get/${userId}`,
          {
            headers: {
              Authorization: token,
            },
          }
        );

        if (res?.status === 200) {
          setSelectedOption(res?.data?.data);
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
        `${process.env.REACT_APP_BASE_URL}/health-profile/blood/add/${userId}`,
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

  useEffect(() => {
    SETGENDER(currentUser?.gender);
  }, [currentUser]);
  return (
    <div class="accordion-item inner-accordion-body-syst">
      <h2 class="accordion-header" id="panelsStayOpen-headingfour-innerfive">
        <button
          className="accordion-button collapsed"
          id="bloodAccordion"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#panelsStayOpen-collapsefour-innerfive"
          aria-expanded="false"
          aria-controls="panelsStayOpen-collapsefour-innerfive"
          onClick={getSelectedOptions}
          ref={accordionRefButton}
        >
          Blood
          <CircularProgressBar value={completedPerecntages} completedValue={2} />
        </button>
      </h2>
      <div
        id="panelsStayOpen-collapsefour-innerfive"
        class="accordion-collapse collapse"
        aria-labelledby="panelsStayOpen-headingfour-innerfive"
        ref={accordionRefBody}
      >
        <div class="accordion-body">
          <div className="content-accordion-body-customer-health">
            {/* First Inner Accordion Question Box  */}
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
