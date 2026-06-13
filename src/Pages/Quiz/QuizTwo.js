import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import { useTheme } from "@mui/material/styles";
import MobileStepper from "@mui/material/MobileStepper";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Modal from "react-bootstrap/Modal";


const Quiz = () => {
    const [dynamicNumberCount, setDynamicNumberCount] = useState(0);

    // const countTo100In9Seconds = () => {
    //     const duration = 9000; // 9 seconds in milliseconds
    //     const steps = 25; // Total steps for counting from 0 to 100
    //     const increment = 4; // Increment by 1 for each step

    //     const interval = duration / steps; // Interval between each step

    //     let currentCount = 0;

    //     const timer = setInterval(() => {
    //         if (currentCount >= 100) {
    //             clearInterval(timer);
    //         } else {
    //             currentCount += increment;
    //             setDynamicNumberCount(currentCount);
    //         }
    //     }, interval);
    // };

    // countTo100In9Seconds();
    const location = useLocation()
    const navigate = useNavigate()
    // console.log("location>>>", location)

    const [showDynamicModal, setShowDynamicModal] = useState(false);

    // modal bootstrap
    const [activeStep, setActiveStep] = useState(location.state?.quizStep ? location.state?.quizStep : 0);
    // console.log("activeStep>>>", activeStep)
    const [showModal, setShowModal] = useState(false);
    const [showModal1, setShowModal1] = useState(false);
    const [showModal2, setShowModal2] = useState(false);
    const [showModal3, setShowModal3] = useState(false);
    const [savedData, setSavedData] = useState({});
    const [showNoGoalQuiz, setShowNoGoalQuiz] = useState(false);
    // console.log("length>>>", Object.keys(savedData).length)
    console.log("savedData>>>", savedData)
    // console.log("showNoGoalQuiz>>>", showNoGoalQuiz)
    const [selectedOption, setSelectedOption] = useState('');
    const [selectedConditionalStep, setSelectedConditionalStep] = useState({});

    let alltest = [
        {
            frontendName: "Fitness",
            backendName: "Fitness Test",

        },
        {
            frontendName: "Hormones",
            backendName: "Male Hormones",

        },
        {
            frontendName: "Fertility",
            backendName: "Fertility",

        },
        {
            frontendName: "Nutrition",
            backendName: "Nutrition",

        },

        {
            frontendName: "Thyroid",
            backendName: "Thyroid",

        },

        {
            frontendName: "Kidney",
            backendName: "Kidney",

        },
        {
            frontendName: "Heart",
            backendName: "Test for Heart",

        },

        {
            frontendName: "Sexually",
            backendName: "STI",

        },


        {
            frontendName: "Gut",
            backendName: "Test for Gut",

        },
        {
            frontendName: "goals",
            backendName: "No goals Yet",

        },
        {
            frontendName: "",
            backendName: "Comprehensive T",

        },
    ]
    const allKeys = ["sex", "age", "concern", "fitness", "PhysicalActivity", "Diet", "Smoking", "Alcohol", "CurrentHealthConditions", "FHHC", "GeneralSymptoms", "Hormonalsymptoms", "ShortTermConditions", "Sleeping", "AttentionSpan", "Forgetfullness", "Nervousness", "AnySpecificConcerns", "", "",]

    const goToRecommendation = () => {
        console.log("goToRecommendation>>>", activeStep)
        navigate('/RecomendedTest', { state: { quizStep: activeStep, testName: "Comprehensive T" } })

    }
    const [steps, setSteps] = useState([
        {
            title: <h1>Sex</h1>,
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Male"
                            checked={savedData.sex == "Male"}
                            onChange={(e) => handleOptionChange("sex", e.target.value)}
                            value="Male"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Male">
                            Male
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.sex == "Female"}
                            onChange={(e) => handleOptionChange("sex", e.target.value)}
                            id="Female"
                            value="Female"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Female">
                            Female
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Age</h1>,
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource2"
                            id="age1"
                            value="18-49"
                            checked={savedData.age == "18-49"}
                            onChange={(e) => handleOptionChange("age", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="age1">
                            18-49
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource2"
                            id="age3"
                            checked={savedData.age == "50+"}
                            onChange={(e) => handleOptionChange("age", e.target.value)}
                            value="50+"
                        />
                        <label className="btn btn-outline-primary" htmlFor="age3">
                            50+
                        </label>
                    </div>
                </div>
            ),
        },

        {
            title: <h1>Concerns</h1>,
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Fitness"
                            value="Fitness"
                            // onChange={handleOptionChange}
                            checked={savedData.concern == "Fitness"}
                            onChange={(e) => handleOptionChange("concern", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Fitness">
                            Fitness
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Hormones"
                            value="Hormones"
                            checked={savedData.concern == "Hormones"}
                            onChange={(e) => handleOptionChange("concern", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Hormones">
                            Male Hormones
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Fertility"
                            value="Fertility"
                            checked={savedData.concern == "Fertility"}
                            onChange={(e) => handleOptionChange("concern", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Fertility">
                            Fertility
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Nutrition"
                            value="Nutrition"
                            checked={savedData.concern == "Nutrition"}
                            onChange={(e) => handleOptionChange("concern", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Nutrition">
                            Nutrition
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Thyroid"
                            value="Thyroid"
                            checked={savedData.concern == "Thyroid"}
                            onChange={(e) => handleOptionChange("concern", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Thyroid">
                            Thyroid
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Kidney"
                            value="Kidney"
                            checked={savedData.concern == "Kidney"}
                            onChange={(e) => handleOptionChange("concern", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Kidney">
                            Kidney
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Heart"
                            value="Heart"
                            checked={savedData.concern == "Heart"}
                            onChange={(e) => handleOptionChange("concern", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Heart">
                            Heart
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Sexually"
                            value="Sexually"
                            checked={savedData.concern == "Sexually"}
                            onChange={(e) => handleOptionChange("concern", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Sexually">
                            Sexually transmitted infections
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Gut"
                            value="Gut"
                            checked={savedData.concern == "Gut"}
                            onChange={(e) => handleOptionChange("concern", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Gut">
                            Gut
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="goals"
                            value="goals"
                            checked={savedData.concern == "goals"}
                            onChange={(e) => handleOptionChange("concern", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="goals">
                            No goals yet
                        </label>
                    </div>
                </div>
            ),
            Links: (
                <div className="d-flex justify-content-center">
                    <button onClick={goToRecommendation} className="rectestredirection">
                        Comprehensive health check
                    </button>
                </div>
            ),
        },

        {
            title: <h1>Fitness</h1>,
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Weight"
                            value="Weight"
                            checked={savedData.dynamicSelection == "Weight"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Weight">
                            Lose Weight
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Performance"
                            value="Performance"
                            checked={savedData.dynamicSelection == "Performance"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Performance">
                            Optimise Sports Performance
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Strength"
                            value="Strength"
                            checked={savedData.dynamicSelection == "Strength"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Strength">
                            Increase Strength{" "}
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Muscle"
                            value="Muscle"
                            checked={savedData.dynamicSelection == "Muscle"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Muscle">
                            Gain Muscle
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Basic"
                            value="Basic"
                            checked={savedData.dynamicSelection == "Basic"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Basic">
                            Basic Fitness Test
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Comprehensive"
                            value="Comprehensive"
                            checked={savedData.dynamicSelection == "Comprehensive"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Comprehensive">
                            Comprehensive Fitness Test
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Lifestyle</h1>,
            label: (
                <h2 style={{ color: "var(--Slate)", fontWeight: "500" }}>
                    Physical Activity
                </h2>
            ),
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Sedentary"
                            value="Sedentary"
                            checked={savedData.PhysicalActivity == "Sedentary"}
                            onChange={(e) => handleOptionChange("PhysicalActivity", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Sedentary">
                            Sedentary
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Inactive"
                            value="Inactive"
                            checked={savedData.PhysicalActivity == "Inactive"}
                            onChange={(e) => handleOptionChange("PhysicalActivity", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Inactive">
                            Inactive
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="active"
                            value="FRIEND_OR_FAMILY_MEMBER"
                            checked={savedData.PhysicalActivity == "Weight"}
                            onChange={(e) => handleOptionChange("PhysicalActivity", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="active">
                            Sometimes active{" "}
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Sometimes"
                            value="Sometimes"
                            checked={savedData.PhysicalActivity == "Sometimes"}
                            onChange={(e) => handleOptionChange("PhysicalActivity", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Sometimes">
                            active
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Very"
                            value="Very"
                            checked={savedData.PhysicalActivity == "Very"}
                            onChange={(e) => handleOptionChange("PhysicalActivity", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Very">
                            Very Active
                        </label>
                    </div>
                </div>
            ),
        },

        {
            title: <h1>Lifestyle</h1>,
            label: <h2 style={{ color: "var(--Slate)", fontWeight: "500" }}>Diet</h2>,
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Vegetarian"
                            value="Vegetarian"
                            checked={savedData.Diet == "Vegetarian"}
                            onChange={(e) => handleOptionChange("Diet", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Vegetarian">
                            Vegetarian
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Meat"
                            value="Meat"
                            checked={savedData.Diet == "Meat"}
                            onChange={(e) => handleOptionChange("Diet", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Meat">
                            Meat
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Pescatarian"
                            value="Pescatarian"
                            checked={savedData.Diet == "Pescatarian"}
                            onChange={(e) => handleOptionChange("Diet", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Pescatarian">
                            Pescatarian
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Vegan"
                            value="Vegan"
                            checked={savedData.Diet == "Vegan"}
                            onChange={(e) => handleOptionChange("Diet", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Vegan">
                            Vegan
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Med"
                            value="Med"
                            checked={savedData.Diet == "Med"}
                            onChange={(e) => handleOptionChange("Diet", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Med">
                            Med. T.
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Lifestyle</h1>,
            label: (
                <h2 style={{ color: "var(--Slate)", fontWeight: "500" }}>Smoking</h2>
            ),
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Smoker"
                            value="Smoker"
                            checked={savedData.Smoking == "Smoker"}
                            onChange={(e) => handleOptionChange("Smoking", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Smoker">
                            Smoker
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Non"
                            value="Non"
                            checked={savedData.Smoking == "Non"}
                            onChange={(e) => handleOptionChange("Smoking", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Non">
                            Non-smoker
                        </label>
                    </div>
                </div>
            ),
        },

        {
            title: <h1>Lifestyle</h1>,
            label: (
                <h2 style={{ color: "var(--Slate)", fontWeight: "500" }}>Alcohol</h2>
            ),
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Never"
                            value="Never"
                            checked={savedData.Alcohol == "Never"}
                            onChange={(e) => handleOptionChange("Alcohol", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Never">
                            Never
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="AlcoholSometimes"
                            value="AlcoholSometimes"
                            checked={savedData.Alcohol == "AlcoholSometimes"}
                            onChange={(e) => handleOptionChange("Alcohol", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="AlcoholSometimes">
                            Sometimes
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Often"
                            value="Often"
                            checked={savedData.Alcohol == "Often"}
                            onChange={(e) => handleOptionChange("Alcohol", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Often">
                            Often
                        </label>
                    </div>
                </div>
            ),
        },

        {
            title: <h1>Current Health Conditions</h1>,

            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="CHCDiabetes"
                            value="CHCDiabetes"
                            checked={savedData.CurrentHealthConditions == "CHCDiabetes"}
                            onChange={(e) => handleOptionChange("CurrentHealthConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="CHCDiabetes">
                            Diabetes 1/2
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="CHCIBS"
                            value="CHCIBS"
                            checked={savedData.CurrentHealthConditions == "CHCIBS"}
                            onChange={(e) => handleOptionChange("CurrentHealthConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="CHCIBS">
                            IBS/ IBD
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="CHCInsomnia"
                            value="CHCInsomnia"
                            checked={savedData.CurrentHealthConditions == "CHCInsomnia"}
                            onChange={(e) => handleOptionChange("CurrentHealthConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="CHCInsomnia">
                            Insomnia
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="CHCUC"
                            value="CHCUC"
                            checked={savedData.CurrentHealthConditions == "CHCUC"}
                            onChange={(e) => handleOptionChange("CurrentHealthConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="CHCUC">
                            UC
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="CHCAnemia"
                            value="CHCAnemia"
                            checked={savedData.CurrentHealthConditions == "CHCAnemia"}
                            onChange={(e) => handleOptionChange("CurrentHealthConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="CHCAnemia">
                            Anemia
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="CHCPrediabetes"
                            value="CHCPrediabetes"
                            checked={savedData.CurrentHealthConditions == "CHCPrediabetes"}
                            onChange={(e) => handleOptionChange("CurrentHealthConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="CHCPrediabetes">
                            Prediabetes
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="CHCcholesterol"
                            value="CHCcholesterol"
                            checked={savedData.CurrentHealthConditions == "CHCcholesterol"}
                            onChange={(e) => handleOptionChange("CurrentHealthConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="CHCcholesterol">
                            High cholesterol
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Autoimmunedisorder"
                            value="Autoimmunedisorder"
                            checked={savedData.CurrentHealthConditions == "Autoimmunedisorder"}
                            onChange={(e) => handleOptionChange("CurrentHealthConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Autoimmunedisorder">
                            Autoimmune disorder
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="CHCCancer"
                            value="CHCCancer"
                            checked={savedData.CurrentHealthConditions == "CHCCancer"}
                            onChange={(e) => handleOptionChange("CurrentHealthConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="CHCCancer">
                            Cancer
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="CHCChrons"
                            value="CHCChrons"
                            checked={savedData.CurrentHealthConditions == "CHCChrons"}
                            onChange={(e) => handleOptionChange("CurrentHealthConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="CHCChrons">
                            Chrons disaese
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="CHCEating"
                            value="CHCEating"
                            checked={savedData.CurrentHealthConditions == "CHCEating"}
                            onChange={(e) => handleOptionChange("CurrentHealthConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="CHCEating">
                            Eating disorder
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="CHCdisorder"
                            value="CHCdisorder"
                            checked={savedData.CurrentHealthConditions == "CHCdisorder"}
                            onChange={(e) => handleOptionChange("CurrentHealthConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="CHCdisorder">
                            Cardiovascular disease{" "}
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="CHCCancer"
                            value="CHCCancer"
                            checked={savedData.CurrentHealthConditions == "CHCCancer"}
                            onChange={(e) => handleOptionChange("CurrentHealthConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="CHCCancer">
                            High blood pressure
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="CHCChrons"
                            value="CHCChrons"
                            checked={savedData.CurrentHealthConditions == "CHCChrons"}
                            onChange={(e) => handleOptionChange("CurrentHealthConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="CHCChrons">
                            Low blood pressure
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="CHCChronss"
                            value="CHCChronss"
                            checked={savedData.CurrentHealthConditions == "CHCChronss"}
                            onChange={(e) => handleOptionChange("CurrentHealthConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="CHCChronss">
                            None of the above
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Family History Health Conditions</h1>,

            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Neuro"
                            value="Neuro"
                            checked={savedData.FHHC == "Neuro"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Neuro">
                            Neuro Disease
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Diabetes"
                            value="Diabetes"
                            checked={savedData.FHHC == "Diabetes"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Diabetes">
                            Diabetes 1/2
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="IBS"
                            value="IBS"
                            checked={savedData.FHHC == "IBS"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="IBS">
                            IBS/ IBD
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Stroke"
                            value="Stroke"
                            checked={savedData.FHHC == "Stroke"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Stroke">
                            Stroke
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="UC"
                            value="UC"
                            checked={savedData.FHHC == "UC"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="UC">
                            UC
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Anemia"
                            value="Anemia"
                            checked={savedData.FHHC == "Anemia"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Anemia">
                            Anemia
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Prediabetes"
                            value="Prediabetes"
                            checked={savedData.FHHC == "Prediabetes"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Prediabetes">
                            Prediabetes
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="cholesterol"
                            value="cholesterol"
                            checked={savedData.FHHC == "cholesterol"}
                            onChange={(e) => handleOptionChange("cholesterol", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="cholesterol">
                            High cholesterol
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="FHHCAutoimmunedisorder"
                            value="FHHCAutoimmunedisorder"
                            checked={savedData.FHHC == "FHHCAutoimmunedisorder"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="FHHCAutoimmunedisorder">
                            Autoimmune disorder
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Cancer"
                            value="Cancer"
                            checked={savedData.FHHC == "Cancer"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Cancer">
                            Cancer
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Chrons"
                            value="Chrons"
                            checked={savedData.FHHC == "Chrons"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Chrons">
                            Chrons disaese
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Eating"
                            value="Eating"
                            checked={savedData.FHHC == "Eating"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Eating">
                            Eating disorder
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="FHHCdisorder"
                            value="FHHCdisorder"
                            checked={savedData.FHHC == "FHHCdisorder"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="disorder">
                            Cardiovascular disease{" "}
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="pressure"
                            value="pressure"
                            checked={savedData.FHHC == "pressure"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="pressure">
                            High blood pressure
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="blood"
                            value="blood"
                            checked={savedData.FHHC == "blood"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="blood">
                            Low blood pressure
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="FHHCHeart"
                            value="FHHCHeart"
                            checked={savedData.FHHC == "FHHCHeart"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="FHHCHeart">
                            Heart Attack
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="FHHCabove"
                            value="FHHCabove"
                            checked={savedData.FHHC == "FHHCabove"}
                            onChange={(e) => handleOptionChange("FHHC", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="FHHCabove">
                            None of the above
                        </label>
                    </div>
                </div>
            ),
        },

        {
            title: <h1>General Symptoms</h1>,

            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Symptoms"
                            value="Symptoms"
                            checked={savedData.GeneralSymptoms == "Symptoms"}
                            onChange={(e) => handleOptionChange("GeneralSymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Symptoms">
                            Fatigue
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Insomnia"
                            value="FRIEND_OR_FAMILY_MEMBER"
                            checked={savedData.GeneralSymptoms == "Neuro"}
                            onChange={(e) => handleOptionChange("GeneralSymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Insomnia">
                            Insomnia
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Acne"
                            value="Acne"
                            checked={savedData.GeneralSymptoms == "Acne"}
                            onChange={(e) => handleOptionChange("GeneralSymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Acne">
                            Acne
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="intolerance"
                            value="intolerance"
                            checked={savedData.GeneralSymptoms == "intolerance"}
                            onChange={(e) => handleOptionChange("GeneralSymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="intolerance">
                            Dark pigmentation of the skin
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="intolerances"
                            value="intolerances"
                            checked={savedData.GeneralSymptoms == "intolerances"}
                            onChange={(e) => handleOptionChange("GeneralSymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="intolerances">
                            Temperature intolerance
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="urination"
                            value="urination"
                            checked={savedData.GeneralSymptoms == "urination"}
                            onChange={(e) => handleOptionChange("GeneralSymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="urination">
                            Frequent urination
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="periods"
                            value="periods"
                            checked={savedData.GeneralSymptoms == "periods"}
                            onChange={(e) => handleOptionChange("GeneralSymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="periods">
                            Irregular periods
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Backpain"
                            value="Backpain"
                            checked={savedData.GeneralSymptoms == "Backpain"}
                            onChange={(e) => handleOptionChange("GeneralSymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Backpain">
                            Back pain
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Palpitations"
                            value="Palpitations"
                            checked={savedData.GeneralSymptoms == "Palpitations"}
                            onChange={(e) => handleOptionChange("GeneralSymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Palpitations">
                            Heart Palpitations
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Memoryissues"
                            value="Memoryissues"
                            checked={savedData.GeneralSymptoms == "Memoryissues"}
                            onChange={(e) => handleOptionChange("GeneralSymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Memoryissues">
                            Memory issues
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Attention"
                            value="Attention"
                            checked={savedData.GeneralSymptoms == "Attention"}
                            onChange={(e) => handleOptionChange("GeneralSymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Attention">
                            Attention span
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Depression"
                            value="Depression"
                            checked={savedData.GeneralSymptoms == "Depression"}
                            onChange={(e) => handleOptionChange("GeneralSymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Depression">
                            Depression
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="GSNoneoftheabove"
                            value="GSNoneoftheabove"
                            checked={savedData.GeneralSymptoms == "GSNoneoftheabove"}
                            onChange={(e) => handleOptionChange("GeneralSymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="GSNoneoftheabove">
                            None of the above
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Hormonal symptoms</h1>,

            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="HSExcessive"
                            value="HSExcessive"
                            checked={savedData.Hormonalsymptoms == "HSExcessive"}
                            onChange={(e) => handleOptionChange("Hormonalsymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="HSExcessive">
                            Excessive Sweating
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="HSIncreased"
                            value="HSIncreased"
                            checked={savedData.Hormonalsymptoms == "HSIncreased"}
                            onChange={(e) => handleOptionChange("Hormonalsymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="HSIncreased">
                            Increased Heart Rate
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="HSDecrease"
                            value="HSDecrease"
                            checked={savedData.Hormonalsymptoms == "HSDecrease"}
                            onChange={(e) => handleOptionChange("Hormonalsymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="HSDecrease">
                            Decrease in weight
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="HSdryness"
                            value="HSdryness"
                            checked={savedData.Hormonalsymptoms == "HSdryness"}
                            onChange={(e) => handleOptionChange("Hormonalsymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="HSdryness">
                            Severe dryness of the skin
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="HSlifeless"
                            value="HSlifeless"
                            checked={savedData.Hormonalsymptoms == "HSlifeless"}
                            onChange={(e) => handleOptionChange("Hormonalsymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="HSlifeless">
                            Dull lifeless hair and hair loss
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="HSSwelling"
                            value="HSSwelling"
                            checked={savedData.Hormonalsymptoms == "HSSwelling"}
                            onChange={(e) => handleOptionChange("Hormonalsymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="HSSwelling">
                            Swelling of the face and fingers
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="HSIrregular"
                            value="HSIrregular"
                            checked={savedData.Hormonalsymptoms == "HSIrregular"}
                            onChange={(e) => handleOptionChange("Hormonalsymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="HSIrregular">
                            Irregular periods
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="HSTrembling"
                            value="HSTrembling"
                            checked={savedData.Hormonalsymptoms == "HSTrembling"}
                            onChange={(e) => handleOptionChange("Hormonalsymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="HSTrembling">
                            Trembling fingers or twitching
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="HSgain"
                            value="HSgain"
                            checked={savedData.Hormonalsymptoms == "HSgain"}
                            onChange={(e) => handleOptionChange("Hormonalsymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="HSgain">
                            Excess weight gain
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Cravings"
                            value="Cravings"
                            checked={savedData.Hormonalsymptoms == "Cravings"}
                            onChange={(e) => handleOptionChange("Hormonalsymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Cravings">
                            Cravings for sweets
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Erectile"
                            value="Erectile"
                            checked={savedData.Hormonalsymptoms == "Erectile"}
                            onChange={(e) => handleOptionChange("Hormonalsymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Erectile">
                            Erectile dysfunction
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="drive"
                            value="drive"
                            checked={savedData.Hormonalsymptoms == "drive"}
                            onChange={(e) => handleOptionChange("Hormonalsymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="drive">
                            Decrease sex drive
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="HSNoneoftheabove"
                            value="HSNoneoftheabove"
                            checked={savedData.Hormonalsymptoms == "HSNoneoftheabove"}
                            onChange={(e) => handleOptionChange("Hormonalsymptoms", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="HSNoneoftheabove">
                            None of the above
                        </label>
                    </div>
                </div>
            ),
        },

        {
            title: <h1>Short Term Conditions</h1>,

            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="STCExcessive"
                            value="STCExcessive"
                            checked={savedData.ShortTermConditions == "STCExcessive"}
                            onChange={(e) => handleOptionChange("ShortTermConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="STCExcessive">
                            Frequent Headaches
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="STCIncreased"
                            value="STCIncreased"
                            checked={savedData.ShortTermConditions == "STCIncreased"}
                            onChange={(e) => handleOptionChange("ShortTermConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="STCIncreased">
                            Weakness
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="STCDecrease"
                            value="STCDecrease"
                            checked={savedData.ShortTermConditions == "STCDecrease"}
                            onChange={(e) => handleOptionChange("ShortTermConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="STCDecrease">
                            Anxiety
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="STCdryness"
                            value="STCdryness"
                            checked={savedData.ShortTermConditions == "STCdryness"}
                            onChange={(e) => handleOptionChange("ShortTermConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="STCdryness">
                            Shredding hair or peeling nails
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="STClifeless"
                            value="STClifeless"
                            checked={savedData.ShortTermConditions == "STClifeless"}
                            onChange={(e) => handleOptionChange("ShortTermConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="STClifeless">
                            Recurrent thrush/herpes
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Swelling"
                            value="Swelling"
                            checked={savedData.ShortTermConditions == "Swelling"}
                            onChange={(e) => handleOptionChange("ShortTermConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Swelling">
                            Frequent constipation
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Irregular"
                            value="Irregular"
                            checked={savedData.ShortTermConditions == "Irregular"}
                            onChange={(e) => handleOptionChange("ShortTermConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Irregular">
                            A tendency for loose stools
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Trembling"
                            value="Trembling"
                            checked={savedData.ShortTermConditions == "Trembling"}
                            onChange={(e) => handleOptionChange("ShortTermConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Trembling">
                            Cramps
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="gain"
                            value="gain"
                            checked={savedData.ShortTermConditions == "gain"}
                            onChange={(e) => handleOptionChange("ShortTermConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="gain">
                            Decrease sex drive
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Noneoftheabove"
                            value="Noneoftheabove"
                            checked={savedData.ShortTermConditions == "Noneoftheabove"}
                            onChange={(e) => handleOptionChange("ShortTermConditions", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Noneoftheabove">
                            None of the above
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Sleeping</h1>,

            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="SPExcessive"
                            value="SPExcessive"
                            checked={savedData.Sleeping == "SPExcessive"}
                            onChange={(e) => handleOptionChange("Sleeping", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="SPExcessive">
                            {" "}
                            5 hours
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="SPIncreased"
                            value="SPIncreased"
                            checked={savedData.Sleeping == "SPIncreased"}
                            onChange={(e) => handleOptionChange("Sleeping", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="SPIncreased">
                            5-7 Hours
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="SpDecrease"
                            value="SpDecrease"
                            checked={savedData.Sleeping == "SpDecrease"}
                            onChange={(e) => handleOptionChange("Sleeping", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="SpDecrease">
                            8-9 Hours
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="SPdryness"
                            value="SPdryness"
                            checked={savedData.Sleeping == "SPdryness"}
                            onChange={(e) => handleOptionChange("Sleeping", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="SPdryness">
                            9-10 Hours
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="SPlifeless"
                            value="SPlifeless"
                            checked={savedData.Sleeping == "SPlifeless"}
                            onChange={(e) => handleOptionChange("Sleeping", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="SPlifeless">
                            10+ Hours
                        </label>
                    </div>
                </div>
            ),
        },

        {
            title: <h1>Attention Span</h1>,

            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="ASExcessive"
                            value="ASExcessive"
                            checked={savedData.AttentionSpan == "ASExcessive"}
                            onChange={(e) => handleOptionChange("AttentionSpan", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="ASExcessive">
                            {" "}
                            Never
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="ASIncreased"
                            value="ASIncreased"
                            checked={savedData.AttentionSpan == "ASIncreased"}
                            onChange={(e) => handleOptionChange("AttentionSpan", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="ASIncreased">
                            Seldomly
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="ASDecrease"
                            value="ASDecrease"
                            checked={savedData.AttentionSpan == "ASDecrease"}
                            onChange={(e) => handleOptionChange("AttentionSpan", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="ASDecrease">
                            Quite Often
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="ASdryness"
                            value="ASdryness"
                            checked={savedData.AttentionSpan == "ASdryness"}
                            onChange={(e) => handleOptionChange("AttentionSpan", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="ASdryness">
                            Very often
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="ASlifeless"
                            value="ASlifeless"
                            checked={savedData.AttentionSpan == "ASlifeless"}
                            onChange={(e) => handleOptionChange("AttentionSpan", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="ASlifeless">
                            Always
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Forgetfullness</h1>,

            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="FFExcessive"
                            value="FFExcessive"
                            checked={savedData.Forgetfullness == "FFExcessive"}
                            onChange={(e) => handleOptionChange("Forgetfullness", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="FFExcessive">
                            {" "}
                            Never
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="FFIncreased"
                            value="FFIncreased"
                            checked={savedData.Forgetfullness == "FFIncreased"}
                            onChange={(e) => handleOptionChange("Forgetfullness", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="FFIncreased">
                            Seldomly
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="FFDecrease"
                            value="FFDecrease"
                            checked={savedData.Forgetfullness == "FFDecrease"}
                            onChange={(e) => handleOptionChange("Forgetfullness", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="FFDecrease">
                            Quite Often
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="FFdryness"
                            value="FFdryness"
                            checked={savedData.Forgetfullness == "FFdryness"}
                            onChange={(e) => handleOptionChange("Forgetfullness", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="FFdryness">
                            Very often
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="FFlifeless"
                            value="FFlifeless"
                            checked={savedData.Forgetfullness == "FFlifeless"}
                            onChange={(e) => handleOptionChange("Forgetfullness", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="FFlifeless">
                            Always
                        </label>
                    </div>
                </div>
            ),
        },

        {
            title: <h1>Nervousness</h1>,

            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="NSExcessive"
                            value="NSExcessive"
                            checked={savedData.Nervousness == "NSExcessive"}
                            onChange={(e) => handleOptionChange("Nervousness", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="NSExcessive">
                            {" "}
                            Never
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="NSIncreased"
                            value="NSIncreased"
                            checked={savedData.Nervousness == "NSIncreased"}
                            onChange={(e) => handleOptionChange("Nervousness", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="NSIncreased">
                            Seldomly
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="NSDecrease"
                            value="NSDecrease"
                            checked={savedData.Nervousness == "NSDecrease"}
                            onChange={(e) => handleOptionChange("Nervousness", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="NSDecrease">
                            Quite Often
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="NSdryness"
                            value="NSdryness"
                            checked={savedData.Nervousness == "NSdryness"}
                            onChange={(e) => handleOptionChange("Nervousness", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="NSdryness">
                            Very often
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="NSlifeless"
                            value="NSlifeless"
                            checked={savedData.Nervousness == "NSlifeless"}
                            onChange={(e) => handleOptionChange("Nervousness", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="NSlifeless">
                            Always
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Any Specific Concerns?</h1>,

            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="AnkylosingSpondylitis"
                            value="AnkylosingSpondylitis"
                            checked={savedData.AnySpecificConcerns == "AnkylosingSpondylitis"}
                            onChange={(e) => handleOptionChange("AnySpecificConcerns", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="AnkylosingSpondylitis">
                            {" "}
                            Ankylosing Spondylitis
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="ASCAnemia"
                            value="ASCAnemia"
                            checked={savedData.AnySpecificConcerns == "ASCAnemia"}
                            onChange={(e) => handleOptionChange("AnySpecificConcerns", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="ASCAnemia">
                            Anemia
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="TestosteroneLevels"
                            value="TestosteroneLevels"
                            checked={savedData.AnySpecificConcerns == "TestosteroneLevels"}
                            onChange={(e) => handleOptionChange("AnySpecificConcerns", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="TestosteroneLevels">
                            Testosterone levels
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="OestrogenLevels"
                            value="OestrogenLevels"
                            checked={savedData.AnySpecificConcerns == "OestrogenLevels"}
                            onChange={(e) => handleOptionChange("AnySpecificConcerns", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="OestrogenLevels">
                            Oestrogen levels
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Hairloss"
                            value="Hairloss"
                            checked={savedData.AnySpecificConcerns == "Hairloss"}
                            onChange={(e) => handleOptionChange("AnySpecificConcerns", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Hairloss">
                            Hair loss
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="KidneyConditions"
                            value="KidneyConditions"
                            checked={savedData.AnySpecificConcerns == "KidneyConditions"}
                            onChange={(e) => handleOptionChange("AnySpecificConcerns", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="KidneyConditions">
                            Kidney Conditions
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Allergies"
                            value="Allergies"
                            checked={savedData.AnySpecificConcerns == "Allergies"}
                            onChange={(e) => handleOptionChange("AnySpecificConcerns", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Allergies">
                            Allergies
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="ASClifeless"
                            value="ASClifeless"
                            checked={savedData.AnySpecificConcerns == "ASClifeless"}
                            onChange={(e) => handleOptionChange("AnySpecificConcerns", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="ASClifeless">
                            Sexually transmitted infections
                        </label>
                    </div>
                </div>
            ),
        },
        // ... other steps
    ])
    console.log("steps>>>", steps)
    console.log("selectedConditionalStep>>>", selectedConditionalStep)

    const conditionalSteps = [
        {
            title: <h1>Fitness</h1>,
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Weight"
                            value="Weight"
                            checked={savedData.dynamicSelection == "Weight"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Weight">
                            Lose Weight
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Performance"
                            value="Performance"
                            checked={savedData.dynamicSelection == "Performance"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Performance">
                            Optimise Sports Performance
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Strength"
                            value="Strength"
                            checked={savedData.dynamicSelection == "Strength"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Strength">
                            Increase Strength{" "}
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Muscle"
                            value="Muscle"
                            checked={savedData.dynamicSelection == "Muscle"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Muscle">
                            Gain Muscle
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Basic"
                            value="Basic"
                            checked={savedData.dynamicSelection == "Basic"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Basic">
                            Basic Fitness Test
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Comprehensive"
                            value="Comprehensive"
                            checked={savedData.dynamicSelection == "Comprehensive"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="Comprehensive">
                            Comprehensive Fitness Test
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Male Hormones</h1>,
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="MHLibido"
                            value="MHLibido"
                            checked={savedData.dynamicSelection == "MHLibido"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                        />
                        <label className="btn btn-outline-primary" htmlFor="MHLibido">
                            Low Libido/Lack of muscle
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "MHLowEnergy"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="MHLowEnergy"
                            value="MHLowEnergy"
                        />
                        <label className="btn btn-outline-primary" htmlFor="MHLowEnergy">
                            Low Energy
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="mhDysfunction"
                            checked={savedData.dynamicSelection == "mhDysfunction"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="mhDysfunction"
                        />
                        <label className="btn btn-outline-primary" htmlFor="mhDysfunction">
                            Erectile Dysfunction
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "mhTestlevels"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="mhTestlevels"
                            value="mhTestlevels"
                        />
                        <label className="btn btn-outline-primary" htmlFor="mhTestlevels">
                            Test levels
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "mhHairLoss"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="mhHairLoss"
                            value="mhHairLoss"
                        />
                        <label className="btn btn-outline-primary" htmlFor="mhHairLoss">
                            Hair Loss
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "mhSleepingTrouble"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="mhSleepingTrouble"
                            value="mhSleepingTrouble"
                        />
                        <label className="btn btn-outline-primary" htmlFor="mhSleepingTrouble">
                            Trouble Sleeping
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "mhHighlyStressed"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="mhHighlyStressed"
                            value="mhHighlyStressed"
                        />
                        <label className="btn btn-outline-primary" htmlFor="mhHighlyStressed">
                            Highly Stressed
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.sex == "mhComprehensiveHormone"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="mhComprehensiveHormone"
                            value="mhComprehensiveHormone"
                        />
                        <label className="btn btn-outline-primary" htmlFor="mhComprehensiveHormone">
                            Want Comprehensive Hormone Checkup
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "mhNoneofabove"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="mhNoneofabove"
                            value="mhNoneofabove"
                        />
                        <label className="btn btn-outline-primary" htmlFor="mhNoneofabove">
                            None of above
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Fertility Male</h1>,
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="fmWorried"
                            checked={savedData.dynamicSelection == "fmWorried"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="fmWorried"
                        />
                        <label className="btn btn-outline-primary" htmlFor="fmWorried">
                            Worried about test
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "fmLowEnergy"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="fmLowEnergy"
                            value="fmLowEnergy"
                        />
                        <label className="btn btn-outline-primary" htmlFor="fmLowEnergy">
                            Low libido
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="fmDysfunction"
                            checked={savedData.dynamicSelection == "fmDysfunction"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="fmDysfunction"
                        />
                        <label className="btn btn-outline-primary" htmlFor="fmDysfunction">
                            Erectile Dysfunction
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "fmTestlevels"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="fmTestlevels"
                            value="fmTestlevels"
                        />
                        <label className="btn btn-outline-primary" htmlFor="fmTestlevels">
                            Want kids
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "fmHairLoss"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="fmHairLoss"
                            value="fmHairLoss"
                        />
                        <label className="btn btn-outline-primary" htmlFor="fmHairLoss">
                            Want Comprehensive Fertility Checkup
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "fmNoneofabove"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="fmNoneofabove"
                            value="fmNoneofabove"
                        />
                        <label className="btn btn-outline-primary" htmlFor="fmNoneofabove">
                            None of above
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Nutrition</h1>,
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="ntVegetarian"
                            checked={savedData.dynamicSelection == "ntVegetarian"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="ntVegetarian"
                        />
                        <label className="btn btn-outline-primary" htmlFor="ntVegetarian">
                            Vegetarian
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "ntAllergies"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="ntAllergies"
                            value="ntAllergies"
                        />
                        <label className="btn btn-outline-primary" htmlFor="ntAllergies">
                            Allergies
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="ntGluten"
                            checked={savedData.dynamicSelection == "ntGluten"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="ntGluten"
                        />
                        <label className="btn btn-outline-primary" htmlFor="ntGluten">
                            Gluten
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "ntDiet"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="ntDiet"
                            value="ntDiet"
                        />
                        <label className="btn btn-outline-primary" htmlFor="ntDiet">
                            Diet could be healthier
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "ntMonitor"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="ntMonitor"
                            value="ntMonitor"
                        />
                        <label className="btn btn-outline-primary" htmlFor="ntMonitor">
                            Monitor vitamins/nutrition
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "ntKeto"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="ntKeto"
                            value="ntKeto"
                        />
                        <label className="btn btn-outline-primary" htmlFor="ntKeto">
                            Keto/paleo/low carb diet
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "ntHealth"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="ntHealth"
                            value="ntHealth"
                        />
                        <label className="btn btn-outline-primary" htmlFor="ntHealth">
                            Health condition affects diet
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "ntenergy"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="ntenergy"
                            value="ntenergy"
                        />
                        <label className="btn btn-outline-primary" htmlFor="ntenergy">
                            Low energy
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            checked={savedData.dynamicSelection == "ntnoneabove"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            id="ntnoneabove"
                            value="ntnoneabove"
                        />
                        <label className="btn btn-outline-primary" htmlFor="ntnoneabove">
                            None of above
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Thyroid</h1>,
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="tyweight"
                            checked={savedData.dynamicSelection == "tyweight"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="tyweight"
                        />
                        <label className="btn btn-outline-primary" htmlFor="tyweight">
                            Weight gain, fatigue, low mood/ sensitivity to cold
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="tyweightloss"
                            checked={savedData.dynamicSelection == "tyweightloss"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="tyweightloss"
                        />
                        <label className="btn btn-outline-primary" htmlFor="tyweightloss">
                            Weight loss, agitation and sensitivity to heat
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="tyFamily"
                            checked={savedData.dynamicSelection == "tyFamily"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="tyFamily"
                        />
                        <label className="btn btn-outline-primary" htmlFor="tyFamily">
                            Family history of thyroid
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="tyCurious"
                            checked={savedData.dynamicSelection == "tyCurious"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="tyCurious"
                        />
                        <label className="btn btn-outline-primary" htmlFor="tyCurious">
                            Curious about thyroid levels
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="tyThyroid"
                            checked={savedData.dynamicSelection == "tyThyroid"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="tyThyroid"
                        />
                        <label className="btn btn-outline-primary" htmlFor="tyThyroid">
                            Thyroid function and nutrition
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="tyNone"
                            checked={savedData.dynamicSelection == "tyNone"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="tyNone"
                        />
                        <label className="btn btn-outline-primary" htmlFor="tyNone">
                            None of above
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Kidney</h1>,
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="kyurine"
                            checked={savedData.dynamicSelection == "kyurine"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="kyurine"
                        />
                        <label className="btn btn-outline-primary" htmlFor="kyurine">
                            Urine changes or frequency
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="kySwelling"
                            checked={savedData.dynamicSelection == "kySwelling"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="kySwelling"
                        />
                        <label className="btn btn-outline-primary" htmlFor="kySwelling">
                            Swelling or fluid retention?
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="kyHigh"
                            checked={savedData.dynamicSelection == "kyHigh"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="kyHigh"
                        />
                        <label className="btn btn-outline-primary" htmlFor="kyHigh">
                            High blood pressure or diabetes
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="kyPersistent"
                            checked={savedData.dynamicSelection == "kyPersistent"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="kyPersistent"
                        />
                        <label className="btn btn-outline-primary" htmlFor="kyPersistent">
                            Persistent fatigue or weakness
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="kyFamily"
                            checked={savedData.dynamicSelection == "kyFamily"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="kyFamily"
                        />
                        <label className="btn btn-outline-primary" htmlFor="kyFamily">
                            Family history of kidney issues
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="kyUnexplained"
                            checked={savedData.dynamicSelection == "kyUnexplained"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="kyUnexplained"
                        />
                        <label className="btn btn-outline-primary" htmlFor="kyUnexplained">
                            Unexplained back pain
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="kyNone"
                            checked={savedData.dynamicSelection == "kyNone"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="kyNone"
                        />
                        <label className="btn btn-outline-primary" htmlFor="kyNone">
                            None of above
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Heart</h1>,
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="htCheck"
                            checked={savedData.dynamicSelection == "htCheck"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="htCheck"
                        />
                        <label className="btn btn-outline-primary" htmlFor="htCheck">
                            Check risk of CVD
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="htRacing"
                            checked={savedData.dynamicSelection == "htRacing"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="htRacing"
                        />
                        <label className="btn btn-outline-primary" htmlFor="htRacing">
                            Racing Heart/Palpitations
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="htDizziness"
                            checked={savedData.dynamicSelection == "htDizziness"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="htDizziness"
                        />
                        <label className="btn btn-outline-primary" htmlFor="htDizziness">
                            Dizziness or lightheadedness
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="htPersistent"
                            checked={savedData.dynamicSelection == "htPersistent"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="htPersistent"
                        />
                        <label className="btn btn-outline-primary" htmlFor="htPersistent">
                            Persistent fatigue or weakness
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="htNone"
                            checked={savedData.dynamicSelection == "htNone"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="htNone"
                        />
                        <label className="btn btn-outline-primary" htmlFor="htNone">
                            None of above
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Sexually Transmitted Infections</h1>,
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="stiUnusual"
                            checked={savedData.dynamicSelection == "stiUnusual"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="stiUnusual"
                        />
                        <label className="btn btn-outline-primary" htmlFor="stiUnusual">
                            Unusual Genital Discharge
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="stiPainful"
                            checked={savedData.dynamicSelection == "stiPainful"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="stiPainful"
                        />
                        <label className="btn btn-outline-primary" htmlFor="stiPainful">
                            Painful Urination
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="stiGenital"
                            checked={savedData.dynamicSelection == "stiGenital"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="stiGenital"
                        />
                        <label className="btn btn-outline-primary" htmlFor="stiGenital">
                            Genital Sores or Lesions
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="stiPain"
                            checked={savedData.dynamicSelection == "stiPain"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="stiPain"
                        />
                        <label className="btn btn-outline-primary" htmlFor="stiPain">
                            Pain During Intercourse:
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="stiBumps"
                            checked={savedData.dynamicSelection == "stiBumps"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="stiBumps"
                        />
                        <label className="btn btn-outline-primary" htmlFor="stiBumps">
                            Bumps or Warts
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="stiItching"
                            checked={savedData.dynamicSelection == "stiItching"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="stiItching"
                        />
                        <label className="btn btn-outline-primary" htmlFor="stiItching">
                            Itching or Rash
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="stiNone"
                            checked={savedData.dynamicSelection == "stiNone"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="stiNone"
                        />
                        <label className="btn btn-outline-primary" htmlFor="stiNone">
                            None of above
                        </label>
                    </div>
                </div>
            ),
        },
        {
            title: <h1>Gut</h1>,
            discription: (
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
                    eiusmod tempor incididunt.
                </p>
            ),
            btn: (
                <div className="formbtn-quiz d-flex justify-content-center">
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="GutAbdominal"
                            checked={savedData.dynamicSelection == "GutAbdominal"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="GutAbdominal"
                        />
                        <label className="btn btn-outline-primary" htmlFor="GutAbdominal">
                            Abdominal pain/cramps
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="GutInconsistent"
                            checked={savedData.dynamicSelection == "GutInconsistent"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="GutInconsistent"
                        />
                        <label className="btn btn-outline-primary" htmlFor="GutInconsistent">
                            Inconsistent Bowel Habits
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="GutBloating"
                            checked={savedData.dynamicSelection == "GutBloating"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="GutBloating"
                        />
                        <label className="btn btn-outline-primary" htmlFor="GutBloating">
                            Bloating
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="GutGas"
                            checked={savedData.dynamicSelection == "GutGas"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="GutGas"
                        />
                        <label className="btn btn-outline-primary" htmlFor="GutGas">
                            Gas
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="GutFatigue"
                            checked={savedData.dynamicSelection == "GutFatigue"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="GutFatigue"
                        />
                        <label className="btn btn-outline-primary" htmlFor="GutFatigue">
                            Fatigue/Weightloss
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="GutConcerned"
                            checked={savedData.dynamicSelection == "GutConcerned"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="GutConcerned"
                        />
                        <label className="btn btn-outline-primary" htmlFor="GutConcerned">
                            Concerned about ulcers
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="GutScreen"
                            checked={savedData.dynamicSelection == "GutScreen"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="GutScreen"
                        />
                        <label className="btn btn-outline-primary" htmlFor="GutScreen">
                            Screen for bowel Cacner
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="GutComprehensive"
                            checked={savedData.dynamicSelection == "GutComprehensive"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="GutComprehensive"
                        />
                        <label className="btn btn-outline-primary" htmlFor="GutComprehensive">
                            Comprehensive Gut Check
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="GutNone"
                            checked={savedData.dynamicSelection == "GutNone"}
                            onChange={(e) => handleOptionChange("dynamicSelection", e.target.value)}
                            value="GutNone"
                        />
                        <label className="btn btn-outline-primary" htmlFor="GutNone">
                            None of above
                        </label>
                    </div>
                </div>
            ),
        },
    ]


    // const maxSteps = 4; // Assuming steps is defined somewhere in your code
    const [maxSteps, setMaxSteps] = useState(4);
    // console.log("maxSteps>>>", maxSteps)

    // const [isLastStep, setIsLastStep] = useState(activeStep + 1 == maxSteps ? true : false);
    // const [isLastStep, setIsLastStep] = useState(true);
    const [isLastStep, setIsLastStep] = useState(false);
    // console.log("isLastStep >>>", isLastStep)


    const handleOptionChange = (key, value) => {
        console.log("in handleOptionChange", savedData)
        setSavedData({ ...savedData, [key]: value })
        // if (key === 'concern') {
        //     let optionIndex = alltest.findIndex(test => test.frontendName === value)
        //     console.log("optionIndex >>>", optionIndex)
        //     setSelectedConditionalStep(conditionalSteps[optionIndex])
        //     let updatedSteps = [...steps]
        //     updatedSteps[3] = conditionalSteps[optionIndex]
        //     setSteps(updatedSteps)
        // }
        if (!showNoGoalQuiz) {
            handleNext(value)
        }
        // setSelectedOption(value);
    };

    const handleNext = (checkNoGoals) => {
        console.log("in handleNext", savedData)
        // console.log("one", Object.keys(savedData).length)
        // console.log("two", activeStep)

        // if ((Object.keys(savedData).length) < (activeStep - 2)) {
        //     console.log("yesss")
        // }
        // Object.keys(savedData).length

        if (checkNoGoals === 'goals') {
            setActiveStep((prevActiveStep) => prevActiveStep + 2);
            setMaxSteps(18)
            setShowNoGoalQuiz(true)
            return
        }
        // console.log("in handleNext checkNoGoals", checkNoGoals)

        // if (activeStep === 2) {
        //     setIsLastStep(true)
        // }
        if (activeStep >= 3 && !showNoGoalQuiz) {
            // saveValues(selectedValue)
            // let recommendedTest = selectTestname(savedData.concern)
            let recommendedTest = alltest.find(test => test.frontendName === savedData.concern)
            console.log("recommendedTest sda ", recommendedTest)
            navigate('/RecomendedTest', { state: { testName: recommendedTest.backendName } })
        }

        if (activeStep == 17) {
            setShowDynamicModal(true)
            return
        }

        setIsLastStep((activeStep + 2) == maxSteps ? true : false);
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        // console.log("handleNext", activeStep, maxSteps)
    };

    // const handleNext = (checkNoGoals) => {
    //     // console.log("in handleNext", savedData)
    //     if (checkNoGoals === 'goals') {
    //         setActiveStep((prevActiveStep) => prevActiveStep + 2);
    //         setMaxSteps(18)
    //         setShowNoGoalQuiz(true)
    //         return
    //     }
    //     // console.log("in handleNext checkNoGoals", checkNoGoals)

    //     // if (activeStep === 2) {
    //     //     setIsLastStep(true)
    //     // }
    //     if (activeStep >= 3 && !showNoGoalQuiz) {
    //         // saveValues(selectedValue)
    //         // let recommendedTest = selectTestname(savedData.concern)
    //         let recommendedTest = alltest.find(test => test.frontendName === savedData.concern)
    //         console.log("recommendedTest sda ", recommendedTest)
    //         navigate('/RecomendedTest', { state: { testName: recommendedTest.backendName } })
    //     }
    //     if (activeStep === 17) {
    //         console.log("in final activeStep 1")
    //         setShowModal3(true);

    //         // Automatically close the modal after 3 seconds
    //         setTimeout(() => {
    //             console.log('in final timeout',)
    //             setDynamicModalCount(prev => prev + 1);
    //             changeModalContent()

    //         }, 3000);
    //         // let recommendedTest = alltest.find(test => test.frontendName === savedData.concern)
    //         // console.log("recommendedTest sda ", recommendedTest)
    //         // navigate('/RecomendedTest', { state: { testName: recommendedTest.backendName } })


    //         return
    //     }
    //     setIsLastStep((activeStep + 2) == maxSteps ? true : false);
    //     setActiveStep((prevActiveStep) => prevActiveStep + 1);
    //     // console.log("handleNext", activeStep, maxSteps)
    // };


    // const saveValues = (selectedValue) => {
    //     let updatedData = [...savedData]
    //     let newObj = { activeStep, selectedOpt: selectedValue }
    //     updatedData.push(newObj)
    //     setSavedData(updatedData)
    // }

    const changeModalContent = () => {
        setDynamicModalCount(prev => prev + 1);

        // Automatically close the modal after 3 seconds
        setTimeout(() => {
            changeModalContentAgain()
        }, 3000);
    }

    const changeModalContentAgain = () => {
        setDynamicModalCount(prev => prev + 1);
        // Automatically close the modal after 3 seconds
        setTimeout(() => {
            handleRedirection()
        }, 3000);

    }

    const handleRedirection = () => {
        let recommendedTest = alltest.find(test => test.frontendName === savedData.concern)
        console.log("recommendedTest sda ", recommendedTest)
        navigate('/RecomendedTest', { state: { testName: recommendedTest.backendName } })
    }

    const handleBack = () => {
        if (activeStep === 4) {
            setActiveStep((prevActiveStep) => prevActiveStep - 2);
            setMaxSteps(4)
            setShowNoGoalQuiz(false)
            setIsLastStep(false);
        }
        else {
            setIsLastStep(false);
            setActiveStep((prevActiveStep) => prevActiveStep - 1);
            // console.log("handleBack", activeStep, maxSteps)
        }

    };

    const [dynamicModalCount, setDynamicModalCount] = useState(0);

    useEffect(() => {
        if (activeStep === 8) {
            setShowModal(true);

            // Automatically close the modal after 3 seconds
            setTimeout(() => {
                setShowModal(false);
            }, 1000);
        }
    }, [activeStep]);

    const closeModal = () => {
        setShowModal(false);
    };

    useEffect(() => {
        if (activeStep === 12) {
            setShowModal1(true);

            // Automatically close the modal after 3 seconds
            setTimeout(() => {
                setShowModal1(false);
            }, 1000);
        }
    }, [activeStep]);

    const closeModal1 = () => {
        setShowModal1(false);
    };

    useEffect(() => {
        if (activeStep === 13) {
            setShowModal2(true);

            // Automatically close the modal after 3 seconds
            setTimeout(() => {
                setShowModal2(false);
            }, 1000);
        }
    }, [activeStep]);

    const closeModal2 = () => {
        setShowModal2(false);
    };

    // useEffect(() => {
    //     if (activeStep === 18) {
    //         setShowModal3(true);

    //         // Automatically close the modal after 3 seconds
    //         setTimeout(() => {
    //             console.log('abc', dynamicModalCount)
    //             setDynamicModalCount(prev => prev + 1);
    //             if (dynamicModalCount > 2) {
    //                 setShowModal3(false);
    //                 setDynamicModalCount(0);
    //             }
    //         }, 3000);
    //     }
    // }, [activeStep]);


    // useEffect(() => {
    //     if (showDynamicModal) {
    //         console.log("dsadsa")
    //         setShowModal3(true);

    //         // Automatically close the modal after 3 seconds
    //         // setTimeout(() => {
    //         //     console.log('abc', dynamicModalCount)
    //         //     if (dynamicModalCount > 3) {
    //         //         setShowModal3(false);
    //         //         setDynamicModalCount(0);
    //         //     }
    //         //     setDynamicModalCount(prev => prev + 1);
    //         // }, 3000);

    //         setTimeout(() => {
    //             console.log('abc', dynamicModalCount)
    //             changeModalContent()
    //         }, 3000);
    //     }
    // }, [showDynamicModal]);

    useEffect(() => {
        if (showDynamicModal) {
            setShowModal3(true);

            // Automatically close the modal after 3 seconds
            // setTimeout(() => {
            //     console.log('abc', dynamicModalCount)
            //     if (dynamicModalCount > 3) {
            //         setShowModal3(false);
            //         setDynamicModalCount(0);
            //     }
            //     setDynamicModalCount(prev => prev + 1);
            // }, 3000);

            setTimeout(() => {
                console.log('abc', dynamicModalCount)
                changeModalContent()
            }, 3000);
        }
    }, [showDynamicModal]);

    const closeModal3 = () => {
        setShowModal3(false);
    };

    useEffect(() => {
        // console.log("final", showModal3)
        if (showDynamicModal) {
            setTimeout(() => {
                clearInterval(interval);
                setDynamicNumberCount(100)
            }, 8800)

            var interval = setInterval(doStuff, 90); // 2000 ms = start after 2sec 

            function doStuff() {
                console.log("doStuff", dynamicModalCount)
                setDynamicNumberCount(prev => prev + 1)
            }
        }



    }, [showDynamicModal]);


    const theme = useTheme();
    // Calculate the progress percentage
    const progressPercentage = (activeStep / maxSteps) * 100;

    return (
        <>
            <Header />

            <section className="quizsec">
                <div className="container-1600">
                    <div className="quizcontent">

                        <Box sx={{ flexGrow: 1 }} className="box-bg-white">
                            <div className="quizspan"></div>
                            <div className="quizprogress text-center">
                                <h2>
                                    Your Quiz is {`${progressPercentage.toFixed(0)}%`} Completed
                                </h2>
                            </div>
                            <Paper
                                square
                                elevation={0}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    height: 50,
                                    pl: 2,
                                    bgcolor: "background.default",
                                }}
                            >
                                <div className="progressbar">
                                    <span style={{ width: `${progressPercentage}%` }}>
                                        {" "}
                                        <i>{`${progressPercentage.toFixed(0)}`}</i>
                                    </span>
                                </div>
                            </Paper>

                            <div className="titleparaquiz text-center">
                                <Typography>{steps[activeStep].title}</Typography>

                                <Typography>{steps[activeStep].discription}</Typography>
                                <Typography>{steps[activeStep].label}</Typography>
                            </div>
                            <Box sx={{ width: "100%", p: 2 }}>{steps[activeStep].Links}</Box>

                            <Box sx={{ width: "100%", p: 2 }}>{steps[activeStep].btn}</Box>

                            <MobileStepper
                                variant="text"

                                position="static"

                                nextButton={
                                    showNoGoalQuiz ?
                                        <Button
                                            className="next-back"
                                            size="small"
                                            onClick={() => handleNext()}
                                            disabled={savedData[allKeys[activeStep]] ? false : true}
                                        >
                                            {isLastStep ? "Finish" : "Next"}

                                        </Button>
                                        : ""
                                }
                                backButton={
                                    <Button
                                        className="next-back"
                                        size="small"
                                        onClick={handleBack}
                                        disabled={activeStep === 0}
                                    >

                                        Back
                                    </Button>
                                }
                            />

                            <Modal
                                className="quizmodal"
                                show={showModal}
                                onHide={closeModal}
                                backdrop="static"
                                keyboard={false}
                                centered
                            >
                                <Modal.Body>
                                    <h1>
                                        And now let's talk about what’s <br />
                                        bothering you right now
                                    </h1>
                                    <div
                                        className="progressbar"
                                        style={{ width: "30%", margin: "0 auto" }}
                                    >
                                        <span style={{ width: `30%` }}></span>
                                    </div>
                                </Modal.Body>
                            </Modal>

                            <Modal
                                className="quizmodaltwo"
                                show={showModal1}
                                onHide={closeModal1}
                                backdrop="static"
                                keyboard={false}
                                centered
                            >
                                <Modal.Body>
                                    <div className="datasavage">
                                        <h1>Your data is safe</h1>
                                        <div className="d-flex align-items-center">
                                            <p>
                                                We store your data anonymously and never transfer it to
                                                other companies.{" "}
                                            </p>

                                            <img src="https://solidificatiosolution.s3.ap-southeast-2.amazonaws.com/imgs/datasaveimg.png" />
                                        </div>
                                    </div>
                                </Modal.Body>
                            </Modal>

                            <Modal
                                className="quizmodal"
                                show={showModal2}
                                onHide={closeModal2}
                                backdrop="static"
                                keyboard={false}
                                centered
                            >
                                <Modal.Body>
                                    <h1>
                                        And finally, a few questions about sleep, memory and
                                        attention
                                    </h1>
                                    <div
                                        className="progressbar"
                                        style={{ width: "30%", margin: "0 auto" }}
                                    >
                                        <span style={{ width: `30%` }}></span>
                                    </div>
                                </Modal.Body>
                            </Modal>

                            <Modal
                                className="quizmodal"
                                show={showModal3}
                                onHide={closeModal3}
                                backdrop="static"
                                keyboard={false}
                                centered
                            >
                                <Modal.Body className="nowtalkendmod">
                                    <h1>
                                        Analyzing Your Profile
                                    </h1>
                                    <div
                                        className="progressbar"
                                        style={{ width: '60%', margin: "0 auto" }}
                                    >
                                        <span className="customKeyFrame"></span>
                                    </div>
                                    <h3>{dynamicNumberCount}%</h3>
                                    {dynamicModalCount == 0
                                        ?
                                        <>
                                            <img src="https://solidificatiosolution.s3.ap-southeast-2.amazonaws.com/imgs/monitor.png" />
                                            <div className="mt-5 nowtalkend">
                                                <h4>
                                                    Everything in one place
                                                </h4>
                                                <p>
                                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                                                    incididunt ut labore et dolore magna aliqua.
                                                </p>
                                            </div>
                                        </>
                                        : dynamicModalCount == 1 ?
                                            <>
                                                <img src="https://solidificatiosolution.s3.ap-southeast-2.amazonaws.com/imgs/medical-checkup.png" />
                                                <div className="mt-5 nowtalkend">
                                                    <h4>
                                                        See the whole picture
                                                    </h4>
                                                    <p>
                                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                                                        incididunt ut labore et dolore magna aliqua.
                                                    </p>
                                                </div>
                                            </>
                                            :
                                            <>
                                                <img src="https://solidificatiosolution.s3.ap-southeast-2.amazonaws.com/imgs/medical-report.png" />
                                                <div className="mt-5 nowtalkend">
                                                    <h4>
                                                        Help your doctor make the right call
                                                    </h4>
                                                    <p>
                                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                                                        incididunt ut labore et dolore magna aliqua.
                                                    </p>
                                                </div>
                                            </>
                                    }

                                </Modal.Body>
                            </Modal>



                        </Box>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default Quiz;
