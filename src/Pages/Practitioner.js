import React, {useState} from "react";
import Header from "../Components/Header/Header";
import { Link } from "react-router-dom";
import bannerhomeleftimg from "../assets/images/bannerhomeleftimg.png";
import Footer from "../Components/Footer/Footer";
import affiliateimg1 from "../assets/images/affiliateimg1.png";
import Faqleftimg from "../assets/images/Faqleftimg.png";
import digitalhealth from "../assets/images/digitalhealth.png";
import pracClinincs from "../assets/images/pracClinincs.png";
import solution1 from "../assets/images/solution1.png";
import solution2 from "../assets/images/solution2.png";
import solution3 from "../assets/images/solution3.png";
import solution4 from "../assets/images/solution4.png";
import solution5 from "../assets/images/solution5.png";
import solution6 from "../assets/images/solution6.png";
import practoptimaimg from "../assets/images/pract-optimaimg.png";

function Practitioner() {
  const [faqOpen,SetFaqOpen] =useState(false)
  const handleOpen =()=>{
    SetFaqOpen(true)
        // document.getElementById('yourElementId').style.display = 'none';

  }
  const handleFaqClose =()=>{
    SetFaqOpen(false)
  }

  return (
    <div className="about-innerpages">
    <div className="askquestion">
        <button className="ask-question-btn" onClick={handleOpen}>
          <Link>Ask a Question</Link>
        </button>
        {faqOpen && (
          <div className="banner-faq-form banner-faq-form-2">
            <form action="">
              <div className="quest-main">
                <h2>Make Your Question</h2>
                <button onClick={handleFaqClose}>
                  {" "}
                  <i class="fa-solid fa-circle-xmark"></i>
                </button>
              </div>
              <div>
                <input type="text" placeholder="Name" />
                <input type="text" placeholder="Email" />
                <textarea name=" " placeholder="Type your query"></textarea>
                <Link to="">Submit</Link>
              </div>
            </form>
          </div>
        )}
      </div>
      <Header />
      <section className="innerbanner ">
        <span className="left-ban-img">
          <img src={bannerhomeleftimg} alt="" />
        </span>
        <div className="container-1600">
          <div className="row ">
            <div className="col-lg-12">
              <div className="innerbannercontent">
                <h1>Work With Us</h1>
              </div>
              <div className="btns-optima">
                <div>
                  {/* <Link to="/TeamMember">Our Team</Link> */}
                  <div className="">
                    <Link to="/TeamMember" className="viewdemo viewtest">
                      {" "}
                      <span>Our Team</span>
                    </Link>
                  </div>
                </div>

                <div>
                  {/* <Link to="/Corporate" >
                    Corporate
                  </Link> */}
                  <div className="">
                    <Link to="/Corporate" className="viewdemo viewtest">
                      {" "}
                      <span>Corporate</span>
                    </Link>
                  </div>
                </div>
                <div>
                  {/* <Link to="/Affiliate">Affiliate </Link> */}
                  <div className="">
                    <Link to="/Affiliate" className="viewdemo viewtest">
                      {" "}
                      <span>Affiliate</span>
                    </Link>
                  </div>
                </div>

                <div>
                  {/* <Link to="/Affiliate" className="active">Practitioner </Link> */}
                  <div className="">
                    <Link to="/Practitioner" className="viewdemo viewtest">
                      {" "}
                      <span>Practitioner</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="baseline-sec">
        <div className="container-1600">
          <div className="row ">
            <div className="col-lg-7">
              <div className="baselinecontent">
                <h1 style={{ fontWeight: "600" }}>Serum</h1>
                <h1 className="second-head">
                  Simple testing solutions <br /> for our partners
                </h1>

                <p>
                  Pathology testing should be quick, easy, and hassle-free. Make
                  offering testing services to your clients simple with our
                  Diagnostics-as-a-Service (DaaS) platform.
                </p>

                <div className="enquire-btn-2">
                  <Link to="/contact" className="viewdemo viewtest">
                    {" "}
                    <span> Enquire </span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="baseline-img">
                <img src={affiliateimg1} alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="baseline-sec"
        style={{ background: "rgb(184 217 217 / 45%)" }}
      >
        <span className="circle-left">
          <img src={Faqleftimg} alt="" />
        </span>

        <div className="container-1600">
          <div className="row ">
            <div className="col-lg-5">
              <div className="baseline-img">
                <img src={practoptimaimg} alt="" />
              </div>
            </div>
            <div className="col-lg-7">
              <div className="baselinecontent">
                <h1 className="second-head second-head-2">Optima for practitioners</h1>

                <p>
                  Collaborating with Optima Stasis opens new doors for patient
                  care. By becoming a partnering health practitioner with Optima
                  Stasis, you'll gain seamless integration with our platform,
                  simplifying the ordering and management of pathology tests for
                  your patients. Data-driven insights are at your fingertips
                  with Optima Stasis. Our platform provides comprehensive
                  analytics and reporting, enabling you to gain valuable patient
                  health trends and drive improved treatment strategies.
                  Together, we'll elevate your practice to new heights. Join
                  Optima Stasis as a partnering health practitioner and redefine
                  pathology testing in the digital era. Together, we'll enhance
                  patient care, optimize workflows, and shape the future of
                  healthcare. Contact us today to embark on this transformative
                  partnership.
                </p>

                <div className="">
                  <Link to="/contact" className="viewdemo viewtest">
                    {" "}
                    <span> Join Now</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="baseline-sec">
        <div className="container-1600">
          <h2 className="solution-title">
            A reliable solution to all your problems
          </h2>
          <div className="row mb-5 mt-4 detailed-divisions">
            <div className="col-lg-4 col-12">
              <div className="box-Solution">
                <img src={solution1} alt="" />
                <p>
                  A platform designed for simplicity with easy practitioner test
                  ordering.
                </p>
              </div>
            </div>
            <div className="col-lg-4 mb-4">
              <div className="box-Solution">
                <img src={solution2} alt="" />
                <p>Reporting by our doctors, or you can provide your own.</p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="box-Solution">
                <img src={solution3} alt="" />
                <p>
                  Ready-made or bespoke tests. Over 200 blood, urine, stool and
                  saliva tests.
                </p>
              </div>
            </div>
            <div className="col-lg-4 detailed-pract-specific">
              <div className="box-Solution">
                <img src={solution4} alt="" />
                <p>
                  Access award-winning customer service by phone, email, or live
                  chat.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="box-Solution">
                <img src={solution5} alt="" />
                <p>Access to our nationwide phlebotomy network.</p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="box-Solution">
                <img src={solution6} alt="" />
                <p>
                  Practitioner portal to help manage clients and referrals, with
                  easy reporting for you and your clients.
                </p>
              </div>
            </div>
          </div>
          <div className="row mb-5 digi-health-detail">
            <div className="col-lg-6 d-flex">
              <div
                className="praFrontcon"
                style={{ borderRadius: "16px", width: "100%" }}
              >
                <h2>Digital Health</h2>
                <h5>Simple, scalable solutions for your problems</h5>
                <p className="prafrontcon-first-detail">
                  We simplify blood testing by providing a single, simple-to-use
                  solution, freeing up your time so you can concentrate on
                  expanding your company.
                </p>{" "}
                <br />
                <p>
                  We provide adaptable solutions to scale your company through
                  managing clients, referrals and data.
                </p>
              </div>
            </div>
            <div className="col-lg-6 ">
              <div className="corporation-img" style={{ width: "100%" }}>
                <img width={100} src={digitalhealth} alt="" />
              </div>
            </div>
          </div>
          <div className="row mb-5">
            <div className="col-lg-6 ">
              <div className="corporation-img" style={{ width: "100%" }}>
                <img width={100} src={pracClinincs} alt="" />
              </div>
            </div>
            <div className="col-lg-6 d-flex">
              <div
                className="praFrontcon"
                style={{ borderRadius: "16px", width: "100%" }}
              >
                <h2>Practitioners & Clinics</h2>
                <h5>Access In-Clinic Remote Blood Tests</h5>
                <p className="prafrontcon-first-detail">
                  With our approved laboratory partners, you can provide
                  routine, diagnostic, and speciality testing to your patients.
                </p>{" "}
                <br />
                <p>
                  You can offer both in-clinic and remote testing with our
                  adaptable choices for venous and test kits, and if necessary,
                  you can also utilise our nationwide phlebotomy network.
                </p>
              </div>
            </div>
          </div>

          <div className="row mb-5 digi-health-detail">
            <div className="col-lg-6 d-flex">
              <div
                className="praFrontcon"
                style={{ borderRadius: "16px", width: "100%" }}
              >
                <h2>Group & Sports Teams</h2>
                <h5>Group data and insights at your fingertips</h5>
                <p className="prafrontcon-first-detail">
                We take the hassle out of analysis by providing you with group data and insights so you can focus on implementation. 
                </p>{" "}
                <br />
                <p>
                We provide individual and group analytics to help you take your team to the next level. 
                </p>
              </div>
            </div>
            <div className="col-lg-6 ">
              <div className="corporation-img" style={{ width: "100%" }}>
                <img width={100} src={digitalhealth} alt="" />
              </div>
            </div>
          </div>
          <div className="row mb-5 ">
            <div className="col-lg-6 ">
              <div className="corporation-img" style={{ width: "100%" }}>
                <img width={100} src={pracClinincs} alt="" />
              </div>
            </div>
            <div className="col-lg-6 d-flex">
              <div
                className="praFrontcon"
                style={{ borderRadius: "16px", width: "100%" }}
              >
                <h2>Trials & Public Health </h2>
                <h5>Launch extensive community trials and testing programmes</h5>
                <p className="prafrontcon-first-detail">
                With our remote blood testing systems, we support clinical trial research, pilot programmes, and patient monitoring. To meet your needs, our systems are quality assured to the highest standards.
                </p>{" "}
                <br />
                <p>
                You can accomplish your goals at scale and more quickly than you ever would have imagined with our solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Practitioner;
