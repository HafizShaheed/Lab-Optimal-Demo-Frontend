import React, { useEffect, useState, useRef } from "react";
import ErrorPopup from "../../../Components/Popups/ErrorPopup";
import axios from "axios";
import { getCookie } from "../../../assets/helpers/Helpers";
import CircularProgressBar from "../CircularProgressBar/CircularProgressBar";
import { useDispatch } from "react-redux";
import { customerProfileUpdated } from "../../../assets/Store/reducers/CurrentUser";

export default function DigestiveAccordion({ completedPerecntages }) {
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

  const multiDiscribe = [
    {
      question: "Which of these best describes you? Select all that apply.",
      answers: [
        { id: 1, option: "I have frequent indigestion" },
        { id: 2, option: "I take enzymes and feel worse without them" },
        { id: 3, option: "I like to eat a lot and often" },
        { id: 4, option: "I often feel sick after eating" },
        { id: 5, option: " I get heartburn" },
        { id: 6, option: "If I don't eat, I get a headache" },
        { id: 7, option: "Nothing tastes good to me" },
        { id: 8, option: " I have to pee right after I eat" },
        { id: 9, option: "I often vomit bile" },
        { id: 10, option: "I eat too much" },
        { id: 11, option: "None of the above" },
      ],
      backendKey: "DescribesYouBestDG",
    },
    {
      question: "Do you have any outward signs of digestive distress?",
      answers: [
        { id: 1, option: "Bitter mouth after meals" },
        { id: 2, option: "Constipation" },
        { id: 3, option: "Bloody stools" },
        { id: 4, option: "I often have sores or issues in my mouth" },
        {
          id: 5,
          option:
            "Pain on the right side of the stomach after eating greasy foods",
        },
        { id: 6, option: "None of the above" },
      ],
      backendKey: "DigestiveDistress",
    },
    {
      question: "Which of these best describes your bowel movements?",
      answers: [
        { id: 1, option: "Increased gas" },
        { id: 2, option: "Frequently constipated" },
        { id: 3, option: "Frequently liquid stools" },
        { id: 4, option: "Stinky, persistent smelling stools" },
        { id: 5, option: "Strange coloured stools" },
        { id: 6, option: "Stools with undigested food" },
        { id: 7, option: "Thin, pencil-like stools" },
        { id: 8, option: "Other" },
        { id: 9, option: "None of the above" },
      ],
      backendKey: "BowelMovements",
    },
  ];

  const accordions = [
    {
      question: "How often do you use chemicals to clean your home?",
      answers: [
        { id: 1, option: "Never" },
        { id: 2, option: "I only use natural products" },
        { id: 3, option: "I wash everything with chemical cleaners" },
        { id: 4, option: "Other" },
      ],
      backendKey: "Chemicals",
    },
    {
      question: "What kind of pets do you have?",
      answers: [
        { id: 1, option: "Dog" },
        { id: 2, option: "Cat" },
        { id: 3, option: "Rabbit" },
        { id: 4, option: "Other" },
        { id: 5, option: "I don't have any pets" },
      ],
      backendKey: "Pets",
    },
    {
      question: "Do you eat raw meat, minced meat, or freshwater fish?",
      answers: [
        { id: 1, option: "Never" },
        { id: 2, option: "Occasionally" },
        { id: 3, option: "Often" },
      ],
      backendKey: "TypeOfMeat",
    },
    {
      question: "Are there any foods that you cannot eat?",
      answers: [
        { id: 1, option: "I don't eat meat" },
        { id: 2, option: "I don't eat fish" },
        { id: 3, option: "I cannot eat animal proteins" },
        { id: 4, option: "I cannot eat spicy foods" },
        { id: 5, option: "Other" },
        { id: 6, option: "No, I eat everything" },
      ],
      backendKey: "FoodCantEat",
    },
    {
      question: "Do you have any gastrointestinal diseases?",
      answers: [
        { id: 1, option: "Celiac Disease" },
        { id: 2, option: "Crohn's disease" },
        { id: 3, option: "Non-specific ulcerative colitis" },
        { id: 4, option: "Diverticulitis" },
        { id: 5, option: "Other" },
        { id: 6, option: "No" },
      ],
      backendKey: "GastrointestinalDiseases",
    },
    {
      question: "Do you regularly  take any medication?",
      answers: [
        { id: 1, option: "Aspirin" },
        { id: 2, option: "Non steroidal anti-inflammatory drugs" },
        { id: 3, option: "Corticosteroid hormones" },
        { id: 4, option: "Encapsulants" },
        { id: 5, option: "Antacids" },
        { id: 6, option: "No" },
      ],
      backendKey: "MedicationsDG",
    },
  ];

  const [selectedOption, setSelectedOption] = useState({
    DescribesYouBestDG: "",
    DigestiveDistress: "",
    BowelMovements: "",
    Chemicals: "",
    Pets: "",
    TypeOfMeat: "",
    FoodCantEat: "",
    GastrointestinalDiseases: "",
    MedicationsDG: "",
  });


  const getSelectedOptions = async () => {
    try {
      const targetButton = document.querySelector("#digestiveAccordion");
      if (!targetButton.classList.contains("collapsed")) {
        const res = await axios.get(
          `${process.env.REACT_APP_BASE_URL}/health-profile/digestive/get/${userId}`,
          {
            headers: {
              Authorization: token,
            },
          }
        );


        if (res?.status === 200) {
          setSelectedOption(res?.data?.digestive);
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
    let myObj = multiDiscribe.find((item) => item.backendKey === backendKey)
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
        `${process.env.REACT_APP_BASE_URL}/health-profile/digestive/add/${userId}`,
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

    }
  };

  // useEffect(()=>{
  //   getSelectedOptions();
  // },[])

  return (
    <div class="accordion-item inner-accordion-body-syst">
      <h2 class="   " id="panelsStayOpen-headingfour-innertwo">
        <button
          className="accordion-button collapsed"
          id="digestiveAccordion"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#panelsStayOpen-collapsefour-innertwo"
          aria-expanded="false"
          aria-controls="panelsStayOpen-collapsefour-innertwo"
          onClick={getSelectedOptions}
          ref={accordionRefButton}
        >
          Digestive
          <CircularProgressBar value={completedPerecntages} completedValue={2.5} />
        </button>
      </h2>
      <div
        id="panelsStayOpen-collapsefour-innertwo"
        class="accordion-collapse collapse"
        aria-labelledby="panelsStayOpen-headingfour-innertwo"
        ref={accordionRefBody}
      >
        <div class="accordion-body">
          <div className="content-accordion-body-customer-health">
            {/* First Inner Accordion Question Box  */}
            {multiDiscribe.map((pairKey, index) => (
              <div key={index} className="parent-inputlabel-body-customer-health">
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
                              .includes(answer.id.toString())}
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
