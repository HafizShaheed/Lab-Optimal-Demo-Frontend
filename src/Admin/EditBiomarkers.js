import React, { useState, useEffect } from "react";
import Sidebar from "../Components/Sidebar";
import Header from "../Components/Header/Header";
import { Link, useLocation } from "react-router-dom";
import useFetch from "../APIs/Get";

function EditBiomarkers() {
  const [editBiomarker, setEditBiomarker] = useState({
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
  const location = useLocation();
  const [isChecked, setIsChecked] = useState(false);
  const BiomarkerName = (values) => {
    if (values.length >= 32) {
      return;
    }

    if (!/^[A-Za-z]+$/.test(values)) {
      return;
    }

    setEditBiomarker({ ...editBiomarker, name: values });
  };

  const BiomarkerUnitId = (values) => {
    if (values === "") {
      return;
    }
    setEditBiomarker({ ...editBiomarker, unitId: values });
  };
  const BiomarkerDescription = (values) => {
    if (values.length >= 200) {
      return;
    }
    setEditBiomarker({ ...editBiomarker, description: values });
  };
  const BiomarkerMale_desc = (values) => {
    if (values.length >= 200) {
      return;
    }
    setEditBiomarker({ ...editBiomarker, male_desc: values });
  };

  const BiomarkerFemale_desc = (values) => {
    if (values.length >= 200) {
      return;
    }
    setEditBiomarker({ ...editBiomarker, female_desc: values });
  };

  const BiomarkerDeviation = (values) => {
    if (values.length >= 100) {
      return;
    }
    setEditBiomarker({ ...editBiomarker, deviation: values });
  };
  const BiomarkerTest_Testosterone = (values) => {
    if (values.length >= 100) {
      return;
    }
    setEditBiomarker({ ...editBiomarker, test_Testosterone: values });
  };
  const BiomarkerSpecialist = (values) => {
    if (values.length >= 100) {
      return;
    }
    setEditBiomarker({ ...editBiomarker, specialist: values });
  };
  const BiomarkerRecommendation = (values) => {
    if (values.length >= 100) {
      return;
    }
    setEditBiomarker({ ...editBiomarker, recommendation: values });
  };
  const BiomarkerMethods_Increase = (values) => {
    if (values.length >= 100) {
      return;
    }
    setEditBiomarker({ ...editBiomarker, methods_Increase: values });
  };
  const BiomarkerMethods_Decrease = (values) => {
    if (values.length >= 100) {
      return;
    }
    setEditBiomarker({ ...editBiomarker, methods_Decrease: values });
  };
  const BiomarkerReferences = (values) => {
    if (values.length >= 100) {
      return;
    }
    setEditBiomarker({ ...editBiomarker, references: values });
  };
  const BiomarkerChildren_Male_References = (min, max) => {
    const newMin = Math.max(0, min);
    const newMax = Math.max(newMin, Math.max(0, max));
    setEditBiomarker((prevEditBiomarker) => ({
      ...prevEditBiomarker,
      children_Male_References: {
        min: newMin,
        max: newMax,
      },
    }));
  };

  const BiomarkerChildren_Female_References = (min, max) => {
    const newMin = Math.max(0, min);
    const newMax = Math.max(newMin, Math.max(0, max));
    setEditBiomarker((prevEditBiomarker) => ({
      ...prevEditBiomarker,
      children_Female_References: {
        min: newMin,
        max: newMax,
      },
    }));
  };

  const BiomarkerChildren_Male_Optimal = (min, max) => {
    const newMin = Math.max(0, min);
    const newMax = Math.max(newMin, Math.max(0, max));
    setEditBiomarker((prevEditBiomarker) => ({
      ...prevEditBiomarker,
      children_Male_Optimal: {
        min: newMin,
        max: newMax,
      },
    }));
  };

  const BiomarkerChildren_Female_Optimal = (min, max) => {
    const newMin = Math.max(0, min);
    const newMax = Math.max(newMin, Math.max(0, max));
    setEditBiomarker((prevEditBiomarker) => ({
      ...prevEditBiomarker,
      children_Female_Optimal: {
        min: newMin,
        max: newMax,
      },
    }));
  };

  const BiomarkerAdult_Male_References = (min, max) => {
    const newMin = Math.max(0, min);
    const newMax = Math.max(newMin, Math.max(0, max));
    setEditBiomarker((prevEditBiomarker) => ({
      ...prevEditBiomarker,
      adult_Male_References: {
        min: newMin,
        max: newMax,
      },
    }));
  };

  const BiomarkerAdult_Female_References = (min, max) => {
    const newMin = Math.max(0, min);
    const newMax = Math.max(newMin, Math.max(0, max));
    setEditBiomarker((prevEditBiomarker) => ({
      ...prevEditBiomarker,
      adult_Female_References: {
        min: newMin,
        max: newMax,
      },
    }));
  };

  const BiomarkerAdult_Male_Optimal = (min, max) => {
    const newMin = Math.max(0, min);
    const newMax = Math.max(newMin, Math.max(0, max));
    setEditBiomarker((prevEditBiomarker) => ({
      ...prevEditBiomarker,
      adult_Male_Optimal: {
        min: newMin,
        max: newMax,
      },
    }));
  };

  const BiomarkerAdult_Female_Optimal = (min, max) => {
    const newMin = Math.max(0, min);
    const newMax = Math.max(newMin, Math.max(0, max));
    setEditBiomarker((prevEditBiomarker) => ({
      ...prevEditBiomarker,
      adult_Female_Optimal: {
        min: newMin,
        max: newMax,
      },
    }));
  };

  const BiomarkerElder_Male_References = (min, max) => {
    const newMin = Math.max(0, min);
    const newMax = Math.max(newMin, Math.max(0, max));
    setEditBiomarker((prevEditBiomarker) => ({
      ...prevEditBiomarker,
      elder_Male_References: {
        min: newMin,
        max: newMax,
      },
    }));
  };

  const BiomarkerElder_Female_References = (min, max) => {
    const newMin = Math.max(0, min);
    const newMax = Math.max(newMin, Math.max(0, max));
    setEditBiomarker((prevEditBiomarker) => ({
      ...prevEditBiomarker,
      elder_Female_References: {
        min: newMin,
        max: newMax,
      },
    }));
  };

  const BiomarkerElder_Male_Optimal = (min, max) => {
    const newMin = Math.max(0, min);
    const newMax = Math.max(newMin, Math.max(0, max));
    setEditBiomarker((prevEditBiomarker) => ({
      ...prevEditBiomarker,
      elder_Male_Optimal: {
        min: newMin,
        max: newMax,
      },
    }));
  };

  const BiomarkerElder_Female_Optimal = (min, max) => {
    const newMin = Math.max(0, min);
    const newMax = Math.max(newMin, Math.max(0, max));
    setEditBiomarker((prevEditBiomarker) => ({
      ...prevEditBiomarker,
      elder_Female_Optimal: {
        min: newMin,
        max: newMax,
      },
    }));
  };

  const { data, error, isPending } = useFetch(
    `${process.env.REACT_APP_BASE_URL}/biomarker/getUnits`
  );

  useEffect(() => {
    if (location) {
      const value = location.state;
      setEditBiomarker({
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
    }
  }, []);


  return (
    <div className="dashboards product-admin">
      <Header />
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side   equal-height">
            <h1 className="mean-admin-title" style={{ fontWeight: "600" }}>
              Edit Biomarker
            </h1>
            <div className="row">
              <div className="col-lg-9">
                <form className="productadminform">
                  <div className="form-group">
                    <label> Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Name"
                      value={editBiomarker.name}
                      onChange={(e) => BiomarkerName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Measuring </label>
                    <select
                      className="mesurment"
                      value={editBiomarker.unitId}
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
                    <label>Define</label>
                    <textarea
                      name=""
                      id=""
                      placeholder="Define"
                      value={editBiomarker.description}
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
                        <textarea name="" id="" placeholder="Male Definition" />
                      </div>
                      <div className="form-group">
                        <label>Female Definition</label>
                        <textarea
                          name=""
                          id=""
                          placeholder="Female Definition"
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
                    <input type="text" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label>How to test Testosterone?</label>
                    <input type="text" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label>What specialist is required?</label>
                    <input type="text" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label>General recommendations</label>
                    <input type="text" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label>Methods to increase</label>
                    <input type="text" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label>Methods to decrease</label>
                    <input type="text" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label>References</label>
                    <input type="text" className="form-control" required />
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
                    <div className="biomarkertbhead">
                      <ul
                        style={{ background: "var(--white)", color: "black" }}
                      >
                        <li>Male</li>
                        <li>0-18</li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input type="number" />
                          <input type="number" />
                        </li>
                        <li className="d-flex gap-2 justify-content-center">
                          <input type="number" />
                          <input type="number" />
                        </li>
                      </ul>
                    </div>
                  </div>
                </form>
                <div className="biomarkerbtn mb-5">
                  <Link to="/Biomarkers">Add</Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default EditBiomarkers;
