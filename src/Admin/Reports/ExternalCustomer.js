import React, { useState, useEffect } from 'react'

const ExternalCustomer = ({ customerData, setcustomerData }) => {
    console.log("customerData>>>", customerData)


    // CONTINUE WORKING ON VALIDATIONS LATER
    const handleCustomerDataChange = (e, key, value) => {
        console.log("handleCustomerDataChange>>>", key, value, value.length)
        if (value.length > 40) {
            return
        }
        if (value == "") {
            console.log("empty>>>")
            setcustomerData({ ...customerData, [key]: value });
            return
        }

        let isValid = true;
        let errorMessage = '';

        const regexPatterns = {
            firstName: /^[A-Za-z]+$/,
            lastName: /^[A-Za-z]+$/,
            // email: /^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/,
            postCode: /^\d{0,4}$/,
            // postCode: /^[0-9]+$/,
            // postCode: /^([0-9]{1,4})+$/,
            // phone: /^$|^[0-9+]+$/,
            phone: /^$|^(\+[0-9]{1,12}|[0-9]{1,12})$/

        };

        if (regexPatterns.hasOwnProperty(key)) {
            console.log("checking>>>", regexPatterns[key])
            isValid = regexPatterns[key].test(value);
            errorMessage = isValid ? '' : 'Invalid input';
        }
        if (!isValid) {
            console.log("rejected>>>")
            console.log(errorMessage);
            setcustomerData({ ...customerData, [key]: value.slice(0, -1) })
        }
        else if (isValid) {
            console.log("accepted>>>")
            setcustomerData({ ...customerData, [key]: value });
        }
    }

    // const handleCustomerDataChange = (key, value) => {
    //     console.log("handleCustomerDataChange>>>", key, value)
    //     if (value.length > 40) {
    //         return
    //     }
    //     const numericKeys = ['postCode', 'phone']; // Add keys that should be numeric here
    //     // const numberRegex = /^[0-9]+$/;
    //     const numberRegex = /^$|^[0-9]+$/;
    //     if (numericKeys.includes(key)) {
    //         if (!numberRegex.test(value)) {
    //             // If the value contains non-numeric characters, do not update customerData
    //             console.log("Value should contain only numbers");
    //             return;
    //         }
    //     }
    //     setcustomerData({ ...customerData, [key]: value })
    // }
    useEffect(() => {
        console.log("useeffect >>>", customerData)
    })

    return (
        <div className="right-first-box-customer-add-test mt-4">
            <h5 className="text-white mb-0 cust-report-head">
                Customer Details
            </h5>
            <div className="body-right-first-box-customer-add-test-header cust-report-detail-main">
                <div className="customer-add-test-input-label-parent">
                    <label htmlFor="firstName">First Name</label>
                    <input type="text" placeholder="First Name" name='firstName' value={customerData.firstName} onChange={(e) => { e.preventDefault(); handleCustomerDataChange(e, "firstName", e.target.value) }} />
                </div>
                <div className="customer-add-test-input-label-parent">
                    <label htmlFor="lastName">Last Name</label>
                    <input type="text" placeholder="Last  Name" name='lastName' value={customerData.lastName} onChange={(e) => handleCustomerDataChange(e, "lastName", e.target.value)} />
                </div>
                <div className="customer-add-test-input-label-parent">
                    <label htmlFor="email">Email Address</label>
                    <input type="email" placeholder="Email Address" name='email' value={customerData.email} onChange={(e) => handleCustomerDataChange(e, "email", e.target.value)} />
                </div>
                <div className="customer-add-test-input-label-parent">
                    <label htmlFor="">Sex</label>
                    <div className="sex-btns ">
                        <button
                            className={`sex-btns-specific ${customerData.sex === "Male" ? "sex-btn-active" : ""}`}
                            onClick={(e) => handleCustomerDataChange(e, "sex", "Male")}
                        >
                            Male
                        </button>{" "}
                        <button
                            className={`sex-btns-specific ${customerData?.sex === "Female" ? "sex-btn-active" : ""}`}
                            onClick={(e) => handleCustomerDataChange(e, "sex", "Female")}
                        >
                            Female
                        </button>
                    </div>
                </div>
                <div className="customer-add-test-input-label-parent">
                    <label htmlFor="dob">DOB</label>
                    <input type="date" placeholder="DOB" name='dob' value={customerData.dob} onChange={(e) => handleCustomerDataChange(e, "dob", e.target.value)} />
                </div>
                <div className="customer-add-test-input-label-parent">
                    <label htmlFor="state">State</label>
                    <input
                        type="text"
                        placeholder="State"
                        name='state' value={customerData.state} onChange={(e) => handleCustomerDataChange(e, "state", e.target.value)}
                    />
                </div>
                <div className="customer-add-test-input-label-parent">
                    <label htmlFor="city">City</label>
                    <input
                        type="text"
                        placeholder="City"
                        name='city' value={customerData.city} onChange={(e) => handleCustomerDataChange(e, "city", e.target.value)}
                    />
                </div>
                <div className="customer-add-test-input-label-parent">
                    <label htmlFor="address">Address</label>
                    <input
                        type="text"
                        placeholder="Address"
                        name='address' value={customerData.address} onChange={(e) => handleCustomerDataChange(e, "address", e.target.value)}
                    />
                </div>
                <div className="customer-add-test-input-label-parent">
                    <label htmlFor="postCode">Postal Code</label>
                    <input
                        type="text"
                        placeholder="Postal Code"
                        name='postCode'
                        value={customerData?.postCode}
                        onChange={(e) => handleCustomerDataChange(e, "postCode", e.target.value)}
                    />
                </div>
                <div className="customer-add-test-input-label-parent">
                    <label htmlFor="phone">Phone</label>
                    {/* <input
                        type="text"
                        placeholder="Phone"
                        name='phone'
                        value={customerData.phone}
                        onChange={(e) => handleCustomerDataChange("phone", e.target.value)}
                    /> */}
                    <input
                        type="text"
                        placeholder="Phone"
                        name='phone'
                        value={customerData?.phone}
                        onChange={(e) => { e.preventDefault(); handleCustomerDataChange(e, "phone", e.target.value); }}
                        onFocus={() => {
                            if (!customerData?.phone) {
                                setcustomerData({ ...customerData, phone: '+61' });
                            }
                        }}
                        onBlur={() => {
                            if (customerData?.phone === '+61') {
                                setcustomerData({ ...customerData, phone: '' });
                            }
                        }}
                    />
                </div>
            </div>
        </div>
    )
}

export default ExternalCustomer
