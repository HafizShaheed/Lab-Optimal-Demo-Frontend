import React, { useState, useEffect, useRef } from "react";
import { getCookie } from "../../assets/helpers/Helpers";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import axios from "axios";
import CircularProgressBar from "./CircularProgressBar/CircularProgressBar";
import { useDispatch, useSelector } from "react-redux";
import { customerProfileUpdated } from "../../assets/Store/reducers/CurrentUser";

function selectedOption({ completedPerecntages }) {
  // console.log('completedPerecntages', completedPerecntages)
  const CustomerGender = useSelector(state => state?.currentUser.currentUser.gender)
  // console.log('CustomerGender', CustomerGender)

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

  const [allMainGoals, setAllMainGoals] = useState([]);

  const [selectedOption, setSelectedOption] = useState({
    age: "",
    height: "",
    weight: "",
    sex: "",
    mainGoals: [],
  });

  const handleOptionChange = (key, value) => {
    // Ensure that selectedOption[key] is an array
    const selectedArray = selectedOption[key] || [];

    // Check if the value is already selected
    const isSelected = selectedArray.some((item) => item.id === value.id);

    // If selected, remove it; otherwise, add it
    setSelectedOption((prevSelectedOption) => {
      let updatedMainGoals;

      if (isSelected) {
        updatedMainGoals = selectedArray.filter((item) => item.id !== value.id);
      } else {
        updatedMainGoals = [...selectedArray, value];
      }

      return {
        ...prevSelectedOption,
        [key]: updatedMainGoals,
      };
    });
  };

  const handleAge = (value) => {
    const regex = new RegExp("^[0-9]+$");

    if (value === "") {
      setSelectedOption({ ...selectedOption, age: "" });
    } else if (value.length > 3) {
      return;
    } else if (regex.test(value)) {
      setSelectedOption({ ...selectedOption, age: value });
    }
  };

  const handleHeight = (value) => {
    const regex = /^[0-9]+(\.[0-9]+)?$/;

    if (value === "") {
      setSelectedOption({ ...selectedOption, height: "" });
    } else if (value.length > 4) {
      return;
    } else if (regex.test(value)) {
      setSelectedOption({ ...selectedOption, height: value });
    }
  };

  const handleWeight = (value) => {
    const regex = /^[0-9]+(\.[0-9]+)?$/;

    if (value === "") {
      setSelectedOption({ ...selectedOption, weight: "" });
    } else if (value.length > 4) {
      return;
    } else if (regex.test(value)) {
      setSelectedOption({ ...selectedOption, weight: value });
    }
  };

  const handleGender = (event) => {
    console.log("in handleGender")
    setSelectedOption({
      ...selectedOption,
      sex: event,
    });
  };

  const getSelectedOption = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/health-profile/basic-info/get/${userId}`,
        {
          headers: {
            Authorization: token,
          },
        }
      );

      if (res?.status === 200) {
        let basicInfoData = res?.data?.data[0] ? res?.data?.data[0] : [];
        setSelectedOption(basicInfoData);
      } else {
        res?.status === 404;
      }
    } catch (error) { }
  };

  const getMainGoal = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/health-profile/main-goals/get`,
        {
          headers: {
            Authorization: token,
          },
        }
      );

      if (res?.status === 200) {
        setAllMainGoals(res?.data?.data);
      } else {
        res?.status === 404;
      }
    } catch (error) { }
  };

  const handleSaveClick = async () => {
    try {
      const res = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/health-profile/basic-info/add/${userId}`,
        {
          age: selectedOption.age ? parseInt(selectedOption.age) : null,
          height: selectedOption.height
            ? parseFloat(selectedOption.height)
            : null,
          weight: selectedOption.weight
            ? parseFloat(selectedOption.weight)
            : null,
          sex: CustomerGender,
          mainGoals: selectedOption?.mainGoals
            ? selectedOption?.mainGoals
            : null,
        },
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
    } catch (error) { }
  };

  function onlickFunctionbasicInformationTab() {
    getMainGoal();
    getSelectedOption();
  }
  useEffect(() => {
    getMainGoal();
    getSelectedOption();
  }, []);

  useEffect(() => { }, [selectedOption]);

  return (
    <>
      <div class="accordion-item">
        <h2 class="accordion-header" id="panelsStayOpen-headingOne">
          <button
            class="accordion-button"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#panelsStayOpen-collapseOne"
            aria-expanded="false"
            aria-controls="panelsStayOpen-collapseOne"
            onClick={onlickFunctionbasicInformationTab}
            ref={accordionRefButton}
          >
            Basic Information
            <CircularProgressBar value={completedPerecntages} completedValue={15} />
          </button>

          <div></div>
        </h2>
        <div
          id="panelsStayOpen-collapseOne"
          class="accordion-collapse collapse show"
          aria-labelledby="panelsStayOpen-headingOne"
          ref={accordionRefBody}
        >
          <div class="accordion-body">
            <div className="content-accordion-body-customer-health">
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  Age
                </label>
                <input
                  className="w-100 field-customer-health"
                  type="text"
                  value={selectedOption?.age}
                  onChange={(e) => handleAge(e.target.value)}
                />
              </div>
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  Height
                </label>
                <input
                  className="w-100 field-customer-health"
                  type="number"
                  placeholder="cm"
                  value={selectedOption?.height}
                  onChange={(e) => handleHeight(e.target.value)}
                />
              </div>
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  Weight
                </label>
                <input
                  className="w-100 field-customer-health"
                  type="number"
                  placeholder="kg"
                  value={selectedOption?.weight}
                  onChange={(e) => handleWeight(e.target.value)}
                />
              </div>
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  Sex
                </label>
                <div className="d-flex align-items-center">
                  {["male", "female"].map((gender, index) => (
                    <div className="" key={index}>
                      <input
                        type="radio"
                        className="btn-check"
                        name="gender"
                        id={gender}
                        value={gender}
                        onChange={(e) => handleGender(e.target.value)}
                        checked={CustomerGender?.toLowerCase() === gender?.toLowerCase()}
                        disabled={true}
                      />
                      <label
                        className="health-profile-radio health-profile-radio-min-width text-center ms-3"
                        htmlFor={gender}
                      >
                        <span className="text-capitalize">{gender}</span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* First Inner Accordion Question Box  */}

              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  What's your main goal?
                </label>
                <div className="">
                  {allMainGoals &&
                    allMainGoals?.map((answer, indAnswer) => (
                      <div key={answer.id}>
                        <input
                          type="checkbox"
                          className="btn-check"
                          id={answer.id + answer.title}
                          value={answer.id}
                          onChange={() =>
                            handleOptionChange("mainGoals", answer)
                          }
                          checked={
                            selectedOption &&
                            selectedOption?.mainGoals &&
                            selectedOption?.mainGoals?.some(
                              (item) => item.id === answer.id
                            )
                          }
                        />
                        <label
                          className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                          htmlFor={answer.id + answer.title}
                        >
                          {answer.title}
                        </label>
                      </div>
                    ))}
                </div>
              </div>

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
    </>
  );
}

export default selectedOption;
