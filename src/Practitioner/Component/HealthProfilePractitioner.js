import React from "react";

function HealthProfilePractitioner() {
  return (
    <div>
      <div className="HealthProfilePractitioner">
        <div className="titlehealth">
          <h1
            className="p-4 text-center text-light "
            style={{ backgroundColor: "var(--Slate)", borderRadius: "20px" }}
          >
            Health Profile
          </h1>

          <h1
            className="text-center mt-3"
            style={{ color: "var(--Slate)", fontWeight: "600" }}
          >
            Steve Parker
          </h1>
        </div>
        <div className="progressbar my-5">
          <h1>Your Health Profile is 80% Completed</h1>

          <div className="progress-data">
            <div className="progress-done"></div>
          </div>
        </div>

        <div className="custominformations">
          <div className="w-75" style={{ margin: "0 auto" }}>
            <div className="basicinfobox">
              <h4>Basic Information</h4>
            </div>

            <div className="basicinfobox">
              <div className="groupinner d-flex justify-content-between px-3">
                <div className="para-in text-center">
                  <p>Age</p>
                  <input type="text" placeholder="21" disabled />
                </div>

                <div className="para-in text-center">
                  <p>Height</p>
                  <input type="text" placeholder="178cm" disabled />
                </div>
                <div className="para-in text-center">
                  <p>Weight</p>
                  <input type="text" placeholder="75kg" disabled />
                </div>
                <div className="para-in text-center">
                  <p>Sex</p>
                  <input type="text" placeholder="Male" disabled />
                </div>
              </div>

              <div className="para-in mx-5 my-3">
                <p>Whats your main goal?</p>
                <input
                  type="text"
                  placeholder="Regulary track blood work and test results"
                  disabled
                  style={{ width: "100%" }}
                />
              </div>
            </div>

            <div className="basicinfobox mt-4">
              <h4>Lifestyle</h4>
            </div>
            <div className="basicinfobox">
              <div className="para-in mx-5 my-3">
                <p>Do you smoke?</p>
                <input
                  type="text"
                  placeholder="Used to smoke but no longer do"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>How would you rate your diet?</p>
                <input
                  type="text"
                  placeholder="Standard - A blend of healthy and unhealthy foods"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you drink alcohol?</p>
                <input
                  type="text"
                  placeholder="Occasionally"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>How many units of alcohol do you drink per week?</p>
                <input
                  type="text"
                  placeholder="2-4 standard drink"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>How often do you exercise per week?</p>
                <input
                  type="text"
                  placeholder="6+hrs"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>How many hours do you sleep on average?</p>
                <input
                  type="text"
                  placeholder="6-7hrs"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>How often do you feel under stress?</p>
                <input
                  type="text"
                  placeholder="Rarely"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  How long do you stand per day (How sedentary is you occupation
                  or how long do you stay sitting during the day)?
                </p>
                <input
                  type="text"
                  placeholder="8hrs +"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>How many steps do you take on average per day?</p>
                <input
                  type="text"
                  placeholder="Sedentary - working at a desk, not walking much"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>What is your Bone Mineral Density (BDM)</p>
                <input
                  type="text"
                  placeholder=""
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you know your body fat %</p>
                <input
                  type="text"
                  placeholder=""
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>When did you last check your blood pressure?</p>
                <input
                  type="text"
                  placeholder="Less than a month"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  What was your last blood pressure reading (if known) (mmHg)?
                </p>
                <input
                  type="text"
                  placeholder=""
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>What is your resting heart rate (RHR)?</p>
                <input
                  type="text"
                  placeholder="20-100"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
            </div>

            <div className="basicinfobox mt-4">
              <h4>Medical History</h4>
            </div>
            <div className="basicinfobox">
              <div className="para-in mx-5 my-3">
                <p>Which describes you best</p>
                <input
                  type="text"
                  placeholder="I get sick more than 10 times a year"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Have any of your family members been diagnosed with any of the
                  following conditions?
                </p>
                <input
                  type="text"
                  placeholder="Stroke"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Do you think youve had any unpleasant symptoms in the nervous
                  system?
                </p>
                <input
                  type="text"
                  placeholder=" Increased excitability "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Lets talk about the hormonal system. Do you have any of these
                  problems?
                </p>
                <input
                  type="text"
                  placeholder="Severe dryness of the skin "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Have you suffered from any other conditions in the past
                  months?
                </p>
                <input
                  type="text"
                  placeholder="Frequent headaches"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you have any allergies?</p>
                <input
                  type="text"
                  placeholder="Household chemicals"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start mb-3"
                />
                <input
                  type="text"
                  placeholder="Insect bites"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Which medications or supplements you take on a regular basis?
                </p>
                <input
                  type="text"
                  placeholder="Hormones, including oral contraceptives"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  How often do you get distracted doing activities like reading
                  a book, attending a meeting or working?
                </p>
                <input
                  type="text"
                  placeholder="Quite often"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>How many steps do you take on average per day?</p>
                <input
                  type="text"
                  placeholder="Sedentary - working at a desk, not walking much"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  In the last few months, how often have you felt very nervous
                  or anxious?
                </p>
                <input
                  type="text"
                  placeholder="Seldomly"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
            </div>

            <div className="basicinfobox mt-4">
              <h4>Body System Questionnaires</h4>
            </div>
            <div className="basicinfobox">
              <h2
                className="p-2 text-center text-light w-75 "
                style={{
                  backgroundColor: "var(--Slate)",
                  borderRadius: "20px",
                  margin: "0 auto",
                }}
              >
                Immunity
              </h2>
              <div className="para-in mx-5 my-3">
                <p>Which describes you best</p>
                <input
                  type="text"
                  placeholder="I get sick more than 10 times a year"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do any of these apply to your lifestyle?</p>
                <input
                  type="text"
                  placeholder="Low physical activity"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you have any chronic immunerelated diseases?</p>
                <input
                  type="text"
                  placeholder=" Bronchial asthma "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you maintain your gut microbiome in anyway?</p>
                <input
                  type="text"
                  placeholder="I regularly take fermented milk drinks and probiotics."
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you have vaccinations?</p>
                <input
                  type="text"
                  placeholder="I vaccinate according to the calendar"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Have any family members been diagnosed with autoimmune
                  diseases?
                </p>
                <input
                  type="text"
                  placeholder="Rheumatoid arthitis"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start mb-3"
                />
              </div>
              <h2
                className="p-2 text-center text-light w-75 "
                style={{
                  backgroundColor: "var(--Slate)",
                  borderRadius: "20px",
                  margin: "0 auto",
                }}
              >
                Digestive
              </h2>

              <div className="para-in mx-5 my-3">
                <p>Which of these best describe you? Select all that apply.</p>
                <input
                  type="text"
                  placeholder="I take enzymes and feel worse without them"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you have any outward signs of digestive distress?</p>
                <input
                  type="text"
                  placeholder="Bloody stools"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Which of these best describes your bowel movements?</p>
                <input
                  type="text"
                  placeholder="Increased gas"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>How often do you use chemicals to clean your home?</p>
                <input
                  type="text"
                  placeholder="I only use natural products"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>What kind of pets do you have?</p>
                <input
                  type="text"
                  placeholder="Dog"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start mb-3"
                />
                <input
                  type="text"
                  placeholder="Cat"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start"
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you eat raw meat, minced meat, or freshwater fish?</p>
                <input
                  type="text"
                  placeholder="Occasionally"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Are there any food that you cannot eats?</p>
                <input
                  type="text"
                  placeholder="No, I eat everything"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you have any gastrointestinal diseases?</p>
                <input
                  type="text"
                  placeholder="Chhorn's disease"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you regularity take any medication?</p>
                <input
                  type="text"
                  placeholder="Nonsteroidal anti-inflammatory drugs"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <h2
                className="p-2 text-center text-light w-75 "
                style={{
                  backgroundColor: "var(--Slate)",
                  borderRadius: "20px",
                  margin: "0 auto",
                }}
              >
                Nerves
              </h2>
              <div className="para-in mx-5 my-3">
                <p>Have you experienced trauma to the brain or spinal cord? </p>
                <input
                  type="text"
                  placeholder="  Yes, a head injury "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p> Are you currently experiencing any of these symptoms?</p>
                <input
                  type="text"
                  placeholder="Sleep disturbance or insomnia   "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Have you been diagnosed with an infectious disease of the
                  nervous system?{" "}
                </p>
                <input
                  type="text"
                  placeholder=" Menigitis  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Have you ever been diagnosed with genetic and hereditary
                  diseases of the nervous system?{" "}
                </p>
                <input
                  type="text"
                  placeholder="Spinal muscular atrophy   "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  {" "}
                  Do any close relatives have any neurodegenerative diseases?
                </p>
                <input
                  type="text"
                  placeholder=" Alzheimer's disease  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  {" "}
                  Have there been any surgical interventions on your brain or
                  spinal cord?
                </p>
                <input
                  type="text"
                  placeholder="Tumor removal   "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Have you noticed any peripheral nervous system disorders?{" "}
                </p>
                <input
                  type="text"
                  placeholder=" Sciatic nerve inflammation  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you regularly take any of the following medications? </p>
                <input
                  type="text"
                  placeholder="  Nonsteroidal anti-inflammatory drugs "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Have you ever experienced impaired circulation of the brain or
                  spinal cord?{" "}
                </p>
                <input
                  type="text"
                  placeholder=" Nonsteroidal anti-inflammatory drugs  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p> Do you bite your nails?</p>
                <input
                  type="text"
                  placeholder=" Yes "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <h2
                className="p-2 text-center text-light w-75 "
                style={{
                  backgroundColor: "var(--Slate)",
                  borderRadius: "20px",
                  margin: "0 auto",
                }}
              >
                Respiratory
              </h2>
              <div className="para-in mx-5 my-3">
                <p>Do you have any chronic illnesses or breathing problems? </p>
                <input
                  type="text"
                  placeholder=" Bronchial asthma "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you have any of these symptoms? </p>
                <input
                  type="text"
                  placeholder=" Sharp pain in the chest on deep inhalation "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  {" "}
                  Do you work in a factory with asbestos dust, flour dust, or
                  construction dust?
                </p>
                <input
                  type="text"
                  placeholder=" Yes "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you have seasonal allergies? </p>
                <input
                  type="text"
                  placeholder=" Occasionally, but not every year "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>

              <h2
                className="p-2 text-center text-light w-75 "
                style={{
                  backgroundColor: "var(--Slate)",
                  borderRadius: "20px",
                  margin: "0 auto",
                }}
              >
                Blood
              </h2>

              <div className="para-in mx-5 my-3">
                <p> Do you have any of the following symptoms?</p>
                <input
                  type="text"
                  placeholder="Dizziness "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start mb-3"
                />
                <input
                  type="text"
                  placeholder=" In creased fatigue"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p> Do you have an enlarged liver or spleen?</p>
                <input
                  type="text"
                  placeholder="Enlarged spleen "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you take any medication on a regular basis? </p>
                <input
                  type="text"
                  placeholder="Nonsteroidal anti-inflammatory drugs "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Which of these best describes your natural skin colour? </p>
                <input
                  type="text"
                  placeholder="My skin color is normal "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>What do your nails look like? </p>
                <input
                  type="text"
                  placeholder=" Yellow-ish colour "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p> What colour is your stool?</p>
                <input
                  type="text"
                  placeholder=" Orange-coloured"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you have or have you ever had a blood disorder? </p>
                <input
                  type="text"
                  placeholder="Thrombocytopenia "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p> Have you had a blood transfusion or blood components?</p>
                <input
                  type="text"
                  placeholder="Yes, with transfused red blood cells "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Do you regularly experience pain in any part of your body?{" "}
                </p>
                <input
                  type="text"
                  placeholder="Pain in the central upper part of the chest "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p> Have you had any of the following exotic diseases?</p>
                <input
                  type="text"
                  placeholder="Yellow fever "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <h2
                className="p-2 text-center text-light w-75 "
                style={{
                  backgroundColor: "var(--Slate)",
                  borderRadius: "20px",
                  margin: "0 auto",
                }}
              >
                Hormones
              </h2>
              <div className="para-in mx-5 my-3">
                <p>Select all options that best describe you: </p>
                <input
                  type="text"
                  placeholder="Overweight  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Have you noticed any unusual peculiarities or sensations?{" "}
                </p>
                <input
                  type="text"
                  placeholder=" Tingling and burning in the fingers and toes "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>What is your blood pressure </p>
                <input
                  type="text"
                  placeholder=" Within normal ranges "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p> Are you experiencing any hair problems?</p>
                <input
                  type="text"
                  placeholder="Widespread hair loss at the back of the head  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you have any plaque on your tongue? </p>
                <input
                  type="text"
                  placeholder="White plaque  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  {" "}
                  Do you take any metabolic medications on a regular basis?
                </p>
                <input
                  type="text"
                  placeholder=" Blood glucose tablets "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Are any of the following traceable among your close relatives?{" "}
                </p>
                <input
                  type="text"
                  placeholder=" Multiple close relatives are hypertensive "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Have you been diagnosed with a hormonal disorder? </p>
                <input
                  type="text"
                  placeholder="Somatotropin insufficiency  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start mb-3"
                />
                <input
                  type="text"
                  placeholder=" Type 1 diabetes "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p> Have you had any specific surgical interventions?</p>
                <input
                  type="text"
                  placeholder=" Thyroid nodules removal "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p> Are you taking any of these vitamins and minerals?</p>
                <input
                  type="text"
                  placeholder=" Vitamin D in prophylatic doses "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <h2
                className="p-2 text-center text-light w-75 "
                style={{
                  backgroundColor: "var(--Slate)",
                  borderRadius: "20px",
                  margin: "0 auto",
                }}
              >
                Liver
              </h2>
              <div className="para-in mx-5 my-3">
                <p>
                  Have you ever been diagnosed with viral hepatitis (jaundice?){" "}
                </p>
                <input
                  type="text"
                  placeholder=" I had jaundice as a child "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Have you noticed any changes in your bodily waste?</p>
                <input
                  type="text"
                  placeholder=" Dark urine and light stool "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you take any medications on a regular basis?</p>
                <input
                  type="text"
                  placeholder=" Drugs for tuberculosis "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you have any genetic conditions?</p>
                <input
                  type="text"
                  placeholder="Hemochromatosis  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you have any genetic conditions?</p>
                <input
                  type="text"
                  placeholder="Hemochromatosis  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>How frequently do you eat fatty foods?</p>
                <input
                  type="text"
                  placeholder="Regulary  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Does your job involve toxic substances? (Pesticides,
                  insecticides, arsenic, aldehydes, phenols, etc.)
                </p>
                <input
                  type="text"
                  placeholder=" No "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Select all symptoms youre currently experiencing:</p>
                <input
                  type="text"
                  placeholder="Burping rotten"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start mb-3"
                />
                <input
                  type="text"
                  placeholder=" A bitter taste in the mouth "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Is there pain in your abdomen? If yes, describe it:</p>
                <input
                  type="text"
                  placeholder=" Occasionally, unrelated to anything "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>

              <h2
                className="p-2 text-center text-light w-75 "
                style={{
                  backgroundColor: "var(--Slate)",
                  borderRadius: "20px",
                  margin: "0 auto",
                }}
              >
                Cardiovascular
              </h2>
              <div className="para-in mx-5 my-3">
                <p>
                  Do any of your close relatives have heart and vascular
                  problems?
                </p>
                <input
                  type="text"
                  placeholder=" Yes "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  What heart and vascular problems do your close relatives
                  have?High blood pressure
                </p>
                <input
                  type="text"
                  placeholder=" Myocardial infraction (heart attack) "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Are you experiencing any of these symptoms?</p>
                <input
                  type="text"
                  placeholder="Pale face or earlobes, blue lips  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>What best describes your average blood pressure?</p>
                <input
                  type="text"
                  placeholder=" Within the normal range "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you take any medication on a regular basis?</p>
                <input
                  type="text"
                  placeholder=" Nonsteriodal anti-inflammatories "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start mb-3 "
                />
                <input
                  type="text"
                  placeholder="Hypotensive  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>What is your cholesterol level?</p>
                <input
                  type="text"
                  placeholder=" Within the normal range "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Have you had any heart surgeries?</p>
                <input
                  type="text"
                  placeholder=" Coronary artery bypass surgery "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you have any chronic diseases?</p>
                <input
                  type="text"
                  placeholder="Arterial hypertension  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Which of these best describes your diet over the past 3
                  months?
                </p>
                <input
                  type="text"
                  placeholder="  Standard"
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you practice intermittent fasting?</p>
                <input
                  type="text"
                  placeholder="Sometimes I fast for 72 hours  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  How often do you workouts? (Working out raises your heartbeat
                  to at least 120-150bpm)
                </p>
                <input
                  type="text"
                  placeholder="1-2 hrs per week  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <h2
                className="p-2 text-center text-light w-75 "
                style={{
                  backgroundColor: "var(--Slate)",
                  borderRadius: "20px",
                  margin: "0 auto",
                }}
              >
                Urogenital
              </h2>
              <div className="para-in mx-5 my-3">
                <p>Have you noticed any changes in urination?</p>
                <input
                  type="text"
                  placeholder="Blood when urinating  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Which best describes your urine?</p>
                <input
                  type="text"
                  placeholder=" A sharp, bad odor "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you commonly experience any of these symptoms?</p>
                <input
                  type="text"
                  placeholder=" Swelling of the eyelids, face arms, and legs "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Do you commonly experience pain? Choose the option that best
                  describes it:
                </p>
                <input
                  type="text"
                  placeholder=" Aching, heavy pain on both sides of the lower back "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Have you ever been diagnosed with kidney disease?</p>
                <input
                  type="text"
                  placeholder="I don't know  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you take any medication on regular basis?</p>
                <input
                  type="text"
                  placeholder=" Nonsteriodal anti-inflammatory drugs "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Do you have any hereditary kidney diseases?</p>
                <input
                  type="text"
                  placeholder=" Renal dysgenesis "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>How much fluid do you drink per day?</p>
                <input
                  type="text"
                  placeholder="900-1300mL  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>Have you had any of these injuries?</p>
                <input
                  type="text"
                  placeholder="Burns over a large part of the body  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
              <div className="para-in mx-5 my-3">
                <p>
                  Have you been diagnosed with any sexually transmitted
                  diseases?
                </p>
                <input
                  type="text"
                  placeholder="Yes, untreated  "
                  disabled
                  style={{ width: "100%" }}
                  className="text-start "
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HealthProfilePractitioner;
