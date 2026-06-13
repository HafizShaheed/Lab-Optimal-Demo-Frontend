import React, {useState} from "react";
import Header from "../Components/Header/Header";
import { Link } from "react-router-dom";
import bannerhomeleftimg from "../assets/images/bannerhomeleftimg.png";
import Footer from "../Components/Footer/Footer";
import affiliateimg1 from "../assets/images/affiliateimg1.png";
import Faqleftimg from "../assets/images/Faqleftimg.png";
import Faqrightimg from "../assets/images/Faqrightimg.png";
import delivercorporation from "../assets/images/deliver-corporation.png";
import corporationimg2 from "../assets/images/corporationimg2.png";
import corporationimg3 from "../assets/images/corporationimg3.png";
import corporation4 from "../assets/images/corporation4.png";
function Corporate() {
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
        <span className="circle-left">
          <img src={Faqleftimg} alt="" />
        </span>
        <span className="circle-right">
          <img src={Faqrightimg} alt="" />
        </span>
        <div className="container-1600">
          <div className="row ">
            <div className="col-lg-7">
              <div className="baselinecontent">
                <h1>Corporate Wellness</h1>

                <p>
                  Elevate your company's commitment to employee well-being by
                  joining forces with optima stasis. By signing up your
                  organisation, you're unlocking a myriad of corporate
                  opportunities. Our comprehensive testing services provide a
                  proactive approach to health management, ensuring your
                  workforce stays in peak condition. The benefits extend beyond
                  individual well-being, contributing to a more productive and
                  engaged team.
                </p>

                <div className="d-flex enquire-btn-2">
                  <Link to="/contact" className="viewdemo viewtest">
                    {" "}
                    <span>Enquire Now</span>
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
      <section className="baseline-sec" style={{ background: "#FBF7EF" }}>
        <div className="container-1600">
          <div className="row mb-5 ez-test-order">
            <div className="col-lg-6 d-flex ez-test-order-specific">
              <div
                className="corporation-content"
                style={{ borderRadius: "16px 0px 0px 16px" }}
              >
                <h4>
                Easy test ordering <br/> and result delivery
                </h4>
              </div>
              <div className="corporation-img">
                <img src={delivercorporation} alt="" />
              </div>
            </div>
            <div className="col-lg-6 d-flex">
              <div className="corporation-img">
                <img src={corporationimg2} alt="" />
              </div>
              <div
                className="corporation-content"
                style={{ borderRadius: "0px 16px 16px 0px" }}
              >
                <h4>
                  Customised health <br /> screening programmes <br /> that meet
                  the <br />
                  needs of your <br /> workforce
                </h4>
              </div>
            </div>
          </div>
          <div className="row mb-5 ez-test-order">
            <div className="col-lg-6 d-flex ez-test-order-specific">
              <div className="corporation-img">
                <img src={corporationimg3} alt="" />
              </div>
              <div
                className="corporation-content"
                style={{ borderRadius: "0px 16px 16px 0px" }}
              >
                <h4>
                  Result tracking and <br /> display that is <br /> simple to
                  understand
                </h4>
              </div>
            </div>
            <div className="col-lg-6 d-flex">
              <div
                className="corporation-content"
                style={{ borderRadius: "16px 0px 0px 16px" }}
              >
                <h4>
                  Personalised guidance <br /> from qualified <br /> medical
                  experts
                </h4>
              </div>
              <div className="corporation-img">
                <img src={corporation4} alt="" />
              </div>
            </div>
          </div>
          <div className="row mb-5">
            <div className="col-lg-6 d-flex ez-test-order-specific">
              <div
                className="corporation-content"
                style={{ borderRadius: "16px 0px 0px 16px" }}
              >
                <h4>
                  Corporate reporting to <br /> draw attention to <br />{" "}
                  possible health hazards <br /> among your employees
                </h4>
              </div>
              <div className="corporation-img">
                <img src={delivercorporation} alt="" />
              </div>
            </div>
            <div className="col-lg-6 d-flex">
              <div className="corporation-img">
                <img src={corporationimg2} alt="" />
              </div>
              <div
                className="corporation-content"
                style={{ borderRadius: "0px 16px 16px 0px" }}
              >
                <h4>
                  Utilising data-driven <br /> insights to guide <br /> your
                  employee health <br /> initiatives
                </h4>
              </div>
            </div>
          </div>
          <div className="enquire-contetnt">
            <p className="enquire-details-1">
            Our corporate services provide data driven metrics to optimise the health and performance of your workforce.
            </p>
            <div className="d-flex justify-content-center">
              <Link to="/contact" className="viewdemo viewtest">
                {" "}
                <span>Enquire</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Corporate;
