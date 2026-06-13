import React from 'react'
import HomeBloodTest1 from "../assets/images/HomeBloodTest1.png";
import HomeBloodTest2 from "../assets/images/HomeBloodTest2.png";
import HomeOnlineOrder from "../assets/images/HomeOnlineOrder.png";
import HomeBloodTest1hover from "../assets/images/HomeBloodTest1hover.png";
import HomeBloodTest2hover from "../assets/images/HomeBloodTest2hover.png";
import HomeOnlineOrderhover from "../assets/images/HomeOnlineOrderhover.png";
import { Link } from 'react-router-dom';
function HowWork() {
    return (
        <div>
            <section className="how-work-sec">
                <div className="container-1600">
                    <h2

                    >
                        How it Works
                    </h2>
                    <div className="grid-nav3">
                        <div

                            className="grid-col workBox"
                        >
                            <div className="psotbox">
                                <img src={HomeOnlineOrder} alt="online-order" />
                                <img src={HomeOnlineOrderhover} alt="online-order" />
                            </div>
                            <span className="circlemain">01</span>
                            <h4>Order Online</h4>
                            <p>
                            Simply upload previous lab reports <br/> or purchase one of our tests.
                            </p>
                            {/* <Link to="/Products" className="btn how-btn">
                                Order Now
                            </Link> */}
                                 <div  className="d-flex justify-content-center mt-4">
                            <Link to="/Products" className="viewdemo viewtest">
                             
                                <span className="">   Order Now</span>
                            </Link>
                            </div>

                        </div>
                        <div

                            className="grid-col workBox"
                        >
                            <div className="psotbox">
                                <img src={HomeBloodTest1} alt="online-order" />
                                <img src={HomeBloodTest1hover} alt="online-order" />
                            </div>
                            <span className="circlemain">02</span>
                            <h4>Collect your sample</h4>
                            <p>
                            Head to your closest pathology centre to <br/> collect your sample whenever it suits you.
                            </p>
                            <div  className="d-flex justify-content-center mt-4">
                            <Link to="/Collection" className="viewdemo viewtest">
                             
                                <span className="">   Find a Centre</span>
                            </Link>
                            </div>
                        </div>
                        <div

                            className="grid-col workBox"
                        >
                            <div className="psotbox">
                                <img src={HomeBloodTest2} alt="online-order" />
                                <img src={HomeBloodTest2hover} alt="online-order" />
                            </div>
                            <span className="circlemain">03</span>
                            <h4>Get your results</h4>
                            <p>
                            Get your results on your secure account with <br/> advice from expert medical professionals.
                            </p>
                            {/* <Link to="/login" className="btn how-btn">
                                Login
                            </Link> */}
                              <div  className="d-flex justify-content-center mt-4">
                            <Link to="/login" className="viewdemo viewtest">
                             
                                <span className="">  Login</span>
                            </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default HowWork
