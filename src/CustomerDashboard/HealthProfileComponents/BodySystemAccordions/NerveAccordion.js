import React, { useEffect, useState, useRef } from "react";
import { getCookie } from "../../../assets/helpers/Helpers";
import axios from "axios";
import ErrorPopup from "../../../Components/Popups/ErrorPopup";
import CircularProgressBar from "../CircularProgressBar/CircularProgressBar";
import { useDispatch } from "react-redux";
import { customerProfileUpdated } from "../../../assets/Store/reducers/CurrentUser";

export default function NerveAccordion({ completedPerecntages }) {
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
      question: "Have you experienced trauma to the brain or spinal cord?",
      answers: [
        { id: 1, option: "Yes, a head injury" },
        { id: 2, option: "Yes, a spinal cord injury" },
        { id: 3, option: "No" },
      ],
      backendKey: "trauma",
      isMultiSelect: false,
    },
    {
      question: "Are you currently experiencing any of these symptoms?",
      answers: [
        { id: 1, option: "Sleep disturbance or insomnia" },
        { id: 2, option: "Headaches or migraines" },
        { id: 3, option: "Frequent changes in blood pressure" },
        { id: 4, option: "Impaired sense of smell" },
        { id: 5, option: "Impaired sense of taste" },
        { id: 6, option: "Vision problems" },
        { id: 7, option: "Memory problems" },
        { id: 8, option: "Nervous tics" },
        { id: 9, option: "Obsessive thoughts or phobias" },
        { id: 10, option: "Impaired gait or coordination" },
        { id: 11, option: "Weakness in the limbs" },
        { id: 12, option: "Reduced capacity for work. sleepiness" },
        { id: 13, option: "Frequent cold sores on the lips" },
        { id: 14, option: "None of the above" },
      ],
      backendKey: "Symptoms",
      isMultiSelect: true,
    },
    {
      question:
        "Have you been diagnosed with an infectious disease of the nervous system?",
      answers: [
        { id: 1, option: "Menigitis" },
        { id: 2, option: "Polio" },
        { id: 3, option: "Shingles herpes" },
        { id: 4, option: "Other" },
        { id: 5, option: "No" },
      ],
      backendKey: "InfectiousDisease",
      isMultiSelect: false,
    },
    {
      question:
        "Have you ever been diagnosed with genetic and hereditary diseases of the nervous system?",
      answers: [
        { id: 1, option: "Spinal muscular atrophy" },
        { id: 2, option: "Hereditary spastic paraplegia" },
        { id: 3, option: "Mucopolysaccharidosis" },
        { id: 4, option: "Hereditary neuropathy" },
        { id: 5, option: "Other" },
        { id: 6, option: "None of the above" },
      ],
      backendKey: "GeneticDiseases",
      isMultiSelect: true,
    },
    {
      question:
        "Do any close relatives of yours have any neurodegenerative diseases?",
      answers: [
        { id: 1, option: "I don't know" },
        { id: 2, option: "Parkinson's disease" },
        { id: 3, option: "Alzheimer's disease" },
        { id: 4, option: "Multiple sclerosis" },
        { id: 5, option: "Epilepsy" },
        { id: 6, option: "Tumor" },
        { id: 7, option: "Other" },
        { id: 8, option: "No" },
      ],
      backendKey: "NeurodegenerativeDisease",
      isMultiSelect: false,
    },
    {
      question:
        "Have there been any surgical interventions on your brain or spinal cord?",
      answers: [
        { id: 1, option: "Cyst removal" },
        { id: 2, option: "Tumor removal" },
        { id: 3, option: "Vertebral surgery" },
        { id: 4, option: "Other" },
        { id: 5, option: "No" },
      ],
      backendKey: "SurgicalInterventions",
      isMultiSelect: false,
    },
    {
      question: "Have you noticed any peripheral nervous system disorders?",
      answers: [
        { id: 1, option: "Neuralgia" },
        { id: 2, option: "Lower back pain" },
        { id: 3, option: "Pain in the sacrum" },
        { id: 4, option: "Sciatic nerve inflammation" },
        { id: 5, option: "Parasthesias" },
        { id: 6, option: "Impaired feeling of the extremities" },
        { id: 7, option: "Other" },
        { id: 8, option: "No" },
      ],
      backendKey: "PeripheralDisorders",
      isMultiSelect: false,
    },
    {
      question: "Do you regularly take any of the following medications?",
      answers: [
        { id: 1, option: "Melatonin" },
        { id: 2, option: "Migraine medication" },
        { id: 3, option: "Nonsteroidal anti-inflammatory drugs" },
        { id: 4, option: "Hypertensive" },
        { id: 5, option: "Neuroleptics" },
        { id: 6, option: "Sleeping pills" },
        { id: 7, option: "Psychotropics" },
        { id: 8, option: "Anti-herpetic drugs" },
        { id: 9, option: "None of the above" },
      ],
      backendKey: "MedicationsNV",
      isMultiSelect: true,
    },
    {
      question:
        "Have you ever experienced impaired circulation of the brain or spinal cord?",
      answers: [
        {
          id: 1,
          option:
            "Yes, due to a cerebral hemorrhage (stroke, aneurysm rupture, etc)",
        },
        { id: 2, option: "Yes, due dyscirculatory encephalopathy" },
        { id: 3, option: "Other" },
        { id: 4, option: "No" },
      ],
      backendKey: "ImpairedCirculations",
      isMultiSelect: false,
    },
    {
      question: "Do you bite your nails?",
      answers: [
        { id: 1, option: "Yes" },
        { id: 2, option: "No" },
      ],
      backendKey: "BiteNails",
      isMultiSelect: false,
    },
  ];

  const [selectedOption, setSelectedOption] = useState({
    trauma: "",
    Symptoms: "",
    InfectiousDisease: "",
    GeneticDiseases: "",
    NeurodegenerativeDisease: "",
    SurgicalInterventions: "",
    PeripheralDisorders: "",
    MedicationsNV: "",
    ImpairedCirculations: "",
    BiteNails: "",
  });

  const getSelectedOptions = async () => {
    try {
      const targetButton = document.querySelector("#nerveAccordion");
      if (!targetButton.classList.contains("collapsed")) {
        const res = await axios.get(
          `${process.env.REACT_APP_BASE_URL}/health-profile/nerves/get/${userId}`,
          {
            headers: {
              Authorization: token,
            },
          }
        );


        if (res?.status === 200) {
          setSelectedOption(res?.data?.nerves);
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
        `${process.env.REACT_APP_BASE_URL}/health-profile/nerves/add/${userId}`,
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
      <h2 class="accordion-header" id="panelsStayOpen-headingfour-innerthree">
        <button
          className="accordion-button collapsed"
          id="nerveAccordion"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#panelsStayOpen-collapsefour-innerthree"
          aria-expanded="false"
          aria-controls="panelsStayOpen-collapsefour-innerthree"
          onClick={getSelectedOptions}
          ref={accordionRefButton}
        >
          Nerves
          <CircularProgressBar value={completedPerecntages} completedValue={2} />
        </button>
      </h2>
      <div
        id="panelsStayOpen-collapsefour-innerthree"
        class="accordion-collapse collapse"
        aria-labelledby="panelsStayOpen-headingfour-innerthree"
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
