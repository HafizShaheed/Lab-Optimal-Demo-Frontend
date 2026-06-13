import React, { useState } from "react";

export default function CardiovascularAccordion() {
  return (
    <div class="accordion-item inner-accordion-body-syst">
      <h2 class="accordion-header" id="panelsStayOpen-headingfour-innereight">
        <button
          class="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#panelsStayOpen-collapsefour-innereight"
          aria-expanded="false"
          aria-controls="panelsStayOpen-collapsefour-innereight"
        >
          Cardiovascular
          <span>
            <img
              src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/inneraccoricon.png"
              alt=""
            />
            15%
          </span>
        </button>
      </h2>
      <div
        id="panelsStayOpen-collapsefour-innereight"
        class="accordion-collapse collapse"
        aria-labelledby="panelsStayOpen-headingfour-innereight"
      >
        <div class="accordion-body">
          <div className="content-accordion-body-customer-health">
            {/* First Inner Accordion Question Box  */}
            <div className="parent-inputlabel-body-customer-health">
              <label className="w-100 label-customer-health" htmlFor="">
                Do any of your close relatives have heart and vascular problems?
              </label>
              <div className="">
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdone"
                    id="Yescrd"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="Yescrd"
                  >
                    Yes
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdone"
                    id="no-say"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="no-say"
                  >
                    No
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdone"
                    id="knowB1"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="knowB1"
                  >
                    I don't know
                  </label>
                </div>
              </div>
            </div>
            {/* First Inner Accordion Question Box  */}

            {/* Second Inner Accordion Question Box  */}
            <div className="parent-inputlabel-body-customer-health">
              <label className="w-100 label-customer-health" htmlFor="">
                What heart and vascular problems do your close relatives
                have?High blood pressure
              </label>
              <div className="">
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdtwo"
                    id="Highbloodpressure97"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="Highbloodpressure97"
                  >
                    High blood pressure
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdtwo"
                    id="Myocardial"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="Myocardial"
                  >
                    Myocardial infraction (heart attack)
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdtwo"
                    id="Stroke3e"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="Stroke3e"
                  >
                    Type 2 diabetes
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdtwo"
                    id="above64"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="above64"
                  >
                    None of the above
                  </label>
                </div>
              </div>
            </div>
            {/* Second Inner Accordion Question Box  */}

            {/* Third Inner Accordion Question Box  */}
            <div className="parent-inputlabel-body-customer-health">
              <label className="w-100 label-customer-health" htmlFor="">
                Are you experiencing any of these symptoms?
              </label>
              <div className="">
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="livthree"
                    id="fatigue212"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="fatigue212"
                  >
                    Increased fatigue
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="livthree"
                    id="Shaking-hands"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="Shaking-hands"
                  >
                    Shaking hands
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="livthree"
                    id="earlobes990"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="earlobes990"
                  >
                    Pale face or earlobes, blue lips
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="livthree"
                    id="Spinal12"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="Spinal12"
                  >
                    Spinal pain
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="livthree"
                    id="extremities990"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="extremities990"
                  >
                    Swelling in the lower extremities
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="livthree"
                    id="pulse77"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="pulse77"
                  >
                    Changes in pulse frequency or rythm
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="livthree"
                    id="feelingsthirst"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="feelingsthirst"
                  >
                    Irregular heart rhythm, feelings of sudden heart movements
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="livthree"
                    id="Fainting21"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="Fainting21"
                  >
                    Fainting for no reason
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="livthree"
                    id="aboveItchy"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="aboveItchy"
                  >
                    None of the above
                  </label>
                </div>
              </div>
            </div>
            {/* Third Inner Accordion Question Box  */}

            {/* Four Inner Accordion Question Box  */}
            <div className="parent-inputlabel-body-customer-health">
              <label className="w-100 label-customer-health" htmlFor="">
                What best describes your average blood pressure?
              </label>
              <div className="">
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdfour"
                    id="normalrange64"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="normalrange64"
                  >
                    Within the normal range
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdfour"
                    id="low64"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="low64"
                  >
                    Always low
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdfour"
                    id="high2"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="high2"
                  >
                    Sometime high
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdfour"
                    id="high645"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="high645"
                  >
                    Always high
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdfour"
                    id="dul4"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="dul4"
                  >
                    Sometimes extremely high (hypertensive crisis)
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdfour"
                    id="know778"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="know778"
                  >
                    I don't know
                  </label>
                </div>
              </div>
            </div>
            {/* Four Inner Accordion Question Box  */}

            {/* Five Inner Accordion Question Box  */}
            <div className="parent-inputlabel-body-customer-health">
              <label className="w-100 label-customer-health" htmlFor="">
                What is your cholesterol level?
              </label>
              <div className="">
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdfive"
                    id="knowrange64"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="knowrange64"
                  >
                    I don't know
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdfive"
                    id="normalrange646"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="normalrange646"
                  >
                    Within the normal range
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdfive"
                    id="Slightly646"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="Slightly646"
                  >
                    Slightly above normal
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="btn-check"
                    name="crdfive"
                    id="normal11646"
                  />
                  <label
                    className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                    htmlFor="normal11646"
                  >
                    Twice the normal level
                  </label>
                </div>
              </div>
            </div>
            {/* Five Inner Accordion Question Box  */}

            <div className="d-flex justify-content-between align-items-center">
              <button className="cancel-save-btn">Cancel</button>
              <button className="cancel-save-btn">Save</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
