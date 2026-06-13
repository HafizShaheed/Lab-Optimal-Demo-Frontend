import React, {useState} from "react";
import Header from "../Components/Header/Header";
import { Link } from "react-router-dom";
import bannerhomeleftimg from "../assets/images/bannerhomeleftimg.png";
import Footer from "../Components/Footer/Footer";
import affilateimg from "../assets/images/affilateimg.png";
function Affiliate() {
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

      <section className="Affiliatesec">
        <div className="container-1600">
          <div className="affilatecon">
            <img src={affilateimg} alt="" />
            <h5>Affiliate</h5>
          </div>
          <div className="enquire-contetnt">
            <p style={{ color: "var(--Slate)" }}>
              Join our Affiliate Program and help shape the future of health!
              Collaborate with Optima Stasis to provide your audience access to
              advanced at-home blood testing and personalized health insights.
              Be a part of promoting proactive wellness while expanding your
              platform's offerings. Benefit from seamless integration, dedicated
              support, and a shared commitment to empowering healthier
              lifestyles.
            </p>

            <ul>
              <li>Increase your professional value by easily incorporating our services into your platform!</li>
              <li>Access our support and resources for effective promotion, ensuring a collaborative and mutually beneficial partnership. </li>
              <li>We enable you to generate earnings of 10% commission on customer referrals through links and banners. </li>
            </ul>

            <div className="d-flex justify-content-center enquire-btn-2">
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

export default Affiliate;
