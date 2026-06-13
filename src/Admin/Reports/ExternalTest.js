import React, { useEffect, useState } from 'react'
import Box from "@mui/material/Box";
import HealthRangeSlider from "../Components/HealthRangeSlider";
import axios from "axios";
import Select from 'react-select';
import formatDate, { getCookie, flattenObject, calculateAge, calculatePercentage } from "../../assets/helpers/Helpers";
import { CircularProgress } from "@mui/material";


const ExternalTest = ({ isExistingCustomer, validateCustomer, customerData, loader }) => {
    let token = getCookie();
    const config = {
        headers: {
            Authorization: token,
        },
    }
    const [conditionalData, setConditionalData] = useState({});

    const [allTests, setAllTests] = useState([]);
    const [selectedTest, setSelectedTest] = useState('');
    const [selectedPanel, setSelectedPanel] = useState({});

    const [allCustomers, setAllCustomers] = useState([]);
    const [selectedCustomer, setSelectedCustomer] = useState('');

    const [allPractitioners, setAllPractitioners] = useState([]);
    const [selectedPractitioner, setSelectedPractitioner] = useState('');

    // console.log("selectedTest>>>", selectedTest)
    // console.log("selectedPanel>>>", selectedPanel)
    // console.log("selectedPractitioner>>>", selectedPractitioner)
    // console.log("conditionalData>>>", conditionalData)

    const customStyles = {
        menuList: (styles) => ({
            ...styles,

            "::-webkit-scrollbar": {
                width: "0.5rem",
                height: "0px",
            },
            "::-webkit-scrollbar-track": {
                background: "inset 0 0 6px rgba(0, 0, 0, 0.3)"
            },
            "::-webkit-scrollbar-thumb": {
                background: "var(--dark-Pale-Aqua)"
            },
            "::-webkit-scrollbar-thumb:hover": {
                background: "#555"
            }
        }),
        control: (styles, state) => ({
            ...styles,
            backgroundColor: 'white', // Change background color of control
            fontSize: '11px',

        }),
        option: (provided, state) => ({
            ...provided,
            cursor: "pointer",
            ":hover": {
                backgroundColor: "#b8d9d9",
            },
            // backgroundColor: state.isHovered ? '#b8d9d9' : 'white',
            backgroundColor: state.isSelected ? '#4f6367' : 'white', // Change background color of selected option
        }),
    };

    // const handleRanges = (receivedSC) => {
    //     if (isExistingCustomer) {
    //         if (receivedSC) {
    //             let updatedCD = { ...conditionalData }
    //             updatedCD.gender = receivedSC?.gender
    //             const age = calculateAge(receivedSC?.dob);
    //             updatedCD.age = age
    //             updatedCD.reference = calculateRanges("reference", receivedSC?.gender, age)
    //             updatedCD.optimal = calculateRanges("optimal", receivedSC?.gender, age)

    //             setConditionalData({ ...updatedCD })
    //         }
    //     }
    //     else {

    //     }

    // }

    const handleRanges = (receivedSC) => {
        if (isExistingCustomer) {
            if (receivedSC) {
                let updatedCD = { ...conditionalData }
                updatedCD.gender = receivedSC?.gender
                const age = calculateAge(receivedSC?.dob);
                updatedCD.age = age
                updatedCD.reference = calculateRanges("reference", receivedSC?.gender, age)
                updatedCD.optimal = calculateRanges("optimal", receivedSC?.gender, age)

                setConditionalData({ ...updatedCD })
            }
        }
        else {
            let updatedCD = { ...conditionalData }
            let gender = customerData?.sex ? customerData?.sex : ""
            updatedCD.gender = gender
            const age = customerData?.dob ? calculateAge(customerData?.dob) : ""
            updatedCD.age = age
            updatedCD.reference = calculateRanges("reference", gender, age)
            updatedCD.optimal = calculateRanges("optimal", gender, age)

            setConditionalData({ ...updatedCD })
        }

    }

    const calculateRanges = (type, gender, age) => {
        if (type === "reference") {
            if (gender === "Male") {
                return age >= 0 && age <= 18
                    ? "children_Male_References"
                    : (age >= 19 && age <= 49)
                        ? "adult_Male_References"
                        : "elder_Male_References"
            } else if (gender === "Female") {
                return age >= 0 && age <= 18
                    ? "children_Female_References"
                    : (age >= 19 && age <= 49)
                        ? "adult_Female_References"
                        : "elder_Female_References"
            }
        } else if (type === "optimal") {
            if (gender === "Male") {
                return age >= 0 && age <= 18
                    ? "children_Male_Optimal"
                    : (age >= 19 && age <= 49)
                        ? "adult_Male_Optimal"
                        : "elder_Male_Optimal"
            } else if (gender === "Female") {
                return age >= 0 && age <= 18
                    ? "children_Female_Optimal"
                    : (age >= 19 && age <= 49)
                        ? "adult_Female_Optimal"
                        : "elder_Female_Optimal"
            }
        }

    }

    const handleChangeTest = event => { // for search client dropdown
        if (!event) {
            setSelectedTest('');
            setSelectedPanel({})
        }
        else {
            const selectedTest = allTests.find(test => test.id === event.value)
            let total = countBiomarkers(selectedTest?.testPanels)
            // ADDING THE RESULT OBJECT
            const resultsToAdd = Array.from(
                { length: total },
                (_) => ({
                    testPanelID: null,
                    result: "",
                    refMinValue: "",
                    refMaxValue: "",
                    optMinValue: "",
                    optMaxValue: "",
                    finalResultPercentage: 0,
                    optMinPercenatge: 0,
                    optMaxPercentage: 0,
                })
            );
            setSelectedTest({ ...selectedTest, label: event.label, results: resultsToAdd });
            setSelectedPanel({})

        }
    };

    const countBiomarkers = (testPanels) => {
        let number = 0;
        testPanels.forEach(element => {
            number = number + element?.biomarkers?.length
        });
        return number
    }

    const handleChangeCustomer = event => { // for search client dropdown
        if (!event) {
            setSelectedCustomer('');
        }
        else {
            const selectedCustomer = allCustomers.find(customer => customer.id === event.value)
            // selectedTest.label =
            selectedCustomer.label = event.label
            setSelectedCustomer({ ...selectedCustomer });
            handleRanges(selectedCustomer)
        }
    };

    const handlePractitionerChange = event => { // for search client dropdown
        if (!event) {
            setSelectedPractitioner('');
        }
        else {
            const selectedPrac = allPractitioners.find(prac => prac.id === event.value)
            // selectedTest.label =
            selectedPrac.label = event.label
            setSelectedPractitioner({ ...selectedPrac });
        }
    };

    const handlePanelChange = (event) => {
        const selectedPanelId = event.target.value;
        const selectedPanel = selectedTest?.testPanels?.find(panel => panel.id == selectedPanelId);
        setSelectedPanel(selectedPanel);
    };

    const calculateBiomarkerLengthUntilSelectedId = (index) => {
        let totalBiomarkerLength = 0;
        for (const item of selectedTest?.testPanels) {
            if (item.id === selectedPanel?.id) {
                break; // Stop iterating when the selectedPanel?.id is found, without adding its biomarker length
            }
            if (item.biomarkers) {
                totalBiomarkerLength += item.biomarkers.length;
            }
        }
        const myIndex = totalBiomarkerLength + index;
        return myIndex;
    };

    const handleResultChange = (
        index,
        value,
        percentageSlider,
        optimaMinPercentage,
        optimaMaxpercentage,
        refMinValue,
        refMaxValue,
        optMinValue,
        optMaxValue
    ) => {
        // console.log("handleResultChange>>>", index,
        //     value,
        //     percentageSlider,
        //     optimaMinPercentage,
        //     optimaMaxpercentage,
        //     refMinValue,
        //     refMaxValue,
        //     optMinValue,
        //     optMaxValue)

        // Regular expression to match positive, negative, and decimal numbers
        const validNumberRegex = /^-?\d*\.?\d*$/;

        if (validNumberRegex.test(value) || value === "") {
            setSelectedTest((prev) => {
                const updatedResults = [...prev.results];
                let bioMarkId = selectedPanel?.biomarkers[index]?.id;
                let biomarkerName = selectedPanel?.biomarkers[index]?.name.trim();

                let myIndex = calculateBiomarkerLengthUntilSelectedId(index);

                updatedResults[myIndex] = {
                    testPanelID: selectedPanel?.id, // Make sure to update this with the correct value
                    biomarkerID: bioMarkId,
                    biomarkerName,
                    result: value,
                    finalResultPercentage: percentageSlider,
                    optMinPercenatge: optimaMinPercentage,
                    optMaxPercentage: optimaMaxpercentage,
                    refMinValue,
                    refMaxValue,
                    optMinValue,
                    optMaxValue,
                    status: findStatus(value, optMinValue, optMaxValue)
                };

                return {
                    ...prev,
                    results: updatedResults,
                };
            });
        }
    };

    const findStatus = (result, optMinValue, optMaxValue) => {
        // Calculate the range percentages
        const range = optMaxValue - optMinValue;
        const lowerThreshold = optMinValue + (range * 0.2);
        const upperThreshold = optMaxValue - (range * 0.2);

        if (result >= lowerThreshold && result <= upperThreshold) {
            return "desirable";
        } else if (result < lowerThreshold || result > upperThreshold) {
            if (result < optMinValue || result > optMaxValue) {
                return "abnormal"
            } else {
                return "atRisk"
            }
        }
    }


    const handleClickSaveTest = async (e) => {
        e.preventDefault();

        // console.log("handleClickSaveTest>>>");

        let abnormal = 0;
        let desirable = 0;
        let atRisk = 0;

        (Array.isArray(selectedTest.results) && selectedTest.results.length > 0) && selectedTest.results.forEach((item, index) => {

            const { refMinValue, refMaxValue } = item;
            const result = parseFloat(item.result);
            const optMinValue = parseFloat(item.optMinValue);
            const optMaxValue = parseFloat(item.optMaxValue);

            // Calculate the range percentages
            const range = optMaxValue - optMinValue;
            const lowerThreshold = optMinValue + (range * 0.2);
            const upperThreshold = optMaxValue - (range * 0.2);

            if (result >= lowerThreshold && result <= upperThreshold) {
                desirable++;
            } else if (result < lowerThreshold || result > upperThreshold) {
                if (result < optMinValue || result > optMaxValue) {
                    abnormal++;
                } else {
                    atRisk++;
                }
            }
        });

        let dataToSend = {
            customerId: selectedCustomer?.id,
            practitionerId: selectedPractitioner.id,
            products: selectedTest ? [{ ...selectedTest }] : [],
            productID: selectedTest.id,
            collectionDate: conditionalData.collectionData,
            summary: conditionalData.summary,
            results: selectedTest?.results ? [...selectedTest?.results] : [],
            productName: selectedTest.name,
            abnormal,
            desirable,
            atRisk,
        }

        // setDataToSend({ ...updatedData })
        validateCustomer(dataToSend)


    };

    useEffect(() => {
        (async () => {
            try {
                const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/product/main/get`);
                // console.log("mainProducts res>>>", res);
                setAllTests(res?.data?.data)
                // setSearchResults(res?.data?.data)
            } catch (error) {
                console.error("mainProducts ERROR", error);
            }

            try {
                const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/customer/get`, config);
                // console.log("all Cust   omers res>>>", res);
                setAllCustomers(res?.data?.data)
                // setSearchResults(res?.data?.data)
            } catch (error) {
                console.error("mainProducts ERROR", error);
            }

            try {
                const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/user/get-by-role/12`, config);
                console.log("all prac/doctor res>>>", res);
                if (res.status === 200) {
                    setAllPractitioners(res?.data?.data)
                }
                // setSearchResults(res?.data?.data)
            } catch (error) {
                console.error("mainProducts ERROR", error);
            }
        })();
    }, []);

    useEffect(() => {
        handleRanges()
    }, [isExistingCustomer, customerData]);

    return (<>
        <div>
            <div className="right-first-box-customer-add-test mt-4">
                <h5 className="text-white mb-0 cust-report-head">
                    Test Details
                </h5>
                <div className="body-right-first-box-customer-add-test-header cust-report-detail-main">

                    {
                        isExistingCustomer
                            ? <div className="customer-add-test-input-label-parent">
                                <label htmlFor="">Customer Name</label>
                                {/* <input type="text" placeholder="Test Name" /> */}
                                <Select
                                    value={selectedCustomer}
                                    onChange={handleChangeCustomer}
                                    options={allCustomers && allCustomers.map(v => ({ label: `${v.firstName} ${v.lastName}`, value: v?.id }))}
                                    isClearable
                                    // menuPosition="fixed"
                                    menuPlacement="bottom"
                                    styles={customStyles}
                                />
                            </div>
                            : ""
                    }

                    <div className="customer-add-test-input-label-parent">
                        <label htmlFor="">Practitioner Name</label>
                        {/* <input type="text" placeholder="Practitioner Name" value={conditionalData.practitionerName} onChange={(e) => setConditionalData({ ...conditionalData, practitionerName: e.target.value })} /> */}
                        <Select
                            value={selectedPractitioner}
                            onChange={handlePractitionerChange}
                            options={allPractitioners && allPractitioners.map(v => ({ label: `${v.firstName} ${v.lastName}`, value: v?.id }))}
                            isClearable
                            // menuPosition="fixed"
                            menuPlacement="bottom"
                            styles={customStyles}
                        />
                    </div>
                    <div className="customer-add-test-input-label-parent">
                        <label htmlFor="">Test Name</label>
                        {/* <input type="text" placeholder="Test Name" /> */}
                        <Select
                            value={selectedTest}
                            onChange={handleChangeTest}
                            options={allTests && allTests.map(v => ({ label: v.name, value: v?.id }))}
                            isClearable
                            // menuPosition="fixed"
                            menuPlacement="bottom"
                            styles={customStyles}
                        />
                    </div>

                    <div className="customer-add-test-input-label-parent">
                        <label htmlFor="">Summary</label>
                        <textarea type="text" placeholder="Write summary here" value={conditionalData.summary} onChange={(e) => setConditionalData({ ...conditionalData, summary: e.target.value })} />
                    </div>
                    <div className="customer-add-test-input-label-parent">
                        <label htmlFor="">Collection Date</label>
                        <input type="date" placeholder="DD/MM/YY" min={new Date().toISOString().split("T")[0]} value={conditionalData.collectionData} onChange={(e) => setConditionalData({ ...conditionalData, collectionData: e.target.value })} />
                    </div>
                </div>

            </div>


            <div className="second-box-customer-add-test">
                <div className="second-box-heading text-center ">
                    <h5
                        className=" mb-0 fw-semibold"
                        style={{ color: "var(--Slate)" }}
                    >
                        Test Results
                    </h5>
                </div>
                <div className="second-box-select report-second-box-select">

                    <select
                        value={selectedPanel?.id ? selectedPanel?.id : 0}
                        // value={customerAddTest?.results?.testPanelID}
                        onChange={handlePanelChange}
                    >
                        <option value={0} disabled={selectedPanel?.id}> Select Test Panel </option>
                        {(selectedTest?.testPanels && selectedTest?.testPanels.length > 0) && selectedTest?.testPanels?.map((item, index) => (
                            <option key={index} value={item?.id}>
                                {item?.name}
                            </option>
                        ))}
                    </select>

                    {
                        (selectedPanel?.biomarkers && selectedPanel?.biomarkers.length > 0) &&
                        selectedPanel?.biomarkers?.map((biomarker, index) => (
                            <React.Fragment key={biomarker.id}>
                                <div
                                    className="mid-heading-second-box text-center mt-5"
                                    key={biomarker.id}
                                >
                                    <h5
                                        className=" mb-0 fw-semibold "
                                        style={{ color: "var(--Slate)" }}
                                    >
                                        {biomarker.name}
                                        {/* <span className=" mid-heading-level-pad">
                                            40
                                        </span> */}
                                        {" "}
                                        {biomarker.units}
                                    </h5>
                                </div>
                                <div className="range-of-second-box range-sld d-flex justify-content-center biomarker-slider">
                                    <Box sx={{ width: 600, position: "relative" }}>
                                        <HealthRangeSlider
                                            finalResult={
                                                selectedTest?.results[
                                                    calculateBiomarkerLengthUntilSelectedId(
                                                        index
                                                    )
                                                ]
                                                    ? selectedTest?.results[
                                                        calculateBiomarkerLengthUntilSelectedId(
                                                            index
                                                        )
                                                    ]?.finalResultPercentage
                                                    : ""
                                            }
                                            opt_Min={
                                                selectedTest?.results[
                                                    calculateBiomarkerLengthUntilSelectedId(
                                                        index
                                                    )
                                                ]
                                                    ? selectedTest?.results[
                                                        calculateBiomarkerLengthUntilSelectedId(
                                                            index
                                                        )
                                                    ]?.optMinPercenatge
                                                    : ""
                                            }
                                            opt_Max={
                                                selectedTest?.results[
                                                    calculateBiomarkerLengthUntilSelectedId(
                                                        index
                                                    )
                                                ]
                                                    ? selectedTest?.results[
                                                        calculateBiomarkerLengthUntilSelectedId(
                                                            index
                                                        )
                                                    ]?.optMaxPercentage
                                                    : ""
                                            }
                                        />
                                    </Box>
                                </div>

                                <div className="para-second-box">
                                    <p>
                                        {/* {(() => {
                                            switch (gender) {
                                                case "Male":
                                                    return <span>{biomarker.male_desc}</span>;
                                                case "Female":
                                                    return (
                                                        <span>{biomarker.female_desc}</span>
                                                    );
                                                default:
                                                    return <span>{biomarker.desc}</span>;
                                            }
                                        })()} */}
                                        <span>{biomarker.description}</span>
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
                                        <input
                                            type="text"
                                            value={
                                                biomarker?.[conditionalData?.reference]
                                                    ? JSON.parse(
                                                        biomarker?.[conditionalData?.reference]
                                                    )?.min
                                                    : ""
                                            }
                                            disabled
                                        />
                                    </div>
                                    <div className="second-box-label-input">
                                        <label htmlFor="">
                                            Ref.Max
                                            <span>
                                                <i className="fa-solid fa-chevron-left"></i>
                                            </span>
                                        </label>
                                        <input
                                            type="text"
                                            value={
                                                biomarker?.[conditionalData?.reference]
                                                    ? JSON.parse(
                                                        biomarker?.[conditionalData?.reference]
                                                    )?.max
                                                    : ""
                                            }
                                            disabled
                                        />
                                    </div>
                                    <div className="second-box-label-input">
                                        <label htmlFor="">
                                            Opt.Min
                                            <span>
                                                <i className="fa-solid fa-chevron-left"></i>
                                            </span>
                                        </label>

                                        <input
                                            type="text"
                                            value={
                                                biomarker?.[conditionalData?.optimal]
                                                    ? JSON.parse(
                                                        biomarker?.[conditionalData?.optimal]
                                                    )?.min
                                                    : ""
                                            }
                                            disabled
                                        />
                                    </div>
                                    <div className="second-box-label-input">
                                        <label htmlFor="">
                                            Opt.Max
                                            <span>
                                                <i className="fa-solid fa-chevron-left"></i>
                                            </span>
                                        </label>
                                        <input
                                            type="text"
                                            value={
                                                biomarker?.[conditionalData?.optimal]
                                                    ? JSON.parse(
                                                        biomarker?.[conditionalData?.optimal]
                                                    )?.max
                                                    : ""
                                            }
                                            disabled
                                        />
                                    </div>
                                </div>


                                {
                                    conditionalData?.reference
                                        ? <div className="result-second-box-parent d-flex justify-content-center">
                                            <div className="second-box-label-input">
                                                <label htmlFor="">
                                                    Result
                                                    <span>
                                                        <i className="fa-solid fa-chevron-left"></i>
                                                    </span>
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        selectedTest
                                                            ?.results[
                                                            calculateBiomarkerLengthUntilSelectedId(
                                                                index
                                                            )
                                                        ]
                                                            ? selectedTest
                                                                ?.results[
                                                                calculateBiomarkerLengthUntilSelectedId(
                                                                    index
                                                                )
                                                            ]?.result
                                                            : ""
                                                    }
                                                    onChange={(e) => {
                                                        const result =
                                                            e.target.value;

                                                        // Calculate percentage
                                                        const percentage =
                                                            calculatePercentage(
                                                                result !== undefined
                                                                    ? result
                                                                    : 0,
                                                                biomarker?.[conditionalData?.reference]
                                                                    ? JSON.parse(
                                                                        biomarker?.[conditionalData?.reference]
                                                                    )?.min
                                                                    : 0,
                                                                biomarker?.[conditionalData?.reference]
                                                                    ? JSON.parse(
                                                                        biomarker?.[conditionalData?.reference]
                                                                    )?.max
                                                                    : 0
                                                            );


                                                        const optimaMinPercentage =
                                                            calculatePercentage(
                                                                biomarker?.[conditionalData?.optimal]
                                                                    ? JSON.parse(
                                                                        biomarker?.[conditionalData?.optimal]
                                                                    )?.min
                                                                    : 0,
                                                                biomarker?.[conditionalData?.reference]
                                                                    ? JSON.parse(
                                                                        biomarker?.[conditionalData?.reference]
                                                                    )?.min
                                                                    : 0,
                                                                biomarker?.[conditionalData?.reference]
                                                                    ? JSON.parse(
                                                                        biomarker?.[conditionalData?.reference]
                                                                    )?.max
                                                                    : 0
                                                            );

                                                        const optimaMaxpercentage =
                                                            calculatePercentage(
                                                                biomarker?.[conditionalData?.optimal]
                                                                    ? JSON.parse(
                                                                        biomarker?.[conditionalData?.optimal]
                                                                    )?.max
                                                                    : 0,
                                                                biomarker?.[conditionalData?.reference]
                                                                    ? JSON.parse(
                                                                        biomarker?.[conditionalData?.reference]
                                                                    )?.min
                                                                    : 0,
                                                                biomarker?.[conditionalData?.reference]
                                                                    ? JSON.parse(
                                                                        biomarker?.[conditionalData?.reference]
                                                                    )?.max
                                                                    : 0
                                                            );

                                                        // console.log(percentage, optimaMinPercentage, optimaMaxpercentage);

                                                        // Call your other function
                                                        handleResultChange(
                                                            index,
                                                            result,
                                                            percentage,
                                                            optimaMinPercentage,
                                                            optimaMaxpercentage,
                                                            JSON.parse(
                                                                biomarker?.[conditionalData?.reference]
                                                            ).min,
                                                            JSON.parse(
                                                                biomarker?.[conditionalData?.reference]
                                                            ).max,
                                                            JSON.parse(
                                                                biomarker?.[conditionalData?.optimal]
                                                            )?.min,
                                                            JSON.parse(
                                                                biomarker?.[conditionalData?.optimal]
                                                            )?.max
                                                        );
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        : <div className='para-second-box'>

                                            <p> Please {isExistingCustomer ? "select customer" : "add customer details"} to see ranges and add result. </p>
                                        </div>
                                }
                                {/* <div className="result-second-box-parent d-flex justify-content-center">
                                    <div className="second-box-label-input">
                                        <label htmlFor="">
                                            Result
                                            <span>
                                                <i className="fa-solid fa-chevron-left"></i>
                                            </span>
                                        </label>
                                        <input
                                            type="text"
                                            value={
                                                selectedTest
                                                    ?.results[
                                                    calculateBiomarkerLengthUntilSelectedId(
                                                        index
                                                    )
                                                ]
                                                    ? selectedTest
                                                        ?.results[
                                                        calculateBiomarkerLengthUntilSelectedId(
                                                            index
                                                        )
                                                    ]?.result
                                                    : ""
                                            }
                                            onChange={(e) => {
                                                const result =
                                                    e.target.value;

                                                // Calculate percentage
                                                const percentage =
                                                    calculatePercentage(
                                                        result !== undefined
                                                            ? result
                                                            : 0,
                                                        biomarker?.[conditionalData?.reference]
                                                            ? JSON.parse(
                                                                biomarker?.[conditionalData?.reference]
                                                            )?.min
                                                            : 0,
                                                        biomarker?.[conditionalData?.reference]
                                                            ? JSON.parse(
                                                                biomarker?.[conditionalData?.reference]
                                                            )?.max
                                                            : 0
                                                    );


                                                const optimaMinPercentage =
                                                    calculatePercentage(
                                                        biomarker?.[conditionalData?.optimal]
                                                            ? JSON.parse(
                                                                biomarker?.[conditionalData?.optimal]
                                                            )?.min
                                                            : 0,
                                                        biomarker?.[conditionalData?.reference]
                                                            ? JSON.parse(
                                                                biomarker?.[conditionalData?.reference]
                                                            )?.min
                                                            : 0,
                                                        biomarker?.[conditionalData?.reference]
                                                            ? JSON.parse(
                                                                biomarker?.[conditionalData?.reference]
                                                            )?.max
                                                            : 0
                                                    );

                                                const optimaMaxpercentage =
                                                    calculatePercentage(
                                                        biomarker?.[conditionalData?.optimal]
                                                            ? JSON.parse(
                                                                biomarker?.[conditionalData?.optimal]
                                                            )?.max
                                                            : 0,
                                                        biomarker?.[conditionalData?.reference]
                                                            ? JSON.parse(
                                                                biomarker?.[conditionalData?.reference]
                                                            )?.min
                                                            : 0,
                                                        biomarker?.[conditionalData?.reference]
                                                            ? JSON.parse(
                                                                biomarker?.[conditionalData?.reference]
                                                            )?.max
                                                            : 0
                                                    );

                                                // console.log(percentage, optimaMinPercentage, optimaMaxpercentage);

                                                // Call your other function
                                                handleResultChange(
                                                    index,
                                                    result,
                                                    percentage,
                                                    optimaMinPercentage,
                                                    optimaMaxpercentage,
                                                    JSON.parse(
                                                        biomarker?.[conditionalData?.reference]
                                                    ).min,
                                                    JSON.parse(
                                                        biomarker?.[conditionalData?.reference]
                                                    ).max,
                                                    JSON.parse(
                                                        biomarker?.[conditionalData?.optimal]
                                                    )?.min,
                                                    JSON.parse(
                                                        biomarker?.[conditionalData?.optimal]
                                                    )?.max
                                                );
                                            }}
                                        />
                                    </div>
                                </div> */}






                                {/* <div class="para-second-box">
                                    <p>
                                        <span>
                                            Result can not be less
                                            than Ref.Min value.
                                        </span>
                                    </p>
                                </div> */}


                            </React.Fragment>
                        ))
                    }

                    <div className="upt-btn-report-handler">
                        <button className="upt-btn-report add-test-btn" onClick={handleClickSaveTest}>
                            {loader ? <CircularProgress size={20} /> : "Save"}{" "}

                        </button>
                    </div>
                </div>
            </div>
        </div>


    </>

    )
}

export default ExternalTest






