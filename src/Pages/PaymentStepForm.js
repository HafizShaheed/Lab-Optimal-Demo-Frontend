import React, { useState } from 'react';
import Header from "../Components/Header/Header";
import { Link } from 'react-router-dom';
import VisaIcon from "../assets/images/visa-icon.png";
import TabletPayImg from "../assets/images/tablet-payment.png";
import GreenishLogoModal from "../assets/images/greenish-logo-modal.png";

const PaymentStepForm = () => {
    const [step, setStep] = useState(1);
    const [innerstep, setInnerStep] = useState(1);

    const handleNext = () => {
        setStep(step + 1);
    };

    const handlePrevious = () => {
        setStep(step - 1);
    };


    const handleNextInner = () => {
        setInnerStep(innerstep + 1);
    };

    const handlePreviousInner = () => {
        setInnerStep(innerstep - 1);
    };

    // const getProgressBarWidth = () => {
    //     if (step === 1) {
    //         return '0%';
    //     } else if (step === 2) {
    //         return '50%';
    //     } else if (step === 3) {
    //         return '100%';
    //     }
    // };

    const [isOpen, setIsOpen] = useState(false);

    const openModal = () => {
        setIsOpen(true);
    };

    const closeModal = () => {
        setIsOpen(false);
    };


    const [checked, setChecked] = useState(false);

    const toggleChecked = () => {
        setChecked(!checked);
    };
    return (
        <>
            <Header />
            <section className="payment-step-form-sec">
                <div className="payment-step-form-content-parent">
                    <div className="flex items-center position-relative payment-step-circle-and-pg-bar-parent">
                        {[1, 2, 3].map((index) => (
                            <span key={index} className={`payment-step-circle d-flex align-items-center justify-content-center position-absolute ${step === index ? 'payment-step-circle-active' : ''}`}>
                                {index < 10 ? `0${index}` : index}
                            </span>
                        ))}
                        <div className="payment-step-progress-bar-parent" style={{ height: '7px', backgroundColor: '#ddd' }}>
                            {/* <div style={{ width: getProgressBarWidth(), height: '100%', backgroundColor: 'blue' }}></div> */}
                        </div>
                    </div>
                    <div className="row payment-step-form-row-parent">
                        {step === 1 && (
                            <>
                                <div className="col-lg-6 px-0">
                                    <div className="bg-white payment-step-form-left-side">
                                        {innerstep === 1 && (
                                            <div>
                                                <div className="d-flex flex-column ">
                                                    <h3 className="payment-step-form-top-heading">Create Account</h3>
                                                    <span className='have-an-acc my-2'>Already have an account?<button onClick={handleNextInner} className='have-an-acc-action' type="button">Sign-in here</button></span>
                                                </div>
                                                <div className="d-flex flex-column gap-1">
                                                    <div className="payment-step-form-label-inp-grid">
                                                        <div className="">
                                                            <label className="w-100 mb-1 payment-step-form-label" htmlFor="one">First Name</label>
                                                            <input className="w-100 payment-step-form-input" type="text" id="one" />
                                                        </div>
                                                        <div className="">
                                                            <label className="w-100 mb-1 payment-step-form-label" htmlFor="oneone">Last Name</label>
                                                            <input className="w-100 payment-step-form-input" type="text" id="oneone" />
                                                        </div>
                                                    </div>
                                                    <div className="w-full">
                                                        <div className="">
                                                            <label className="w-100 mb-1 payment-step-form-label" htmlFor="two">Email Address</label>
                                                            <input className="w-100 payment-step-form-input" type="email" id="two" />
                                                        </div>
                                                    </div>
                                                    <div className="payment-step-form-label-inp-grid">
                                                        <div className="">
                                                            <label className="w-100 mb-1 payment-step-form-label" htmlFor="three">Password</label>
                                                            <input className="w-100 payment-step-form-input" type="password" id="three" />
                                                        </div>
                                                        <div className="">
                                                            <label className="w-100 mb-1 payment-step-form-label" htmlFor="four">Confirm Password</label>
                                                            <input className="w-100 payment-step-form-input" type="password" id="four" />
                                                        </div>
                                                    </div>
                                                    <div className="payment-step-form-label-inp-grid">
                                                        <div className="">
                                                            <label className="w-100 mb-1 payment-step-form-label" htmlFor="five">Gender</label>
                                                            <select className="w-100 payment-step-form-input cursor-pointer" id="five">
                                                                <option>Male</option>
                                                                <option>Female</option>
                                                                <option>Other</option>
                                                            </select>
                                                        </div>
                                                        <div className="">
                                                            <label className="w-100 mb-1 payment-step-form-label" htmlFor="six">Date of Birth</label>
                                                            <input className="w-100 payment-step-form-input" type="date" id="six" />
                                                        </div>
                                                    </div>
                                                    <div className="payment-step-form-label-inp-grid">
                                                        <div className="">
                                                            <label className="w-100 mb-1 payment-step-form-label" htmlFor="seven">State</label>
                                                            <input className="w-100 payment-step-form-input" type="text" id="seven" />
                                                        </div>
                                                        <div className="">
                                                            <label className="w-100 mb-1 payment-step-form-label" htmlFor="eight">City</label>
                                                            <input className="w-100 payment-step-form-input" type="text" id="eight" />
                                                        </div>
                                                    </div>
                                                    <div className="w-full">
                                                        <div className="">
                                                            <label className="w-100 mb-1 payment-step-form-label" htmlFor="nine">Address</label>
                                                            <input className="w-100 payment-step-form-input" type="text" id="nine" />
                                                        </div>
                                                    </div>
                                                    <div className="payment-step-form-label-inp-grid">
                                                        <div className="">
                                                            <label className="w-100 mb-1 payment-step-form-label payment-step-form-input-number" htmlFor="ten">Zipcode</label>
                                                            <input className="w-100 payment-step-form-input" type="number" id="ten" />
                                                        </div>
                                                        <div className="">
                                                            <label className="w-100 mb-1 payment-step-form-label payment-step-form-input-number" htmlFor="eleven">Number</label>
                                                            <input className="w-100 payment-step-form-input" type="number" id="eleven" />
                                                        </div>
                                                    </div>
                                                    <div className="d-flex align-itmes-center gap-1 my-2">
                                                        <label className="checkbox-container">
                                                            <input
                                                                type="checkbox"
                                                                checked={checked}
                                                                onChange={toggleChecked}
                                                                className="checkbox-input"
                                                            />
                                                            <span className="checkbox-custom"></span>
                                                        </label>
                                                        <span className='have-an-acc'>I have agree to the<span className='have-an-acc-action'>Terms & Conditions</span></span>
                                                    </div>
                                                </div>
                                                <button className="payment-step-form-btn-btm" onClick={handleNext} type="button">Sign up</button>
                                            </div>
                                        )}
                                        {innerstep === 2 && (
                                            <div>
                                                <div className="d-flex flex-column ">
                                                    <h3 className="payment-step-form-top-heading">Create Account</h3>
                                                    <span className='have-an-acc my-2'>Don't have an account?<button onClick={handlePreviousInner} className='have-an-acc-action' type="button">Create an account</button></span>
                                                </div>
                                                <div className="d-flex flex-column gap-1">
                                                    <div className="w-full">
                                                        <div className="">
                                                            <label className="w-100 mb-1 payment-step-form-label" htmlFor="two">Email Address</label>
                                                            <input className="w-100 payment-step-form-input" type="email" id="two" />
                                                        </div>
                                                    </div>
                                                    <div className="w-full">
                                                        <div className="">
                                                            <label className="w-100 mb-1 payment-step-form-label" htmlFor="nine">Password</label>
                                                            <input className="w-100 payment-step-form-input" type="text" id="nine" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <button className="payment-step-form-btn-btm mt-3" onClick={handleNext} type="button">Sign in</button>
                                            </div>
                                        )}

                                    </div>
                                </div>
                                <div className="col-lg-6 px-0">
                                    <div className="payment-step-form-right-side">
                                        <div className="d-flex flex-column gap-3">
                                            <h3 className="payment-step-form-top-heading">Order Summary</h3>
                                            <img className='payment-step-form-right-img' src={TabletPayImg} alt="" />
                                            <div className='flex flex-column'>
                                                <h4 className='access-plan'> All Access Plan</h4>
                                                <p className='access-plan-para'>Subscribers to Optima Stasis receive exclusive benefits, including a detailed overview of their health and heart profile, personalized health checkups, and tailored recommendations. These features are designed to enhance their health management experience and provide valuable insights for maintaining a healthy lifestyle.</p>
                                            </div>
                                            <div className="annual-subs-parent annual-subs-parent-border d-flex align-items-center justify-content-between">
                                                <h4 className='access-plan mb-0'>Annual Subscription</h4>
                                                <h4 className='access-plan mb-0' style={{ fontWeight: "600" }}>$97 / year</h4>
                                            </div>
                                            <div className="annual-subs-parent d-flex align-items-center justify-content-between">
                                                <h4 className='access-plan mb-0' style={{ fontWeight: "600" }}>Total</h4>
                                                <h4 className='access-plan mb-0' style={{ fontWeight: "600" }}>$97</h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                        {step === 2 && (
                            <>
                                <div className="col-lg-6 px-0">
                                    <div className="bg-white payment-step-form-left-side">
                                        <div>
                                            <div className="d-flex flex-column ">
                                                <h3 className="payment-step-form-top-heading">Payment Method</h3>
                                                <span className='have-an-acc my-2'>Please enter your details below to complete your purchase</span>
                                            </div>
                                            <div className='d-flex flex-column'>
                                                <div className="payment-step-form-label-inp-grid">
                                                    <div className="">
                                                        <label className="w-100 mb-1 payment-step-form-label" htmlFor="one">First Name</label>
                                                        <input className="w-100 payment-step-form-input" type="text" id="one" />
                                                    </div>
                                                    <div className="">
                                                        <label className="w-100 mb-1 payment-step-form-label" htmlFor="oneone">Last Name</label>
                                                        <input className="w-100 payment-step-form-input" type="text" id="oneone" />
                                                    </div>
                                                </div>
                                                <div className="payment-step-form-label-inp-grid">
                                                    <div className="">
                                                        <label className="w-100 mb-1 payment-step-form-label" htmlFor="Two">Card Number</label>
                                                        <div className='position-relative'>
                                                            <input className="w-100 payment-step-form-input" type="text" id="Two" />
                                                            <img className='VisaIcon position-absolute VisaIconfield' src={VisaIcon} alt="" />
                                                        </div>
                                                    </div>
                                                    <div className="d-flex justify-content-between">
                                                        <div style={{ width: "48%" }} className="">
                                                            <label className="w-100 mb-1 payment-step-form-label" htmlFor="Three">Expiry Date</label>
                                                            <input className="w-100 payment-step-form-input" type="text" id="Three" />
                                                        </div>
                                                        <div style={{ width: "48%" }} className="">
                                                            <label className="w-100 mb-1 payment-step-form-label" htmlFor="Four"> CVV</label>
                                                            <input className="w-100 payment-step-form-input" type="text" id="Four" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="payment-step-form-label-inp-grid">
                                                    <div className="">
                                                        <label className="w-100 mb-1 payment-step-form-label" htmlFor="Five">Country</label>
                                                        <input className="w-100 payment-step-form-input" type="text" id="Five" />
                                                    </div>
                                                    <div className="">
                                                        <label className="w-100 mb-1 payment-step-form-label" htmlFor="Six">Postal/Zip</label>
                                                        <input className="w-100 payment-step-form-input" type="text" id="Six" />
                                                    </div>
                                                </div>
                                            </div>
                                            <button className="payment-step-form-btn-btm mt-3" onClick={handleNext} type="button">Payment</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 px-0">
                                    <div className="payment-step-form-right-side">
                                        <div className="d-flex flex-column gap-3">
                                            <h3 className="payment-step-form-top-heading">Order Summary</h3>
                                            <img className='payment-step-form-right-img' src={TabletPayImg} alt="" />
                                            <div className='flex flex-column'>
                                                <h4 className='access-plan'> All Access Plan</h4>
                                                <p className='access-plan-para'>Subscribers to Optima Stasis receive exclusive benefits, including a detailed overview of their health and heart profile, personalized health checkups, and tailored recommendations. These features are designed to enhance their health management experience and provide valuable insights for maintaining a healthy lifestyle.</p>
                                            </div>
                                            <div className="annual-subs-parent annual-subs-parent-border d-flex align-items-center justify-content-between">
                                                <h4 className='access-plan mb-0'>Annual Subscription</h4>
                                                <h4 className='access-plan mb-0' style={{ fontWeight: "600" }}>$97 / year</h4>
                                            </div>
                                            <div className="annual-subs-parent d-flex align-items-center justify-content-between">
                                                <h4 className='access-plan mb-0' style={{ fontWeight: "600" }}>Total</h4>
                                                <h4 className='access-plan mb-0' style={{ fontWeight: "600" }}>$97</h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                        {step === 3 && (
                            <>
                                <div className="col-lg-6 px-0">
                                    <div className="bg-white payment-step-form-left-side">
                                        <div>
                                            <div className="d-flex flex-column ">
                                                <h3 className="payment-step-form-top-heading">Confirm Payment</h3>
                                                <span className='have-an-acc my-2'>Your order has been confirmed</span>
                                            </div>
                                            <div className="d-flex flex-column first-last-name-box">
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <span className='first-name-last-name-text'>First Name</span>
                                                    <span className='first-name-last-name-text'>John</span>
                                                </div>
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <span className='first-name-last-name-text'>Last Name</span>
                                                    <span className='first-name-last-name-text'>Smith</span>
                                                </div>
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <span className='first-name-last-name-text'>Payment</span>
                                                    <span className='first-name-last-name-text'><img className='VisaIcon' src={VisaIcon} alt="" /></span>
                                                </div>
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <span className='first-name-last-name-text'>Shipping Address</span>
                                                    <span className='first-name-last-name-text'>Lorem ipsum, ipsum</span>
                                                </div>
                                            </div>
                                            <button className="payment-step-form-btn-btm mt-3" onClick={openModal} type="button">Confirm Payment</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 px-0">
                                    <div className="payment-step-form-right-side">
                                        <div className="d-flex flex-column gap-3">
                                            <h3 className="payment-step-form-top-heading">Order Summary</h3>
                                            <img className='payment-step-form-right-img' src={TabletPayImg} alt="" />
                                            <div className='flex flex-column'>
                                                <h4 className='access-plan'> All Access Plan</h4>
                                                <p className='access-plan-para'>Subscribers to Optima Stasis receive exclusive benefits, including a detailed overview of their health and heart profile, personalized health checkups, and tailored recommendations. These features are designed to enhance their health management experience and provide valuable insights for maintaining a healthy lifestyle.</p>
                                            </div>
                                            <div className="annual-subs-parent annual-subs-parent-border d-flex align-items-center justify-content-between">
                                                <h4 className='access-plan mb-0'>Annual Subscription</h4>
                                                <h4 className='access-plan mb-0' style={{ fontWeight: "600" }}>$97 / year</h4>
                                            </div>
                                            <div className="annual-subs-parent d-flex align-items-center justify-content-between">
                                                <h4 className='access-plan mb-0' style={{ fontWeight: "600" }}>Total</h4>
                                                <h4 className='access-plan mb-0' style={{ fontWeight: "600" }}>$97</h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </section>
            {isOpen && (
                <div className="confirm-modal">
                    <div className="confirm-modal-content d-flex flex-column align-items-center justify-content-center text-center">
                        <img src={GreenishLogoModal} alt="" />
                        <h2 style={{textTransform: "uppercase"}} className='modal-payment-heading'>you have subscribed <br />
                            for premium</h2>
                        <Link className='payment-step-form-btn-btm' to="/">Back To Home</Link>
                    </div>
                </div>
            )}
        </>
    )
}

export default PaymentStepForm;