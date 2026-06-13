import React, { useState, useEffect } from "react";
import Sidebar from "../Components/Sidebar";
import Header from "../Components/Header/Header";
import { useLocation, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import useFetch from "../APIs/Get";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import { getCookie } from "../assets/helpers/Helpers";
import forwardicon from "../assets/images/forwardicon.png";

function AddBiomarker() {
  const [addBiomarker, setAddBiomarker] = useState({
    name: "",
    unitId: "",
    description: "",
    male_desc: "",
    female_desc: "",
    deviation: "",
    test_Testosterone: "",
    specialist: "",
    recommendation: "",
    methods_Increase: "",
    methods_Decrease: "",
    references: "",
    long_descriptions: "",
    children_Male_References: { min: '', max: '' },
    children_Female_References: { min: "", max: "" },
    children_Male_Optimal: { min: "", max: "" },
    children_Female_Optimal: { min: "", max: "" },
    adult_Male_References: { min: "", max: "" },
    adult_Female_References: { min: "", max: "" },
    adult_Male_Optimal: { min: "", max: "" },
    adult_Female_Optimal: { min: "", max: "" },
    elder_Male_References: { min: "", max: "" },
    elder_Female_References: { min: "", max: "" },
    elder_Male_Optimal: { min: "", max: "" },
    elder_Female_Optimal: { min: "", max: "" },
  });
  const [status, setStatus] = useState(false);
  const token = getCookie();
  const location = useLocation();
  const navigate = useNavigate();
  const [popupMessage, setPopupMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [isChecked, setIsChecked] = useState();
  const [mainHeading, setMainHeading] = useState("Add");
  const [dynamicEndpoint, setDynamicEndpoint] = useState("/add");

  const BiomarkerName = (values) => {
    if (values.length >= 32) {
      return;
    }

    setAddBiomarker({ ...addBiomarker, name: values });
  };

  const BiomarkerUnitId = (values) => {
    if (values === "") {
      return;
    }
    setAddBiomarker({ ...addBiomarker, unitId: values });
  };
  const BiomarkerDescription = (values) => {
    if (values.length >= 500) {
      return;
    }
    setAddBiomarker({ ...addBiomarker, description: values });
  };
  const BiomarkerMale_desc = (values) => {
    if (values.length >= 500) {
      return;
    }
    setAddBiomarker({ ...addBiomarker, male_desc: values });
  };

  const BiomarkerFemale_desc = (values) => {
    if (values.length >= 500) {
      return;
    }
    setAddBiomarker({ ...addBiomarker, female_desc: values });
  };

  const long_desc = (values) => {
    if (values.length >= 500) {
      return;
    }
    setAddBiomarker({ ...addBiomarker, long_descriptions: values });
  };



  const BiomarkerDeviation = (values) => {
    if (values.length >= 100) {
      return;
    }
    setAddBiomarker({ ...addBiomarker, deviation: values });
  };
  const BiomarkerTest_Testosterone = (values) => {
    if (values.length >= 100) {
      return;
    }
    setAddBiomarker({ ...addBiomarker, test_Testosterone: values });
  };
  const BiomarkerSpecialist = (values) => {
    if (values.length >= 100) {
      return;
    }
    setAddBiomarker({ ...addBiomarker, specialist: values });
  };
  const BiomarkerRecommendation = (values) => {
    if (values.length >= 100) {
      return;
    }
    setAddBiomarker({ ...addBiomarker, recommendation: values });
  };
  const BiomarkerMethods_Increase = (values) => {
    if (values.length >= 100) {
      return;
    }
    setAddBiomarker({ ...addBiomarker, methods_Increase: values });
  };
  const BiomarkerMethods_Decrease = (values) => {
    if (values.length >= 100) {
      return;
    }
    setAddBiomarker({ ...addBiomarker, methods_Decrease: values });
  };
  const BiomarkerReferences = (values) => {
    if (values.length >= 100) {
      return;
    }
    setAddBiomarker({ ...addBiomarker, references: values });
  };

  const BiomarkerChildren_Male_References = (min, max) => {
    setAddBiomarker((prevAddBiomarker) => ({
      ...prevAddBiomarker,
      children_Male_References: {
        min: min,
        max: max,
      },
    }));
  };

  const handleMinChangeChildren_Male_References = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerChildren_Male_References(value, addBiomarker.children_Male_References.max);
    }
  };

  const handleMaxChangeChildren_Male_References = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerChildren_Male_References(addBiomarker.children_Male_References.min, value);
    }
  };


  const BiomarkerChildren_Female_References = (min, max) => {
    setAddBiomarker((prevAddBiomarker) => ({
      ...prevAddBiomarker,
      children_Female_References: {
        min: min,
        max: max,
      },
    }));
  };

  const handleMinChangeChildren_Female_References = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerChildren_Female_References(value, addBiomarker.children_Female_References.max);
    }
  };

  const handleMaxChangeChildren_Female_References = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerChildren_Female_References(addBiomarker.children_Female_References.min, value);
    }
  };

  const BiomarkerChildren_Male_Optimal = (min, max) => {
    setAddBiomarker((prevAddBiomarker) => ({
      ...prevAddBiomarker,
      children_Male_Optimal: {
        min: min,
        max: max,
      },
    }));
  };

  const handleMinChangeChildren_Male_Optimal = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerChildren_Male_Optimal(value, addBiomarker.children_Male_Optimal.max);
    }
  };

  const handleMaxChangeChildren_Male_Optimal = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerChildren_Male_Optimal(addBiomarker.children_Male_Optimal.min, value);
    }
  };
  const BiomarkerChildren_Female_Optimal = (min, max) => {
    setAddBiomarker((prevAddBiomarker) => ({
      ...prevAddBiomarker,
      children_Female_Optimal: {
        min: min,
        max: max,
      },
    }));
  };

  const handleMinChangeChildren_Female_Optimal = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerChildren_Female_Optimal(value, addBiomarker.children_Female_Optimal.max);
    }
  };

  const handleMaxChangeChildren_Female_Optimal = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerChildren_Female_Optimal(addBiomarker.children_Female_Optimal.min, value);
    }
  };

  const BiomarkerAdult_Male_References = (min, max) => {
    setAddBiomarker((prevAddBiomarker) => ({
      ...prevAddBiomarker,
      adult_Male_References: {
        min: min,
        max: max,
      },
    }));
  };


  const handleMinChangeAdult_Male_References = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerAdult_Male_References(value, addBiomarker.adult_Male_References.max);
    }
  };

  const handleMaxChangeAdult_Male_References = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerAdult_Male_References(addBiomarker.adult_Male_References.min, value);
    }
  };

  const BiomarkerAdult_Female_References = (min, max) => {
    setAddBiomarker((prevAddBiomarker) => ({
      ...prevAddBiomarker,
      adult_Female_References: {
        min: min,
        max: max,
      },
    }));
  };

  const handleMinChangeAdult_Female_References = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerAdult_Female_References(value, addBiomarker.adult_Female_References.max);
    }
  };

  const handleMaxChangeAdult_Female_References = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerAdult_Female_References(addBiomarker.adult_Female_References.min, value);
    }
  };

  const BiomarkerAdult_Male_Optimal = (min, max) => {
    setAddBiomarker((prevAddBiomarker) => ({
      ...prevAddBiomarker,
      adult_Male_Optimal: {
        min: min,
        max: max,
      },
    }));
  };

  const handleMinChangeAdult_Male_Optimal = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerAdult_Male_Optimal(value, addBiomarker.adult_Male_Optimal.max);
    }
  };

  const handleMaxChangeAdult_Male_Optimal = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerAdult_Male_Optimal(addBiomarker.adult_Male_Optimal.min, value);
    }
  };

  const BiomarkerAdult_Female_Optimal = (min, max) => {
    setAddBiomarker((prevAddBiomarker) => ({
      ...prevAddBiomarker,
      adult_Female_Optimal: {
        min: min,
        max: max,
      },
    }));
  };

  const handleMinChangeAdult_Female_Optimal = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerAdult_Female_Optimal(value, addBiomarker.adult_Female_Optimal.max);
    }
  };

  const handleMaxChangeAdult_Female_Optimal = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerAdult_Female_Optimal(addBiomarker.adult_Female_Optimal.min, value);
    }
  };

  const BiomarkerElder_Male_References = (min, max) => {
    setAddBiomarker((prevAddBiomarker) => ({
      ...prevAddBiomarker,
      elder_Male_References: {
        min: min,
        max: max,
      },
    }));
  };

  const handleMinChangeElder_Male_References = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerElder_Male_References(value, addBiomarker.elder_Male_References.max);
    }
  };

  const handleMaxChangeElder_Male_References = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerElder_Male_References(addBiomarker.elder_Male_References.min, value);
    }
  };

  const BiomarkerElder_Female_References = (min, max) => {
    setAddBiomarker((prevAddBiomarker) => ({
      ...prevAddBiomarker,
      elder_Female_References: {
        min: min,
        max: max,
      },
    }));
  };

  const handleMinChangeElder_Female_References = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerElder_Female_References(value, addBiomarker.elder_Female_References.max);
    }
  };

  const handleMaxChangeElder_Female_References = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerElder_Female_References(addBiomarker.elder_Female_References.min, value);
    }
  };

  const BiomarkerElder_Male_Optimal = (min, max) => {
    setAddBiomarker((prevAddBiomarker) => ({
      ...prevAddBiomarker,
      elder_Male_Optimal: {
        min: min,
        max: max,
      },
    }));
  };

  const handleMinChangeElder_Male_Optimal = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerElder_Male_Optimal(value, addBiomarker.elder_Male_Optimal.max);
    }
  };

  const handleMaxChangeElder_Male_Optimal = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerElder_Male_Optimal(addBiomarker.elder_Male_Optimal.min, value);
    }
  };

  const BiomarkerElder_Female_Optimal = (min, max) => {
    setAddBiomarker((prevAddBiomarker) => ({
      ...prevAddBiomarker,
      elder_Female_Optimal: {
        min: min,
        max: max,
      },
    }));
  };

  const handleMinChangeElder_Female_Optimal = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerElder_Female_Optimal(value, addBiomarker.elder_Female_Optimal.max);
    }
  };

  const handleMaxChangeElder_Female_Optimal = (e) => {
    const value = e.target.value;
    if (/^-?\d*\.?\d*$/.test(value)) {
      BiomarkerElder_Female_Optimal(addBiomarker.elder_Female_Optimal.min, value);
    }
  };

  const { data } = useFetch(
    `${process.env.REACT_APP_BASE_URL}/biomarker/getUnits`
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (
        !addBiomarker.description &&
        !addBiomarker.male_desc &&
        !addBiomarker.female_desc
      ) {
        setPopupMessage(
          "Please enter at least one of the fields (Description, Male Description, Female Description)."
        );
        setStatus(false);
        setLoading(true);

        return;
      }


      if (!addBiomarker.name) {
        setPopupMessage("Please enter a Name.");
        setStatus(false);
        setLoading(true);
        return;
      } else if (!addBiomarker.unitId) {
        setPopupMessage("Please enter Measuring.");
        setStatus(false);
        setLoading(true);
        return;
      }
      //  else if (!addBiomarker.deviation) {
      //   setPopupMessage("Please enter Deviation.");
      //   setStatus(false);
      //   setLoading(true);
      //   return;
      // } else if (!addBiomarker.test_Testosterone) {
      //   setPopupMessage("Please enter Test Testosterone.");
      //   setStatus(false);
      //   setLoading(true);
      //   return;
      // } else if (!addBiomarker.specialist) {
      //   setPopupMessage("Please enter Specialist.");
      //   setStatus(false);
      //   setLoading(true);
      //   return;
      // } else if (!addBiomarker.recommendation) {
      //   setPopupMessage("Please enter any Recommendation.");
      //   setStatus(false);
      //   setLoading(true);
      //   return;
      // } else if (!addBiomarker.methods_Increase) {
      //   setPopupMessage("Please enter Methods Increase.");
      //   setStatus(false);
      //   setLoading(true);
      //   return;
      // } else if (!addBiomarker.methods_Decrease) {
      //   setPopupMessage("Please enter Methods Decrease.");
      //   setStatus(false);
      //   setLoading(true);
      //   return;
      // } else if (!addBiomarker.references) {
      //   setPopupMessage("Please enter References.");
      //   setStatus(false);
      //   setLoading(true);
      //   return;
      // } 
      else if (parseFloat(addBiomarker.children_Male_References.min) > parseFloat(addBiomarker.children_Male_References.max) || isNaN(addBiomarker.children_Male_References.min) || isNaN(addBiomarker.children_Male_References.max) || addBiomarker.children_Male_References.min == '' && addBiomarker.children_Male_References.max == '' || addBiomarker.children_Male_References.min === null || addBiomarker.children_Male_References.max === null) {
        setPopupMessage("Min value cannot be greater than Max value for the Male Reference 0 to 18");
        setStatus(false);
        setLoading(true);
        return;
      } else if (parseFloat(addBiomarker.children_Female_References.min) > parseFloat(addBiomarker.children_Female_References.max) || isNaN(addBiomarker.children_Female_References.min) || isNaN(addBiomarker.children_Female_References.max) || addBiomarker.children_Female_References.min == '' && addBiomarker.children_Female_References.max == '' || addBiomarker.children_Female_References.min === null || addBiomarker.children_Female_References.max === null) {
        setPopupMessage("Min value cannot be greater than Max value for the Female Reference 0 to 18");
        setStatus(false);
        setLoading(true);
        return;
      } else if (parseFloat(addBiomarker.children_Male_Optimal.min) > parseFloat(addBiomarker.children_Male_Optimal.max) || isNaN(addBiomarker.children_Male_Optimal.min) || isNaN(addBiomarker.children_Male_Optimal.max) || addBiomarker.children_Male_Optimal.min == '' && addBiomarker.children_Male_Optimal.max == '' || addBiomarker.children_Male_Optimal.min === null || addBiomarker.children_Male_Optimal.max === null) {
        setPopupMessage("Min value cannot be greater than Max value for the Male Optimal 0 to 18");
        setStatus(false);
        setLoading(true);
        return;
      } else if (parseFloat(addBiomarker.children_Female_Optimal.min) > parseFloat(addBiomarker.children_Female_Optimal.max) || isNaN(addBiomarker.children_Female_Optimal.min) || isNaN(addBiomarker.children_Female_Optimal.max) || addBiomarker.children_Female_Optimal.min == '' && addBiomarker.children_Female_Optimal.max == '' || addBiomarker.children_Female_Optimal.min === null || addBiomarker.children_Female_Optimal.max === null) {
        setPopupMessage("Min value cannot be greater than Max value for the Female Optimal 0 to 18");
        setStatus(false);
        setLoading(true);
        return;
      } else if (parseFloat(addBiomarker.adult_Male_References.min) > parseFloat(addBiomarker.adult_Male_References.max) || isNaN(addBiomarker.adult_Male_References.min) || isNaN(addBiomarker.adult_Male_References.max) || addBiomarker.adult_Male_References.min == '' && addBiomarker.adult_Male_References.max == '' || addBiomarker.adult_Male_References.min === null || addBiomarker.adult_Male_References.max === null) {
        setPopupMessage("Min value cannot be greater than Max value for the Male Reference 19 to 49");
        setStatus(false);
        setLoading(true);
        return;
      } else if (parseFloat(addBiomarker.adult_Female_References.min) > parseFloat(addBiomarker.adult_Female_References.max) || isNaN(addBiomarker.adult_Female_References.min) || isNaN(addBiomarker.adult_Female_References.max) || addBiomarker.adult_Female_References.min == '' && addBiomarker.adult_Female_References.max == '' || addBiomarker.adult_Female_References.min === null || addBiomarker.adult_Female_References.max === null) {
        setPopupMessage("Min value cannot be greater than Max value for the Female Reference 19 to 49");
        setStatus(false);
        setLoading(true);
        return;
      } else if (parseFloat(addBiomarker.adult_Male_Optimal.min) > parseFloat(addBiomarker.adult_Male_Optimal.max) || isNaN(addBiomarker.adult_Male_Optimal.min) || isNaN(addBiomarker.adult_Male_Optimal.max) || addBiomarker.adult_Male_Optimal.min == '' && addBiomarker.adult_Male_Optimal.max == '' || addBiomarker.adult_Male_Optimal.min === null || addBiomarker.adult_Male_Optimal.max === null) {
        setPopupMessage("Min value cannot be greater than Max value for the Male Optimal 19 to 49");
        setStatus(false);
        setLoading(true);
        return;
      } else if (parseFloat(addBiomarker.adult_Female_Optimal.min) > parseFloat(addBiomarker.adult_Female_Optimal.max) || isNaN(addBiomarker.adult_Female_Optimal.min) || isNaN(addBiomarker.adult_Female_Optimal.max) || addBiomarker.adult_Female_Optimal.min == '' && addBiomarker.adult_Female_Optimal.max == '' || addBiomarker.adult_Female_Optimal.min === null || addBiomarker.adult_Female_Optimal.max === null) {
        setPopupMessage("Min value cannot be greater than Max value for the Female Optimal 19 to 49");
        setStatus(false);
        setLoading(true);
        return;
      } else if (parseFloat(addBiomarker.elder_Male_References.min) > parseFloat(addBiomarker.elder_Male_References.max) || isNaN(addBiomarker.elder_Male_References.min) || isNaN(addBiomarker.elder_Male_References.max) || addBiomarker.elder_Male_References.min == '' && addBiomarker.elder_Male_References.max == '' || addBiomarker.elder_Male_References.min === null || addBiomarker.elder_Male_References.max === null) {
        setPopupMessage("Min value cannot be greater than Max value for the Male References 50+");
        setStatus(false);
        setLoading(true);
        return;
      } else if (parseFloat(addBiomarker.elder_Female_References.min) > parseFloat(addBiomarker.elder_Female_References.max) || isNaN(addBiomarker.elder_Female_References.min) || isNaN(addBiomarker.elder_Female_References.max) || addBiomarker.elder_Female_References.min == '' && addBiomarker.elder_Female_References.max == '' || addBiomarker.elder_Female_References.min === null || addBiomarker.elder_Female_References.max === null) {
        setPopupMessage("Min value cannot be greater than Max value for the Female References 50+");
        setStatus(false);
        setLoading(true);
        return;
      } else if (parseFloat(addBiomarker.elder_Male_Optimal.min) > parseFloat(addBiomarker.elder_Male_Optimal.max) || isNaN(addBiomarker.elder_Male_Optimal.min) || isNaN(addBiomarker.elder_Male_Optimal.max) || addBiomarker.elder_Male_Optimal.min == '' && addBiomarker.elder_Male_Optimal.max == '' || addBiomarker.elder_Male_Optimal.min === null || addBiomarker.elder_Male_Optimal.max === null) {
        setPopupMessage("Min value cannot be greater than Max value for the Male Optimal 50+");
        setStatus(false);
        setLoading(true);
        return;
      } else if (parseFloat(addBiomarker.elder_Female_Optimal.min) > parseFloat(addBiomarker.elder_Female_Optimal.max) || isNaN(addBiomarker.elder_Female_Optimal.min) || isNaN(addBiomarker.elder_Female_Optimal.max) || addBiomarker.elder_Female_Optimal.min == '' && addBiomarker.elder_Female_Optimal.max == '' || addBiomarker.elder_Female_Optimal.min === null || addBiomarker.elder_Female_Optimal.max === null) {
        setPopupMessage("Min value cannot be greater than Max value for the Female Optimal 50+");
        setStatus(false);
        setLoading(true);
        return;
      } else {
        // return false;
        try {
          await axios.post(
            `${process.env.REACT_APP_BASE_URL}/biomarker` + dynamicEndpoint,
            {
              name: addBiomarker?.name?.trim(),
              unitId: addBiomarker.unitId,
              description: addBiomarker.description?.trim(),
              male_desc: addBiomarker.male_desc?.trim(),
              female_desc: addBiomarker.female_desc?.trim(),
              deviation: addBiomarker.deviation?.trim(),
              test_Testosterone: addBiomarker.test_Testosterone?.trim(),
              specialist: addBiomarker.specialist?.trim(),
              recommendation: addBiomarker.recommendation?.trim(),
              methods_Increase: addBiomarker.methods_Increase?.trim(),
              methods_Decrease: addBiomarker.methods_Decrease?.trim(),
              references: addBiomarker.references?.trim(),
              long_descriptions: addBiomarker.long_descriptions?.trim(),
              children_Male_References: JSON.stringify(
                addBiomarker.children_Male_References
              ),
              children_Female_References: JSON.stringify(
                addBiomarker.children_Female_References
              ),
              children_Male_Optimal: JSON.stringify(
                addBiomarker.children_Male_Optimal
              ),
              children_Female_Optimal: JSON.stringify(
                addBiomarker.children_Female_Optimal
              ),
              adult_Male_References: JSON.stringify(
                addBiomarker.adult_Male_References
              ),
              adult_Female_References: JSON.stringify(
                addBiomarker.adult_Female_References
              ),
              adult_Male_Optimal: JSON.stringify(
                addBiomarker.adult_Male_Optimal
              ),
              adult_Female_Optimal: JSON.stringify(
                addBiomarker.adult_Female_Optimal
              ),
              elder_Male_References: JSON.stringify(
                addBiomarker.elder_Male_References
              ),
              elder_Female_References: JSON.stringify(
                addBiomarker.elder_Female_References
              ),
              elder_Male_Optimal: JSON.stringify(
                addBiomarker.elder_Male_Optimal
              ),
              elder_Female_Optimal: JSON.stringify(
                addBiomarker.elder_Female_Optimal
              ),
            },
            {
              headers: {
                Authorization: `${token}`,
                "Content-Type": "application/json",
              },
            }
          );

          setPopupMessage("Form submitted successfully!");
          setStatus(true);
          setLoading(true);

          setTimeout(() => {
            setAddBiomarker({
              name: "",
              unitId: "",
              description: "",
              male_desc: "",
              female_desc: "",
              deviation: "",
              test_Testosterone: "",
              specialist: "",
              recommendation: "",
              methods_Increase: "",
              methods_Decrease: "",
              references: "",
              long_descriptions: "",
              children_Male_References: { min: "", max: "" },
              children_Female_References: { min: "", max: "" },
              children_Male_Optimal: { min: "", max: "" },
              children_Female_Optimal: { min: "", max: "" },
              adult_Male_References: { min: "", max: "" },
              adult_Female_References: { min: "", max: "" },
              adult_Male_Optimal: { min: "", max: "" },
              adult_Female_Optimal: { min: "", max: "" },
              elder_Male_References: { min: "", max: "" },
              elder_Female_References: { min: "", max: "" },
              elder_Male_Optimal: { min: "", max: "" },
              elder_Female_Optimal: { min: "", max: "" },
            });
            navigate("/Biomarkers");
          }, 800);
        } catch (error) {
          console.log("err", error)

          if (error?.response?.status == 400 || error?.response?.data?.err?.name) {
            setPopupMessage("This biomarker name already exist!");
            setLoading(true);
            return;
          }

          if (error?.response) {
            setPopupMessage(`Server error: ${error?.message}`);
          } else if (error?.request) {
            setPopupMessage("No response from the server");
          } else {
            setPopupMessage("An error occurred while making the request");
          }

          setStatus(false);
          setLoading(true);
        }
      }
    } catch (err) {
      console.log("err", err)

      setPopupMessage(err?.message);
      setLoading(true);
    }
  };

  useEffect(() => {
    if (location.state) {
      const value = location.state;

      console.log(location.state);
      if (!value == "") {


        setMainHeading("Edit");


        setDynamicEndpoint("/edit/" + value.id);
        setAddBiomarker({
          name: value?.name,
          unitId: value?.unitId,
          description: value?.description,
          male_desc: value?.male_desc,
          female_desc: value?.female_desc,
          deviation: value?.deviation,
          test_Testosterone: value?.test_Testosterone,
          specialist: value?.specialist,
          recommendation: value?.recommendation,
          methods_Increase: value?.methods_Increase,
          methods_Decrease: value?.methods_Decrease,
          references: value?.references,
          long_descriptions: value?.long_descriptions,
          children_Male_References: JSON.parse(value?.children_Male_References),
          children_Female_References: JSON.parse(
            value?.children_Female_References
          ),
          children_Male_Optimal: JSON.parse(value?.children_Male_Optimal),
          children_Female_Optimal: JSON.parse(value?.children_Female_Optimal),
          adult_Male_References: JSON.parse(value?.adult_Male_References),
          adult_Female_References: JSON.parse(value?.adult_Female_References),
          adult_Male_Optimal: JSON.parse(value?.adult_Male_Optimal),
          adult_Female_Optimal: JSON.parse(value?.adult_Female_Optimal),
          elder_Male_References: JSON.parse(value?.elder_Male_References),
          elder_Female_References: JSON.parse(value?.elder_Female_References),
          elder_Male_Optimal: JSON.parse(value?.elder_Male_Optimal),
          elder_Female_Optimal: JSON.parse(value?.elder_Female_Optimal),
        });
        setIsChecked(value?.female_desc !== "" || value?.male_desc !== "" ? true : false)
      }
    }
  }, []);
  return (
    <div className="dashboards product-admin">
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side  equal-height equal-height-3 ">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h1 className="mean-admin-title m-0" style={{ fontWeight: "600" }}>
                {mainHeading} Biomarker
              </h1>

              <div className="icon-pr-fr align-items-center cust-gap">
                <Link to="/Biomarkers">
                  {" "}
                  <img src={forwardicon} alt="" />
                </Link>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-9">
                <form className="productadminform" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label> Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Name"
                      value={addBiomarker.name}
                      onChange={(e) => BiomarkerName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Measuring </label>
                    <select
                      className="mesurment"
                      value={addBiomarker.unitId}
                      onChange={(e) => BiomarkerUnitId(e.target.value)}
                      required
                    >
                      <option value="" disabled selected>
                        Measuring
                      </option>
                      {data &&
                        data?.data.map((data) => (
                          <option key={data.id} value={data.id}>
                            {data.unit}
                          </option>
                        ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Short Description</label>
                    <textarea
                      name=""
                      id=""
                      placeholder="Short Description"
                      value={addBiomarker.description}
                      onChange={(e) => BiomarkerDescription(e.target.value)}
                    ></textarea>
                  </div>
                  <div className="form-btn-check">
                    <input
                      type="checkbox"
                      value="1"
                      className="switch"
                      checked={isChecked}
                      onChange={() => setIsChecked(!isChecked)}
                    />
                    <label style={{ marginLeft: "10px" }}>
                      Gender specific Description{" "}
                    </label>
                  </div>
                  {isChecked && (
                    <React.Fragment>
                      <div className="form-group">
                        <label>Male Definition</label>
                        <textarea
                          name=""
                          id=""
                          placeholder="Male Definition"
                          value={addBiomarker.male_desc}
                          onChange={(e) => BiomarkerMale_desc(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Female Definition</label>
                        <textarea
                          name=""
                          id=""
                          placeholder="Female Definition"
                          value={addBiomarker.female_desc}
                          onChange={(e) => BiomarkerFemale_desc(e.target.value)}
                        />
                      </div>
                    </React.Fragment>
                  )}
                  <h4
                    className="mt-4 mb-4"
                    style={{ color: "var(--Slate)", fontWeight: "600" }}
                  >
                    Description
                  </h4>
                  <div className="form-group">
                    <label>
                      Long Description
                    </label>

                    <textarea
                      name=""
                      id=""
                      value={addBiomarker.long_descriptions}
                      onChange={(e) => long_desc(e.target.value)}
                      placeholder="Long Description"
                      style={{ height: "250px" }}
                    />
                  </div>
                  <div className="form-group">
                    <label>
                      Why do deviations occur and what does this mean?
                    </label>

                    <textarea
                      name=""
                      id=""
                      value={addBiomarker.deviation}
                      onChange={(e) => BiomarkerDeviation(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>How to test {`${addBiomarker.name}`}?</label>
                    <textarea

                      value={addBiomarker.test_Testosterone}
                      onChange={(e) =>
                        BiomarkerTest_Testosterone(e.target.value)
                      }

                    />
                  </div>
                  <div className="form-group">
                    <label>What specialist is required?</label>
                    <textarea

                      value={addBiomarker.specialist}
                      onChange={(e) => BiomarkerSpecialist(e.target.value)}

                    />
                  </div>
                  <div className="form-group">
                    <label>General recommendations</label>
                    <textarea
                      value={addBiomarker.recommendation}
                      onChange={(e) => BiomarkerRecommendation(e.target.value)}

                    />
                  </div>
                  <div className="form-group">
                    <label>Methods to increase</label>
                    <textarea
                      value={addBiomarker.methods_Increase}
                      onChange={(e) =>
                        BiomarkerMethods_Increase(e.target.value)
                      }

                    />
                  </div>
                  <div className="form-group">
                    <label>Methods to decrease</label>
                    <textarea
                      value={addBiomarker.methods_Decrease}
                      onChange={(e) =>
                        BiomarkerMethods_Decrease(e.target.value)
                      }

                    />
                  </div>
                  <div className="form-group">
                    <label>References</label>
                    <textarea
                      value={addBiomarker.references}
                      onChange={(e) => BiomarkerReferences(e.target.value)}

                    />
                  </div>

                  <div className="biomarker-table mt-5">
                    <div className="biomarkertbhead">
                      <ul>
                        <li>Group</li>
                        <li>Age</li>
                        <li>Reference </li>
                        <li>Optimal</li>
                      </ul>
                    </div>
                    {/* male  */}
                    <div className="biomarkertbhead">
                      <ul
                        style={{ background: "var(--white)", color: "black" }}
                      >
                        <li>Male</li>
                        <li>0-18</li>

                        <li className="d-flex gap-2 justify-content-center">
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.children_Male_References.min}
                            onChange={handleMinChangeChildren_Male_References}
                            placeholder="MIN"
                          />
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.children_Male_References.max}
                            onChange={handleMaxChangeChildren_Male_References}
                            placeholder="MAX"
                          />
                        </li>

                        <li className="d-flex gap-2 justify-content-center">
                          <input

                            type="text"
                            step=".001"
                            value={addBiomarker.children_Male_Optimal.min}
                            onChange={handleMinChangeChildren_Male_Optimal}
                            placeholder="MIN"


                          />
                          <input

                            type="text"
                            step=".001"
                            value={addBiomarker.children_Male_Optimal.max}
                            onChange={handleMaxChangeChildren_Male_Optimal}
                            placeholder="MAX"
                          />
                        </li>
                      </ul>
                    </div>
                    <div className="biomarkertbhead">
                      <ul
                        style={{ background: "var(--white)", color: "black" }}
                      >
                        <li>Male</li>
                        <li>19-49</li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.adult_Male_References.min}
                            placeholder="MIN"
                            onChange={handleMinChangeAdult_Male_References}


                          />
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.adult_Male_References.max}
                            onChange={handleMaxChangeAdult_Male_References}
                            placeholder="MAX"
                          />
                        </li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.adult_Male_Optimal.min}
                            onChange={handleMinChangeAdult_Male_Optimal}
                            placeholder="MIN"
                          />
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.adult_Male_Optimal.max}
                            onChange={handleMaxChangeAdult_Male_Optimal
                            }
                            placeholder="MAX"
                          />
                        </li>
                      </ul>
                    </div>
                    <div className="biomarkertbhead">
                      <ul
                        style={{ background: "var(--white)", color: "black" }}
                      >
                        <li>Male</li>
                        <li>50+</li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input
                            placeholder="MIN"
                            type="text"
                            step=".001"
                            value={addBiomarker.elder_Male_References.min}
                            onChange={handleMinChangeElder_Male_References}
                          />
                          <input
                            type="text"
                            step=".001"
                            placeholder="MAX"
                            value={addBiomarker.elder_Male_References.max}
                            onChange={handleMaxChangeElder_Male_References}
                          />
                        </li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.elder_Male_Optimal.min}
                            onChange={handleMinChangeElder_Male_Optimal}
                            placeholder="MIN"
                          />
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.elder_Male_Optimal.max}
                            onChange={handleMaxChangeElder_Male_Optimal}
                            placeholder="MAX"
                          />
                        </li>
                      </ul>
                    </div>

                    {/* female */}

                    <div className="biomarkertbhead">
                      <ul
                        style={{ background: "var(--white)", color: "black" }}
                      >
                        <li>Female</li>
                        <li>0-18</li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.children_Female_References.min}
                            onChange={handleMinChangeChildren_Female_References}
                            placeholder="MIN"
                          />
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.children_Female_References.max}
                            onChange={handleMaxChangeChildren_Female_References}
                            placeholder="MAX"
                          />
                        </li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.children_Female_Optimal.min}
                            onChange={handleMinChangeChildren_Female_Optimal}
                            placeholder="MIN"
                          />
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.children_Female_Optimal.max}
                            onChange={handleMaxChangeChildren_Female_Optimal}
                            placeholder="MAX"
                          />
                        </li>
                      </ul>
                    </div>
                    <div className="biomarkertbhead">
                      <ul
                        style={{ background: "var(--white)", color: "black" }}
                      >
                        <li>Female</li>
                        <li>19-49</li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.adult_Female_References.min}
                            onChange={handleMinChangeAdult_Female_References}
                            placeholder="MIN"
                          />
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.adult_Female_References.max}
                            onChange={handleMaxChangeAdult_Female_References}
                            placeholder="MAX"
                          />
                        </li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.adult_Female_Optimal.min}
                            onChange={handleMinChangeAdult_Female_Optimal}
                            placeholder="MIN"
                          />
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.adult_Female_Optimal.max}
                            onChange={handleMaxChangeAdult_Female_Optimal}
                            placeholder="MAX"
                          />
                        </li>
                      </ul>
                    </div>
                    <div className="biomarkertbhead">
                      <ul
                        style={{ background: "var(--white)", color: "black" }}
                      >
                        <li>Female</li>
                        <li>50+</li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.elder_Female_References.min}
                            onChange={handleMinChangeElder_Female_References}
                            placeholder="MIN"
                          />
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.elder_Female_References.max}
                            onChange={handleMaxChangeElder_Female_References}
                            placeholder="MAX"
                          />
                        </li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.elder_Female_Optimal.min}
                            onChange={handleMinChangeElder_Female_Optimal}
                            placeholder="MIN"
                          />
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.elder_Female_Optimal.max}
                            onChange={handleMaxChangeElder_Female_Optimal}
                            placeholder="MAX"
                          />
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="biomarkerbtn ">
                    <button type="submite">Save</button>
                  </div>
                </form>
              </div>
            </div>
          </section>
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

export default AddBiomarker;
