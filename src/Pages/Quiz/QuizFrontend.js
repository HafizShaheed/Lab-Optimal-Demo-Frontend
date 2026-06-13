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
    const location = useLocation()
    const navigate = useNavigate()
    console.log("location>>>", location)


    // modal bootstrap
    const [activeStep, setActiveStep] = useState(location.state?.quizStep ? location.state?.quizStep : 0);
    console.log("activeStep>>>", activeStep)
    const [showModal, setShowModal] = useState(false);
    const [showModal1, setShowModal1] = useState(false);
    const [showModal2, setShowModal2] = useState(false);
    const [showModal3, setShowModal3] = useState(false);

    const [dynamicModalCount, setDynamicModalCount] = useState(0);
    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };


    const goToRecommendation = () => {
        console.log("goToRecommendation>>>", activeStep)
        navigate('/RecomendedTest', { state: { quizStep: activeStep } })
    }

    const steps = [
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            id="Sometimes"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Sometimes">
                            Sometimes
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Often"
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            id="Diabetes"
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            id="Insomnia"
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            id="UC"
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            id="disorder"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="disorder">
                            Autoimmune disorder
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Cancer"
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            id="disorder"
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            id="Cancer"
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Chrons">
                            Chrons disaese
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            id="disorder"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="disorder">
                            Autoimmune disorder
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Cancer"
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            id="disorder"
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            id="Heart"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Heart">
                            Heart Attack
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="above"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="above">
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            id="urination"
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            id="Noneoftheabove"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Noneoftheabove">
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
                            id="Excessive"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Excessive">
                            Excessive Sweating
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Increased"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Increased">
                            Increased Heart Rate
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Decrease"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Decrease">
                            Decrease in weight
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="dryness"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="dryness">
                            Severe dryness of the skin
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="lifeless"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="lifeless">
                            Dull lifeless hair and hair loss
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Swelling"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Swelling">
                            Swelling of the face and fingers
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Irregular"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Irregular">
                            Irregular periods
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Trembling"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Trembling">
                            Trembling fingers or twitching
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="gain"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="gain">
                            Excess weight gain
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Cravings"
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            id="Noneoftheabove"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Noneoftheabove">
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
                            id="Excessive"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Excessive">
                            Frequent Headaches
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Increased"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Increased">
                            Weakness
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Decrease"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Decrease">
                            Anxiety
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="dryness"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="dryness">
                            Shredding hair or peeling nails
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="lifeless"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="lifeless">
                            Recurrent thrush/herpes
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Swelling"
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            value="FRIEND_OR_FAMILY_MEMBER"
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
                            id="Excessive"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Excessive">
                            {" "}
                            5 hours
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Increased"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Increased">
                            5-7 Hours
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Decrease"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Decrease">
                            8-9 Hours
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="dryness"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="dryness">
                            9-10 Hours
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="lifeless"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="lifeless">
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
                            id="Excessive"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Excessive">
                            {" "}
                            Never
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Increased"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Increased">
                            Seldomly
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Decrease"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Decrease">
                            Quite Often
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="dryness"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="dryness">
                            Very often
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="lifeless"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="lifeless">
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
                            id="Excessive"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Excessive">
                            {" "}
                            Never
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Increased"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Increased">
                            Seldomly
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Decrease"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Decrease">
                            Quite Often
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="dryness"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="dryness">
                            Very often
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="lifeless"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="lifeless">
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
                            id="Excessive"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Excessive">
                            {" "}
                            Never
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Increased"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Increased">
                            Seldomly
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Decrease"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Decrease">
                            Quite Often
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="dryness"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="dryness">
                            Very often
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="lifeless"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="lifeless">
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
                            id="Excessive"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Excessive">
                            {" "}
                            Ankylosing Spondylitis
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Increased"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Increased">
                            Anemia
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="Decrease"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="Decrease">
                            Testosterone levels
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="dryness"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="dryness">
                            Oestrogen levels
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="lifeless"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="lifeless">
                            Hair loss
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="lifeless"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="lifeless">
                            Kidney Conditions
                        </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="lifeless"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="lifeless">
                            Allergies
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            className="btn-check"
                            name="referralSource"
                            id="lifeless"
                            value="FRIEND_OR_FAMILY_MEMBER"
                        />
                        <label className="btn btn-outline-primary" htmlFor="lifeless">
                            Sexually transmitted infections
                        </label>
                    </div>
                </div>
            ),
        },
        // ... other steps
    ];
    const maxSteps = steps.length; // Assuming steps is defined somewhere in your code
    // Define isLastStep based on activeStep and maxSteps
    const isLastStep = activeStep === maxSteps - 1;

    useEffect(() => {
        if (activeStep === 8) {
            setShowModal(true);

            // Automatically close the modal after 3 seconds
            setTimeout(() => {
                setShowModal(false);
            }, 4300);
        }
    }, [activeStep]);

    const closeModal = () => {
        setShowModal(false);
    };

    useEffect(() => {
        if (activeStep === 11) {
            setShowModal1(true);

            // Automatically close the modal after 3 seconds
            setTimeout(() => {
                setShowModal1(false);
            }, 4300);
        }
    }, [activeStep]);

    const closeModal1 = () => {
        setShowModal1(false);
    };

    useEffect(() => {
        if (activeStep === 12) {
            setShowModal2(true);

            // Automatically close the modal after 3 seconds
            setTimeout(() => {
                setShowModal2(false);
            }, 4300);
        }
    }, [activeStep]);

    const closeModal2 = () => {
        setShowModal2(false);
    };

    useEffect(() => {
        if (activeStep === 17) {
            setShowModal3(true);

            // Automatically close the modal after 3 seconds
            setTimeout(() => {
                console.log('abc', dynamicModalCount)
                setDynamicModalCount(prev => prev + 1);
                if (dynamicModalCount > 2) {
                    setShowModal3(false);
                    setDynamicModalCount(0);
                }
            }, 3000);
        }
    }, [activeStep]);

    const closeModal3 = () => {
        setShowModal3(false);
    };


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
                                steps={maxSteps}
                                position="static"
                                activeStep={activeStep}
                                nextButton={
                                    <Button
                                        className="next-back"
                                        size="small"
                                        onClick={handleNext}
                                        disabled={activeStep === maxSteps - 0}
                                    >
                                        {isLastStep ? "Finish" : "Next"}

                                    </Button>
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
                                        <span style={{ width: dynamicModalCount == 0 ? '30%' : dynamicModalCount == 1 ? '60%' : '100%' }}></span>
                                    </div>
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
