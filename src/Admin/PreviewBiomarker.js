import React, { useState, useEffect } from "react";
import Sidebar from "../Components/Sidebar";

import {  useLocation, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import useFetch from "../APIs/Get";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import { getCookie } from "../assets/helpers/Helpers";
import forwardicon from "../assets/images/forwardicon.png";

function PreviewBiomarkers() {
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
  const [check, setCheck] = useState(false)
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

  

  useEffect(() => {
    if (location.state) {
      const value = location.state;
      if (!value == "") {
 
          setMainHeading("Preview");

       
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
        setIsChecked(value?.female_desc !== ""  || value?.male_desc !== "" ? true : false )
      }
    }
  }, []);
  return (
    <div className="dashboards product-admin">

      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side   equal-height
">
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
                <form className="productadminform">
                  <div className="form-group">
                    <label> Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Name"
                      value={addBiomarker.name}
                    />
                  </div>
                  <div className="form-group">
                    <label>Measuring </label>
                    <select
                      className="mesurment"
                      value={addBiomarker.unitId}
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
                    <label>Define</label>
                    <textarea
                      name=""
                      id=""
                      placeholder="Define"
                      value={addBiomarker.description}
                    ></textarea>
                  </div>
                  <div className="form-btn-check">
                    <input
                      type="checkbox"
                      value="1"
                      className="switch"
                      checked={isChecked}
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
                        />
                      </div>
                      <div className="form-group">
                        <label>Female Definition</label>
                        <textarea
                          name=""
                          id=""
                          placeholder="Female Definition"
                          value={addBiomarker.female_desc}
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
                      Why do deviations occur and what does this mean?
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={addBiomarker.deviation}
               
                    />
                  </div>
                  <div className="form-group">
                    <label>How to test {`${addBiomarker.name }`}?</label>
                    <input
                      type="text"
                      className="form-control"
                      value={addBiomarker.test_Testosterone}
        
                      
                    />
                  </div>
                  <div className="form-group">
                    <label>What specialist is required?</label>
                    <input
                      type="text"
                      className="form-control"
                      value={addBiomarker.specialist}
            
                    />
                  </div>
                  <div className="form-group">
                    <label>General recommendations</label>
                    <input
                      type="text"
                      className="form-control"
                      value={addBiomarker.recommendation}
              
                    />
                  </div>
                  <div className="form-group">
                    <label>Methods to increase</label>
                    <input
                      type="text"
                      className="form-control"
                      value={addBiomarker.methods_Increase}
                
                      
                    />
                  </div>
                  <div className="form-group">
                    <label>Methods to decrease</label>
                    <input
                      type="text"
                      className="form-control"
                      value={addBiomarker.methods_Decrease}
                    />
                  </div>
                  <div className="form-group">
                    <label>References</label>
                    <input
                      type="text"
                      className="form-control"
                      value={addBiomarker.references}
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
                      />
                      <input
                        type="text"
                        step=".001"
                        value={addBiomarker.children_Male_References.max}
                      />
                    </li>

                        <li className="d-flex gap-2 justify-content-center">
                          <input
                         
                            type="text"
                            step=".001"
                            value={addBiomarker.children_Male_Optimal.min}


                              
                          />
                          <input
                           
                            type="text"
                            step=".001"
                            value={addBiomarker.children_Male_Optimal.max}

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
                          
                

                            
                          />
                          <input
                             type="text"
                             step=".001"
                            value={addBiomarker.adult_Male_References.max}
                      

                          />
                        </li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input
                             type="text"
                             step=".001"
                            value={addBiomarker.adult_Male_Optimal.min}
                         
                          />
                          <input
                              type="text"
                              step=".001"
                            value={addBiomarker.adult_Male_Optimal.max}
                         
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
                            
                            type="text"
                            step=".001"
                            value={addBiomarker.elder_Male_References.min}
                 
                          />
                          <input
                         type="text"
                         step=".001"
                            value={addBiomarker.elder_Male_References.max}
              
                          />
                        </li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input
                              type="text"
                              step=".001"
                            value={addBiomarker.elder_Male_Optimal.min}
                         

                          />
                          <input
                            type="text"
                            step=".001"
                            value={addBiomarker.elder_Male_Optimal.max}
                      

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
     
                      />
                      <input
                        type="text"
                        step=".001"
                        value={addBiomarker.children_Female_References.max}
            
                      />
                        </li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input
                                type="text"
                                step=".001"
                            value={addBiomarker.children_Female_Optimal.min}
                

                          />
                          <input
                                  type="text"
                                  step=".001"
                            value={addBiomarker.children_Female_Optimal.max}
                 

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
                  

                          />
                          <input
                          type="text"
                          step=".001"         
                           value={addBiomarker.adult_Female_References.max}
                   

                          />
                        </li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input
                                 type="text"
                                 step=".001"   
                            value={addBiomarker.adult_Female_Optimal.min}
                      

                          />
                          <input
                                type="text"
                                step=".001"   
                            value={addBiomarker.adult_Female_Optimal.max}
                      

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
             

                          />
                          <input
                                  type="text"
                                  step=".001"   
                            value={addBiomarker.elder_Female_References.max}
                     

                          />
                        </li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input
                                 type="text"
                                 step=".001"   
                            value={addBiomarker.elder_Female_Optimal.min}
                 

                          />
                          <input
                                  type="text"
                                  step=".001"   
                            value={addBiomarker.elder_Female_Optimal.max}
                    

                          />
                        </li>
                      </ul>
                    </div>
                  </div>
                 
                </form>
              </div>
            </div>
          </section>
        </div>
      </div>
     
    </div>
  );
}

export default PreviewBiomarkers;
