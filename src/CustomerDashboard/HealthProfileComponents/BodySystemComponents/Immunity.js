import React, { useState } from "react";

function Immunity() {
  return (
    <>
      <div class="accordion-item inner-accordion-body-syst">
        <h2 class="accordion-header" id="panelsStayOpen-headingfour-innerone">
          <button
            class="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#panelsStayOpen-collapsefour-innerone"
            aria-expanded="false"
            aria-controls="panelsStayOpen-collapsefour-innerone"
          >
            Immunity
            <span>
              <img
                src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/Group+11899.png"
                alt=""
              />
              15%
            </span>
          </button>
        </h2>
        <div
          id="panelsStayOpen-collapsefour-innerone"
          class="accordion-collapse collapse"
          aria-labelledby="panelsStayOpen-headingfour-innerone"
        >
          <div class="accordion-body">
            <div className="content-accordion-body-customer-health">
              {/* First Inner Accordion Question Box  */}
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  Which describes you best
                </label>
                <div className="">
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccone"
                      id="inneracconeid"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="inneracconeid"
                    >
                      I get sick more than 10 times a year
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccone"
                      id="inneracctwoid"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="inneracctwoid"
                    >
                      Cold related illiness always last for a long time
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccone"
                      id="inneraccthreeid"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="inneraccthreeid"
                    >
                      I always have to take antibiotics after a viral illness
                      because of possible complications
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccone"
                      id="inneraccfourid"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="inneraccfourid"
                    >
                      My throat, ears, and nose are constantly weak
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccone"
                      id="inneraccfiveid"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="inneraccfiveid"
                    >
                      Inflammatory diseases don't last long, but they're often
                      bad with very high temperatures
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccone"
                      id="inneraccsixid"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="inneraccsixid"
                    >
                      I never catch colds
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccone"
                      id="inneraccsevenid"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="inneraccsevenid"
                    >
                      None of the above
                    </label>
                  </div>
                </div>
              </div>
              {/* First Inner Accordion Question Box  */}

              {/* Second Inner Accordion Question Box  */}
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  Do any of these apply to your lifestyle?
                </label>
                <div className="">
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneracctwo"
                      id="Unbalanced"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Unbalanced"
                    >
                      Unbalanced diet
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneracctwo"
                      id="Low"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Low"
                    >
                      Low physical activity
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneracctwo"
                      id="Stress"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Stress"
                    >
                      Stress
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneracctwo"
                      id="Lackofsleep"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Lackofsleep"
                    >
                      Lack of sleep
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneracctwo"
                      id="None"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="None"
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
                  Do you have any chronic immunerelated diseases?
                </label>
                <div className="">
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccthree"
                      id="Cystic"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Cystic"
                    >
                      Cystic fibrosis
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccthree"
                      id="Bronchial"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Bronchial"
                    >
                      Bronchial asthma
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccthree"
                      id="Immunodeficiency"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Immunodeficiency"
                    >
                      Immunodeficiency
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccthree"
                      id="Other"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Other"
                    >
                      Other
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccthree"
                      id="Nonetwo"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Nonetwo"
                    >
                      None
                    </label>
                  </div>
                </div>
              </div>
              {/* Third Inner Accordion Question Box  */}

              {/* Four Inner Accordion Question Box  */}
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  Do you maintain your gut microbiome in anyway?
                </label>
                <div className="">
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccfour"
                      id="lactobacillus"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="lactobacillus"
                    >
                      I take a course of lactobacillus after antibiotic
                      treatment.
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccfour"
                      id="fermented"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="fermented"
                    >
                      I regularly take fermented milk drinks and probiotics.
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccfour"
                      id="adequate"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="adequate"
                    >
                      I eat 14 ounces of vegetables and fruit every day, get the
                      right fats, and have adequate protein
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccfour"
                      id="know"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="know"
                    >
                      I don't know what that is
                    </label>
                  </div>
                </div>
              </div>
              {/* Four Inner Accordion Question Box  */}

              {/* Five Inner Accordion Question Box  */}
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  What colour is your urine?
                </label>
                <div className="">
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccfive"
                      id="transparent"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="transparent"
                    >
                      Light yellow or almost transparent
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccfive"
                      id="Bluecolour"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Bluecolour"
                    >
                      Blue colour
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccfive"
                      id="Pink Colour"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Pink Colour"
                    >
                      Pink Colour
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccfive"
                      id="Brown Colour"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Brown Colour"
                    >
                      Brown Colour
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccfive"
                      id="Orange Colour"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Orange Colour"
                    >
                      Orange Colour
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccfive"
                      id="Dark Colour"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Dark Colour"
                    >
                      Dark Colour
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccfive"
                      id="Red Colour"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Red Colour"
                    >
                      Red Colour
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccfive"
                      id="Prefer not to answer"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Prefer not to answer"
                    >
                      Prefer not to answer
                    </label>
                  </div>
                </div>
              </div>
              {/* Five Inner Accordion Question Box  */}

              {/* Six Inner Accordion Question Box  */}
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  Do you take any immune-boosting medications?
                </label>
                <div className="">
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccsix"
                      id="Vitamin D"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Vitamin D"
                    >
                      Vitamin D
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccsix"
                      id="Vitamin C"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Vitamin C"
                    >
                      Vitamin C
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccsix"
                      id="Zinc"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Zinc"
                    >
                      Zinc
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccsix"
                      id="Selenium"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Selenium"
                    >
                      Selenium
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccsix"
                      id="Iron"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Iron"
                    >
                      Iron
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccsix"
                      id="Multivitamins for a stronger immune system"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Multivitamins for a stronger immune system"
                    >
                      Multivitamins for a stronger immune system
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccsix"
                      id="Noone"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Noone"
                    >
                      No
                    </label>
                  </div>
                </div>
              </div>
              {/* Six Inner Accordion Question Box  */}

              {/* Seven Inner Accordion Question Box  */}
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  Have you had any infectious diseases?
                </label>
                <div className="">
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccseven"
                      id="Chicken pox Rubella"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Chicken pox Rubella"
                    >
                      Chicken pox Rubella
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccseven"
                      id="Hepatitis"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Hepatitis"
                    >
                      Hepatitis
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccseven"
                      id="Mups"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Mups"
                    >
                      Mups
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccseven"
                      id="Measles"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Measles"
                    >
                      Measles
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccseven"
                      id="Whooping cough"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Whooping cough"
                    >
                      Whooping cough
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccseven"
                      id="Tuberculosis"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Tuberculosis"
                    >
                      Tuberculosis
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccseven"
                      id="Notwo"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Notwo"
                    >
                      No
                    </label>
                  </div>
                </div>
              </div>
              {/* Seven Inner Accordion Question Box  */}

              {/* eight Inner Accordion Question Box  */}
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  Do you have vaccinations?
                </label>
                <div className="">
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneracceight"
                      id="I vaccinate according to the calendar"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="I vaccinate according to the calendar"
                    >
                      I vaccinate according to the calendar
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneracceight"
                      id="I vaccinate due to epidemiological conditions"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="I vaccinate due to epidemiological conditions"
                    >
                      I vaccinate due to epidemiological conditions
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneracceight"
                      id="I vaccinate if I travel to specific countries"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="I vaccinate if I travel to specific countries"
                    >
                      I vaccinate if I travel to specific countries
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneracceight"
                      id="Other22"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Other22"
                    >
                      Other
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneracceight"
                      id="I don't vaccinate"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="I don't vaccinate"
                    >
                      I don't vaccinate
                    </label>
                  </div>
                </div>
              </div>
              {/* eight Inner Accordion Question Box  */}

              {/* nine Inner Accordion Question Box  */}
              <div className="parent-inputlabel-body-customer-health">
                <label className="w-100 label-customer-health" htmlFor="">
                  Have any family members been diagnosed with autoimmune
                  diseases?
                </label>
                <div className="">
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccnine"
                      id="I don't know"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="I don't know"
                    >
                      I don't know
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccnine"
                      id="Rheumatoid arthitis"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Rheumatoid arthitis"
                    >
                      Rheumatoid arthitis
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccnine"
                      id="Systemic lupus erythematosus"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Systemic lupus erythematosus"
                    >
                      Systemic lupus erythematosus
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccnine"
                      id="Type 1 diabetes"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Type 1 diabetes"
                    >
                      Type 1 diabetes
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccnine"
                      id="Othereight"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="Othereight"
                    >
                      Other
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      className="btn-check"
                      name="inneraccnine"
                      id="No, I have not been diagnosed"
                    />
                    <label
                      className="health-profile-radio health-profile-radio-min-width text-center w-100 mb-3"
                      htmlFor="No, I have not been diagnosed"
                    >
                      No, I have not been diagnosed
                    </label>
                  </div>
                </div>
              </div>
              {/* nine Inner Accordion Question Box  */}
              <div className="d-flex justify-content-between align-items-center">
                <button className="cancel-save-btn">Cancel</button>
                <button className="cancel-save-btn">Save</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Immunity;
