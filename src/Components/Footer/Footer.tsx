import React from 'react'
import footerlogo from '../../assets/images/footerlogo.png'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { faEnvelope } from '@fortawesome/free-solid-svg-icons'


function Footer() {
    const location = useLocation();
    return (
        <>
            <footer>
                <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .85 }} className="footer">
                    <div className="container-1600">
                        <div className="main-footer">
                            <div className="footer-first-grid">
                                <div className="footer-logo">
                                    <img src={footerlogo} alt="" />
                                </div>
                                <div className="inputBox fo-brdr footer-serch">
                                    <i className="fa-solid fa-magnifying-glass"></i><input type="text" placeholder="Search for a Test" />
                                </div>
                            </div>
                            <div className="footer-itms-grid">
                                <div className="link">
                                    <ul className="links-list">
                                        <li >
                                            <Link to="/About">About us</Link>
                                        </li>
                                        <li >
                                            <Link to="/Contact">Contact Us</Link>
                                        </li>
                                        <li >
                                            <Link to="">Work with us</Link>
                                        </li>
                                        <li >
                                            <Link to="">Privacy & Terms</Link>
                                        </li>
                                    </ul>
                                    <div className="vl-fo"></div>
                                </div>

                                <div className="link link-two">
                                    <ul className="links-list">
                                    <li >
                                            <Link to="/HealthHub">Health Hub</Link>
                                        </li>
                                        <li >
                                            <Link to="/Products">Product</Link>
                                        </li>
                                        <li >
                                            <Link to="/Faqs">FAQ</Link>
                                        </li>
                                        <li >
                                            <Link to="/TeamMember">Our Team</Link>
                                        </li>
                                    </ul>
                                    <div className="vl-fo"></div>
                                </div>
                                <div className="social">
                                    <div className="grid-col2_divider">
                                        <div className="qa-btn">
                                        <Link to="/Faqs">Ask a question</Link>
                                        </div>
                                        <div className="footer-inner-third">
                                            <h4>FOLLOW US</h4>
                                            {/* <FontAwesomeIcon icon={faEnvelope} />
                                            <FontAwesomeIcon icon={faFacebook} /> */}
                                            {/* <i className="fa-brands fa-instagram"></i> */}
                                            <ul className="React-icn-parents">
                                                <li><a href="https://www.facebook.com/profile.php?id=61554845069196"><i className="fa-brands fa-facebook-f"></i></a></li>
                                                <li><a href="https://www.instagram.com/optimastasis/"><i className="fa-brands fa-instagram"></i></a></li>
                                              
                                            
                                                <li><a href="https://www.linkedin.com/company/optima-stasis"><i className="fa-brands fa-linkedin-in"></i></a></li>
                                            </ul>
                                        </div>
                                        <div className="vl-fo"></div>
                                    </div>
                                </div>
                                <div className="address">
                                    <div className="btn loginbt">
                                        <Link to="/Login">Login</Link>
                                    </div>
                                    {/* <div className="sign-btn">
                                        <Link to="/Register">Sign up</Link>
                                    </div> */}
                         
                                </div>
                                
                            </div>

                            <div className="foot-info">
                            <p>The service we provide is not intended to be a substitute for medical advice. Always seek the help of your doctor or qualified health professionals with questions you may have regarding your health. </p>
                            </div>
                            <div className="vl"></div>

                            <div className="copyright">
                                <span>COPYRIGHT © 2024 . All Rights Reserved</span>
                            </div>
                        </div>
                    </div>
                </motion.section>
            </footer>
        </>
    )
}

export default Footer