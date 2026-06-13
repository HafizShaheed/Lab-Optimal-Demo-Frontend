import React, { useState } from 'react'
import Box from "@mui/material/Box";
import HealthRangeSlider from "../Components/HealthRangeSlider";

const ExternalNew = () => {
    const [selectedOption, setSelectedOption] = useState("");

    const handleOptionSelect = (option) => {
        setSelectedOption(option);
    };
    return (
        <div className="practionar-request Blogstable cust-report-table mt-4">
            <div className="right-customer-add-test">
                <div className="right-first-box-customer-add-test">
                    <h5 className="text-white mb-0 cust-report-head">
                        Details
                    </h5>
                    <div className="body-right-first-box-customer-add-test-header cust-report-detail-main">
                        <div className="customer-add-test-input-label-parent">
                            <label htmlFor="">First Name</label>
                            <input type="text" placeholder="First Name" />
                        </div>
                        <div className="customer-add-test-input-label-parent">
                            <label htmlFor="">Last Name</label>
                            <input type="text" placeholder="Last  Name" />
                        </div>
                        <div className="customer-add-test-input-label-parent">
                            <label htmlFor="">Email Address</label>
                            <input type="text" placeholder="Email Address" />
                        </div>
                        <div className="customer-add-test-input-label-parent">
                            <label htmlFor="">Sex</label>
                            <div className="sex-btns ">
                                <button
                                    className={`sex-btns-specific ${selectedOption === "male" ? "sex-btn-active" : ""}`}
                                    onClick={() => handleOptionSelect("male")}
                                >
                                    Male
                                </button>{" "}
                                <button
                                    className={`sex-btns-specific ${selectedOption === "female" ? "sex-btn-active" : ""}`}
                                    onClick={() => handleOptionSelect("female")}
                                >
                                    Female
                                </button>
                            </div>
                        </div>
                        <div className="customer-add-test-input-label-parent">
                            <label htmlFor="">DOB</label>
                            <input type="text" placeholder="DOB" />
                        </div>
                        <div className="customer-add-test-input-label-parent">
                            <label htmlFor="">State</label>
                            <input
                                type="text"
                                placeholder="State"
                            />
                        </div>
                        <div className="customer-add-test-input-label-parent">
                            <label htmlFor="">City</label>
                            <input
                                type="text"
                                placeholder="City"
                            />
                        </div>
                        <div className="customer-add-test-input-label-parent">
                            <label htmlFor="">Address</label>
                            <input
                                type="text"
                                placeholder="Address"
                            />
                        </div>
                        <div className="customer-add-test-input-label-parent">
                            <label htmlFor="">Postal Code</label>
                            <input
                                type="text"
                                placeholder="Postal Code"
                            />
                        </div>
                        <div className="customer-add-test-input-label-parent">
                            <label htmlFor="">Phone</label>
                            <input
                                type="text"
                                placeholder="Phone"
                            />
                        </div>
                        <div className="customer-add-test-input-label-parent">
                            <label htmlFor="">Test Name</label>
                            <input type="text" placeholder="Test Name" />
                        </div>
                        <div className="customer-add-test-input-label-parent">
                            <label htmlFor="">Summary</label>
                            <textarea
                                type="text"
                                placeholder="Write Here Summary"
                            />
                        </div>
                        <div className="customer-add-test-input-label-parent">
                            <label htmlFor="">Collection Date</label>
                            <input type="date" placeholder="DD/MM/YY" />
                        </div>
                        <div className="upt-btn-report-handler">
                            <button className="upt-btn-report">Update</button>
                        </div>
                    </div>
                    <div className="upt-btn-report-handler mt-4">
                        <button className="upt-btn-report add-test-btn">
                            Add Test
                        </button>
                    </div>
                </div>
                <div className="second-box-customer-add-test mt-4">
                    <div className="second-box-heading text-center">
                        <h5
                            className=" mb-0 fw-semibold"
                            style={{ color: "var(--Slate)" }}
                        >
                            Test
                        </h5>
                    </div>
                    <div className="second-box-select report-second-box-select mb-4">
                        <select>
                            <option> Select Test Panel </option>
                            <option> heheheh </option>
                            <option> heheheh </option>
                            <option> heheheh </option>
                        </select>
                    </div>
                </div>
                <div className="second-box-customer-add-test">
                    <div className="second-box-heading text-center ">
                        <h5
                            className=" mb-0 fw-semibold"
                            style={{ color: "var(--Slate)" }}
                        >
                            Test
                        </h5>
                    </div>
                    <div className="second-box-select report-second-box-select">
                        <select>
                            <option> Iron Stores </option>
                        </select>
                        <div className="mid-heading-second-box text-center mt-5">
                            <h5
                                className=" mb-0 fw-semibold "
                                style={{ color: "var(--Slate)" }}
                            >
                                Calcium 2.30 mmol/L
                            </h5>
                        </div>
                        <div className="range-of-second-box range-sld d-flex justify-content-center biomarker-slider">
                            <Box sx={{ width: 600, position: "relative" }}>
                                <HealthRangeSlider />
                            </Box>
                        </div>
                        <div className="para-second-box">
                            <p>
                                Plays a critical role in developing and
                                maintaining your overall bone health. If the total
                                calcium result is abnormal, a corrected calcium
                                calculation provides further information.
                            </p>
                        </div>
                        <div className="second-box-label-input-parent">
                            <div className="second-box-label-input">
                                <label htmlFor="">
                                    Ref.Min
                                    <span>
                                        <i className="fa-solid fa-chevron-left"></i>
                                    </span>
                                </label>
                                <input type="text" />
                            </div>
                            <div className="second-box-label-input">
                                <label htmlFor="">
                                    Ref.Max
                                    <span>
                                        <i className="fa-solid fa-chevron-left"></i>
                                    </span>
                                </label>
                                <input type="text" />
                            </div>
                            <div className="second-box-label-input">
                                <label htmlFor="">
                                    Opt.Min
                                    <span>
                                        <i className="fa-solid fa-chevron-left"></i>
                                    </span>
                                </label>

                                <input type="text" />
                            </div>
                            <div className="second-box-label-input">
                                <label htmlFor="">
                                    Opt.Max
                                    <span>
                                        <i className="fa-solid fa-chevron-left"></i>
                                    </span>
                                </label>
                                <input type="text" />
                            </div>
                        </div>
                        <div className="para-second-box">
                            <p>Result can not be less than Ref.Min value.</p>
                        </div>
                        <div className="upt-btn-report-handler">
                            <button className="upt-btn-report add-test-btn">
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ExternalNew
