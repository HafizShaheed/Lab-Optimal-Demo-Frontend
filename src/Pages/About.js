import React, { useEffect ,useState} from "react";
import Slider from "react-slick";
import { Link, useLocation } from "react-router-dom";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import vid1 from "../assets/video/aboutbannervideo.mp4";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import putthetest from "../../src/assets/images/putthetest.png"
function About() {
  const [faqOpen,SetFaqOpen] =useState(false)
  const handleOpen =()=>{
    SetFaqOpen(true)
        // document.getElementById('yourElementId').style.display = 'none';

  }
  const handleFaqClose =()=>{
    SetFaqOpen(false)
  }



  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  var settings3 = {
    slidesToShow: 3,
    infinite: true,
    dots: false,
    arrows: false,
    slidesToScroll: 1,
    centerMode: true,
    arrows: false,
    dots: false,
    speed: 300,
    centerPadding: "20px",
    infinite: true,
    autoplaySpeed: 5000,
    autoplay: true,

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          initialSlide: 2,
          centerMode: true,
          centerPadding: "0",

        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: "0",


        },
      },
    ],
  };

  var settings4 = {
    slidesToShow: 3,
    infinite: true,
    dots: false,
    arrows: false,
    slidesToScroll: 1,
    centerMode: true,
    arrows: false,
    dots: false,
    speed: 300,
    centerPadding: "20px",
    infinite: true,
    autoplaySpeed: 5000,
    autoplay: true,

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          initialSlide: 2,
          centerMode: true,
          centerPadding: "0",


        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: "0",


        },
      },
    ],
  };

  return (
    <main>
      <Header />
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

      <section className="about-sec-banner">
        <span className="left-ban-img">
          <img
            src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/bannerhomeleftimg.png"
            alt=""
          />
        </span>
        <div className="row">
          <div className="col-lg-7">
            <div className="banneraboutcontent">
              <h1>
                We Exist to Put Your Health Back Into Your <span>Hands</span>
              </h1>
              <p>
                We understand that your health is a deeply personal story, and
                we're here to empower you with the knowledge and understanding
                needed to make informed decisions about your well-being.
              </p>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="banneraboutvideo">
              <video className="fullscreen" src={vid1} muted autoPlay />
            </div>
          </div>
        </div>
      </section>

      <section className="Approchsec">
        <div className="Approach-main ">
          <div className="txt-optima-work mb-5">
            <h2>Our Approach</h2>
            <p>
              We merge advanced technology with personalised insights, crafting
              tailored recommendations to empower proactive health management.
            </p>
          </div>
          <div className="Approach-box d-flex justify-content-center">
            <div className="Approach-box1">
              <span className="arrow-approch"></span>
              <span className="arrow-approch rightarrow"></span>
              <img
                src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/approch1.png"
                alt=""
              />
              <h4>Profile</h4>
              <p>
                Demographics &<br />
                Physological
              </p>
            </div>
          </div>
          <div className="Approach-box d-flex justify-content-between">
            <div className="Approach-box1">
              <span className="arrow-approch rightarrow"></span>
              <img
                src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/approch2.png"
                alt=""
              />
              <h4>Biochemistry</h4>
              <p>Tests</p>
            </div>
            <div className="Approach-box1">
              <span className="arrow-approch "></span>
              <img
                src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/approch3.png"
                alt=""
              />
              <h4>Your Habits</h4>
              <p>Lifestyle Choices</p>
            </div>
          </div>
          <div className="Approach-box d-flex justify-content-center">
            <div className="Approach-box1 mb-2">
              <img
                src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/approch4.png"
                alt=""
              />
              <h4>Wearable Devices</h4>
              <p>Activity Data</p>
            </div>
          </div>
          <div className="Approach-box box-second  d-flex justify-content-between align-items-center ">
            <span className="arrow-approch"></span>
            <div className="approach-box-1-mb">
              <div className="Approach-box1 mb-5">
                <span className="arrow-approch box-secondright"></span>
                <img
                  src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/approch5.png"
                  alt=""
                />
                <h4>Data Collection</h4>
                <p>Data Science & Research</p>
              </div>
              <div className="Approach-box1 mb-3">
                <span className="arrow-approch box-secondright"></span>
                <img
                  src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/approch6.png"
                  alt=""
                />
                <h4>Practitioner</h4>
                <p>Review & Analysis</p>
              </div>
            </div>
            <div>
              <div className="Approach-box1 cust-approach-box-1">
                <span className="arrow-approch box-secondright sevenbx"></span>
                <img
                  src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/approch7.png"
                  alt=""
                />
                <h4>Optima Stasis</h4>
                <p>Interface</p>
              </div>
            </div>
          </div>
          <div className="Approach-box d-flex justify-content-center mt-2">
            <div className="Approach-box1">
              <span className="arrow-approch eightbx"></span>
              <img
                src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/approch8.png"
                alt=""
              />
              <h4>Recommendations</h4>
              <p>Personalized</p>
            </div>
          </div>
          <div className="txt-optima-work approchtit">
            <h2>Health Improvement</h2>
            <p>
              Through tailored recommendations and actionable guidance, our
              approach supports individuals to implement lifestyle changes,
              fostering meaningful improvements in their well-being.
            </p>
          </div>
          {/* <div className="book-test ">
            <Link to="/products">View Test</Link>
          </div> */}
          <div className="d-flex justify-content-center mt-5 get-started-btn">
            <Link to="/products" className="viewdemo viewtest">
              <span className=""> Get Started!</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="our-value-sec">
        <div className="container">
          <div className="our-value-main">
            <div className="our-value-heading">
              <h1>Our Promise</h1>
              <p>
                Safeguarding Your Health and Protecting Your Privacy is our
                Priority
              </p>
            </div>
            <div className="our-value-carts">
              <div className="our-box">
                <div className="box-inner-img">
                  <img
                    src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/AboutTrustIcn.png"
                    alt=""
                  />
                </div>
                <div className="box-txt">
                  <h1>Secure</h1>
                  <p>
                  Encryption and security protocols ensure your health data is shielded from unauthorised access, providing you with peace of mind at every step.
                  </p>
                </div>
              </div>
              <div className="our-box">
                <div className="box-inner-img">
                  <img
                    src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/AboutResponsibiltyIcn.png"
                    alt=""
                  />
                </div>
                <div className="box-txt">
                  <h1>Care of transfer</h1>
                  <p>
                    We employ advanced and secure channels in our data transfer
                    processes to ensure a seamless process when required.
                  </p>
                </div>
              </div>
              <div className="our-box">
                <div className="box-inner-img">
                  <img
                    src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/AboutCareServiceIcn.png"
                    alt=""
                  />
                </div>
                <div className="box-txt">
                  <h1>Responsibility</h1>
                  <p>
                  We safeguard user data, never selling or lending it to external parties. Privacy and trust are our top priorities.                  </p>
                </div>
              </div>
              <div className="our-box">
                <div className="box-inner-img">
                  <img
                    src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/AboutommitmentIcn.png"
                    alt=""
                  />
                </div>
                <div className="box-txt">
                  <h1>Digital Autonomy</h1>
                  <p>
                    Tailor your data preferences through informed consent,
                    personalised privacy settings, and easy opt-in choices.
                  </p>
                </div>
              </div>
            </div>
            <div className="ovr-value-btn">
              {/* <div className="book-test ">
                <Link to="/products">Book a Test</Link>
              </div> */}

              <div className="d-flex justify-content-center mt-5 view-test-btn">
                <Link to="/products" className="viewdemo  viewdemo-footer">
                  <span className="">View Tests</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="Deliver-sec">
        <span className="sideicondeliver">
          {" "}
          <img
            src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/deliversecicon.png"
            alt=""
          />{" "}
        </span>
        <span className="sideicondeliver rightside">
          {" "}
          <img
            src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/deliversecicon.png"
            alt=""
          />{" "}
        </span>
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="deliverbox ind">
                {" "}
                <img
                  src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/userimg.png"
                  alt=""
                />
                <h1>1987+</h1>
                <p>
                  Over 1987 individuals have taken steps to improve their
                  health.
                </p>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="deliverbox">
                {" "}
                <img
                  src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/testtube.png"
                  alt=""
                />
                <h1>1000+</h1>
                <p>We’ve analysed over 2319 scientific tests.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="Representssec">
        <div className="container">
          <div className="txt-optima-work">
            <h2>What Optima Represents </h2>
          </div>
          <div className="row">
            <div className="col-lg-6">
              <div className="Representcontent">
                <h3>Individualised Wellness:</h3>
                <p>
                  Recognizing the uniqueness of each health journey, we champion
                  a personalised and tailored approach from diagnostics to
                  support services.
                </p>
              </div>
              <div className="Representcontent">
                <h3>Holistic Interconnectivity:</h3>
                <p>
                  Our online pathology health hub serves as a central point
                  where individuals, healthcare professionals, and information
                  seamlessly converge, promoting a holistic approach to
                  well-being.
                </p>
              </div>
              <div className="Representcontent">
                <h3>Empathy-Driven Innovation:</h3>
                <p>
                  We're committed to integrating technology into the human side
                  of healthcare by approaching individual circumstances with
                  empathy and understanding.
                </p>
              </div>
              <div className="Representcontent">
                <h3>Data Security and Trust:</h3>
                <p>
                  Our commitment to trust is reflected in robust data protection
                  measures, ensuring that users can confidently engage with our
                  platform, knowing their information is safeguarded with the
                  utmost care.
                </p>
              </div>
            </div>
            <div className="col-lg-6" style={{ textAlign: "end" }}>
              <img
              className="t-image-rightside"
                src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/representimg.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>

      <section className="work-with-optima">
        <div className="container">
          <div className="txt-optima-work">
            <h2>Working with Optima</h2>
            <p>
              We’ve formed a comprehensive network by partnering with healthcare
              practitioners, corporate partners, affiliates and pathology
              centers providing detailed insights to support your overall
              well-being.
            </p>
          </div>
          <div className="btns-optima">
            <div>
              {/* <Link to="/Practitioner">Practitioner</Link> */}
              <div className="">
                <Link to="/Practitioner" className="viewdemo viewtest">
                  {" "}
                  <span>Practitioner</span>
                </Link>
              </div>
            </div>
            <div>
              {/* <Link to="/Corporate">Corporate</Link> */}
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
            <div className="btns-optima-mb">
              {/* <Link to="/TeamMember">Our Team</Link> */}
              <div className="">
                <Link to="/TeamMember" className="viewdemo viewtest">
                  {" "}
                  <span>Our Team</span>
                </Link>
              </div>
            </div>
            <div className="btns-optima-mb">
              {/* <Link to="/Collection">Collection Center</Link> */}
              <div className="">
                <Link to="/Collection" className="viewdemo viewtest">
                  {" "}
                  <span>Collection Center</span>
                </Link>
              </div>
            </div>
          </div>
          <div className="btns-optima btns-optima-2">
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
              {/* <Link to="/Collection">Collection Center</Link> */}
              <div className="">
                <Link to="/Collection" className="viewdemo viewtest">
                  {" "}
                  <span>Collection Center</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ourpartner-sect">
        <div className="container-1600">
          <div className="row">
            <div className="col-lg-6 partner-hr ">
              <h2>Our Partners</h2>
              <div className="">
                <Slider {...settings3} className=" partner-slide">
                  <div className="item">
                    <div className="partnerlogo">
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/partnericon2.png"
                        alt=""
                      />
                    </div>
                  </div>

                  <div className="item">
                    <div className="partnerlogo">
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/partnericon1.png"
                        alt=""
                      />
                    </div>
                  </div>

                  <div className="item">
                    <div className="partnerlogo">
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/partnericon3.png"
                        alt=""
                      />
                    </div>
                  </div>
                  <div className="item">
                    <div className="partnerlogo">
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/partnericon2.png"
                        alt=""
                      />
                    </div>
                  </div>
                </Slider>
              </div>
            </div>

            <div className="col-lg-6 partner-hr partner-hr-2">
              <h2>Referral laboratories</h2>
              <div className="">
                <Slider {...settings4} className="  partner-slide">
                  <div className="item">
                    <div className="partnerlogo">
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/refferalicon3.png"
                        alt=""
                      />
                    </div>
                  </div>

                  <div className="item">
                    <div className="partnerlogo">
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/refferalicon1.png"
                        alt=""
                      />
                    </div>
                  </div>

                  <div className="item">
                    <div className="partnerlogo">
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/refferalicon2.png"
                        alt=""
                      />
                    </div>
                  </div>

                  <div className="item">
                    <div className="partnerlogo">
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/refferalicon2.png"
                        alt=""
                      />
                    </div>
                  </div>
                </Slider>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="put-the-test-sec">
        <div className="container-1600">
          <div className="put-the-grid">
            <div
              className="put-the-txt"
              data-aos="fade-right"
              data-aos-offset="400"
              data-aos-easing="ease-in-sine"
            >
              <h1>Put us to the test</h1>
              <p>
              Dive into our array of comprehensive tests. From essential health markers to specialized panels, our tests are tailored to meet your unique health goals.
              </p>
              {/* <Link to="/products">View All Test</Link> */}
              <div className=" mt-4">
                <Link to="/products" className="viewdemo viewtest all-view-test-btn">
                  <span className=""> View All Test</span>
                </Link>
              </div>
              <div className="put-icns">
                <span>
                  <div className="delevery-icons">
                    <img
                      src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/AboutBloodtube.png"
                      alt=""
                    />
                  </div>{" "}
                  <p>Free Delivery</p>
                </span>
                <span>
                  {" "}
                  <div className="delevery-icons">
                    <img
                      src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/AboutIcnIonicMdTime.png"
                      alt=""
                    />{" "}
                  </div>
                  <p>Result in 2 working days</p>
                </span>
                <span>
                  {" "}
                  <div className="delevery-icons">
                    <img
                      src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/mantesticon.png"
                      alt=""
                    />
                  </div>{" "}
                  <p>Personalised expert advice</p>
                </span>
              </div>
            </div>
            <div
              className="put-the-img"
              data-aos="fade-left"
              data-aos-offset="400"
              data-aos-easing="ease-in-sine"
            >
              <img
                src={putthetest}
                alt=""
              />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export default About;
