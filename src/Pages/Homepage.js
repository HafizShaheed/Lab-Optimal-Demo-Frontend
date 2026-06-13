import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../Components/Header/Header";
import "animate.css";
import vid1 from "../assets/video/vd1.mp4";
import vid2 from "../assets/video/vd2.mp4";
import vid3 from "../assets/video/vd3.mp4";
import Footer from "../Components/Footer/Footer";
import HowWork from "../Components/HowWork";
import FaQCom from "../Components/FaQCom";
import PopularTest from "../Components/PopularTest";
import TestimonialSlider from "../Components/TestimonialSlider";
import Loader from "../Components/Loader";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import HomeSearch from "../Components/HomeSearch";
function Homepage() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 767); // Change 768 to your desired breakpoint
    };

    handleResize(); // Set initial state

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  var settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  const [faqOpen, SetFaqOpen] = useState(false);
  const handleOpen = () => {
    SetFaqOpen(true);
    // document.getElementById('yourElementId').style.display = 'none';
  };
  const handleFaqClose = () => {
    SetFaqOpen(false);
  };
  // const handleopenfaq =()=> {
  //   SetFaqOpen(true)
  // }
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
      <section className="secbanner">
        <span className="left-ban-img">
          <img
            src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/bannerhomeleftimg.png"
            alt=""
          />
        </span>
        <div className="container-1600">
          <div className="row home-row-ban">
            <div className="col-lg-6">
              <div className="bannercontent">
                <h4>Personal Health Coach</h4>
                <h1>
                  Catch health issues before they
                  <span>
                    <div className="positivity">
                      <div className="positivity__words">
                        <span className="change">Arise.</span>
                        <span className="change">Occur.</span>
                        <span className="change">Surface.</span>
                      </div>
                    </div>
                  </span>
                </h1>

                <p>
                  Health is a vehicle to a better tomorrow, we provide you with
                  the keys to control your health through valuable insights.
                </p>

                {/* <Link to="/Products">Find Your Test </Link> */}

                <div className="my-3">
                  <Link to="/QuizStart" className="viewdemo viewtest">
                    {" "}
                    <span>Find Your Test</span>
                  </Link>
                </div>

                <p
                  className="heart-icon-detail"
                  style={{ color: "var(--Slate)", fontWeight: "500" }}
                >
                  <span>
                    <img
                      className="banner-icon-heart"
                      src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/bannericon.png"
                      alt=""
                    />
                  </span>
                  Based on preventive medicine
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="banner-img">
                <img
                  className="tablet-icon-home"
                  src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/bannerhomerightimg.png"
                  alt=""
                />
              </div>
            </div>
            <HomeSearch classes="inputBox" />
          </div>
        </div>
      </section>

      {/* second section */}
      <section className="main-banner-sec">
        <div className="container-1600" style={{ textAlign: "center" }}>
          <div className="contentbox">
            <h2>Get a clear picture of your health</h2>
            <p>
              Optima Stasis is the key to taking a proactive approach to your
              own health through tracking markers in your body. By testing
              today, we can ensure a healthier tomorrow.
            </p>
          </div>
          <div className="desktop-view-account">
            <div className="grid-nav3 mb-5">
              {/* <div className="grid-col"> */}
              <div className="grid-col">
                <div className="parentBox home-page-nobr">
                  <div className="">
                    <div className="cards card1">
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/HomeGroup1.png"
                        alt=""
                      />
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/HomeGroup1hover.png"
                        alt=""
                      />
                    </div>
                  </div>
                  <h3>
                    Science made <br /> simple
                  </h3>
                  <p>
                    Graphs simply illustrate data enabling individuals to track
                    trends and identify patterns.
                  </p>
                </div>
              </div>
              {/* </div> */}
              {/* <div className="grid-col"> */}
              <div className="grid-col">
                <div className="parentBox">
                  <div className="">
                    <div className="cards card1">
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/HomeGroup2.png"
                        alt=""
                      />
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/HomeGroup2hover.png"
                        alt=""
                      />
                    </div>
                  </div>
                  <h3>
                    Personalized expert <br /> advice{" "}
                  </h3>
                  <p>
                    Health professionals cater guidance based on individual
                    needs allowing for informed decision-making toward optimal
                    health.
                  </p>
                </div>
              </div>
              {/* </div> */}
              {/* <div
                  className="grid-col"
                > */}
              <div className="grid-col">
                <div className="parentBox">
                  <div className="">
                    <div className="cards card1">
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/HomeGroup2hover.png"
                        alt=""
                      />
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/HomeGroup3hover.png"
                        alt=""
                      />
                    </div>
                  </div>
                  <h3>
                    Access your own <br />
                    health
                  </h3>
                  <p>
                    Empower informed choices and form a deeper commitment to
                    positive health changes.
                  </p>
                </div>
              </div>
              {/* </div> */}
            </div>
          </div>
          <div className="mobile-only-Slider">
            <Slider {...settings}>
              <div className="grid-col">
                <div className="parentBox home-page-nobr">
                  <div className="">
                    <div className="cards card1">
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/HomeGroup1.png"
                        alt=""
                      />
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/HomeGroup1hover.png"
                        alt=""
                      />
                    </div>
                  </div>
                  <h3>
                    Science made <br /> simple
                  </h3>
                  <p>
                    Graphs simply illustrate data enabling individuals to track
                    trends and identify patterns.
                  </p>
                </div>
              </div>
              {/* </div> */}
              {/* <div className="grid-col"> */}
              <div className="grid-col">
                <div className="parentBox">
                  <div className="">
                    <div className="cards card1">
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/HomeGroup2.png"
                        alt=""
                      />
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/HomeGroup2hover.png"
                        alt=""
                      />
                    </div>
                  </div>
                  <h3>
                    Personalized expert <br /> advice{" "}
                  </h3>
                  <p>
                    Health professionals cater guidance based on individual
                    needs allowing for informed decision-making toward optimal
                    health.
                  </p>
                </div>
              </div>
              {/* </div> */}
              {/* <div
                  className="grid-col"
                > */}
              <div className="grid-col">
                <div className="parentBox">
                  <div className="">
                    <div className="cards card1">
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/HomeGroup2hover.png"
                        alt=""
                      />
                      <img
                        src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/HomeGroup3hover.png"
                        alt=""
                      />
                    </div>
                  </div>
                  <h3>
                    Access your own <br />
                    health
                  </h3>
                  <p>
                    Empower informed choices and form a deeper commitment to
                    positive health changes.
                  </p>
                </div>
              </div>
            </Slider>
          </div>
          <div className="d-flex justify-content-center">
            <Link to="/AccountDemo" className="viewdemo viewdemo-3">
              {" "}
              <span>View Demo Account</span>
            </Link>
          </div>
        </div>
      </section>

      {/* third section  */}
      <HowWork />

      {/* third section  */}
      <section className="section-3">
        <div className="container-1600">
          <div className="row mb-5 row-one">
            <div className="col-lg-6 p-0 videofull-screen">
              <video className="fullscreen" src={vid1} loop muted autoPlay />
            </div>
            <div className="col-lg-6 p-0">
              <div className="personalize">
                <img
                  src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/perosonalize.png"
                  alt=""
                />
                <div className="perosonalize-content">
                  <h2>
                    Individualised <br /> <span>Recommenda­tions</span>
                  </h2>
                  <p>
                    Kaci felt low on energy. Using Optima Stasis’s analysis she
                    found she had low iron levels and used her personalised
                    recommendations to revitalize her energy.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="row  mb-4 row-two">
            <div className="col-lg-6 p-0">
              <div className="personalize personalize-for-mb">
                <img
                  src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/peacemind.png"
                  alt=""
                />
                <div className="perosonalize-content personalize-content-mb">
                  <h2>Healthier Tomorrow</h2>
                  <p>
                    Rob wanted to take control of his well being. He uses the
                    tools Optima stasis provides to get personalised checkups
                    and recommendations to ensure a healthy tomorrow.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 p-0 videofull-screen">
              <video className="fullscreen" src={vid2} loop muted autoPlay />
            </div>
          </div>
          <div className="row row-three">
            <div className="col-lg-6 p-0 videofull-screen">
              <video className="fullscreen" src={vid3} loop muted autoPlay />
            </div>
            <div className="col-lg-6 p-0">
              <div className="personalize ">
                <img
                  src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/datemade.png"
                  alt=""
                />
                <div className="perosonalize-content">
                  <h2>
                    Science <br /> <span>Simplified</span>
                  </h2>
                  <p>
                    Mila wants to be her healthiest self. She syncs her health
                    data from wearable devices with her analytics from Optima
                    Stasis to gain valuable insights.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faq  section  */}
      <FaQCom />

      {/* PopularTest  section  */}
      <PopularTest />

      {/* TestimonialSlider  section  */}
      <TestimonialSlider />

      <section className="testinal-slider pop-test pop-test-3 ">
        <div className="top-txt-pop">
          <h2>
            <div className="top-txt-pop">
              <h2>Premium Subscriptions</h2>
            </div>
          </h2>
        </div>
        <div className="container-1100 ">
          <div className="row" style={{ justifyContent: "center" }}>
            <div className="col-lg-5">
              <div className="subcription">
                <h2>Monthly Package</h2>
                <div className="sub-price">
                  <div className="Schedule-price">
                    <p>
                      $4.99 <span>Monthly</span>
                    </p>
                  </div>
                  <ul>
                    <li className="mb-2">
                      <i className="fa-solid fa-check"></i> Additional health
                      insights
                    </li>
                    <li className="mb-2">
                      <i className="fa-solid fa-check"></i> Personalisable
                      recommendations
                    </li>
                    <li className="mb-2">
                      <i className="fa-solid fa-check"></i> Receive additional
                      analysis
                    </li>
                    <li className="mb-2">
                      <i className="fa-solid fa-check"></i> Become part of the
                      community
                    </li>
                  </ul>
                </div>
                {/* <Link to="/checkout" className="subcribe-btn">Subscribe</Link> */}
                <div className="d-flex justify-content-center">
                  <Link to="/checkout" className="viewdemo viewtest">
                    <span className=""> Subscribe</span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-1"></div>
            <div className="col-lg-5">
              <div className="subcription">
                <h2>Annual Package</h2>
                <div className="sub-price">
                  <div className="Schedule-price">
                    <p>
                      $50.00 <span>Annually</span>
                    </p>
                  </div>
                  <ul>
                    <li className="mb-2">
                      <i className="fa-solid fa-check"></i> Unlock all features
                    </li>
                    <li className="mb-2">
                      <i className="fa-solid fa-check"></i> Gain additional
                      health insights
                    </li>
                    <li className="mb-2">
                      <i className="fa-solid fa-check"></i> Two months free with
                      an annual subscription{" "}
                    </li>
                  </ul>
                </div>
                {/* <Link to="/checkout" className="subcribe-btn">Subscribe</Link> */}
                <div className="d-flex justify-content-center">
                  <Link to="/checkout" className="viewdemo viewtest">
                    <span className="">Subscribe</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <div className="cust-graph">
        
      <div className="graph-left">
        <p> <span>125</span>
        <span className="graph-span" style={{backgroundColor:"red",height:"60px"}}></span></p>
        <p><span>125</span>
        <span className="graph-span" style={{backgroundColor:"orange",height:"60px"}}></span></p>
        <p><span>125</span>
        <span className="graph-span" style={{backgroundColor:"#ffc107",height:"60px"}}></span></p>
        <p><span>125</span>
        <span className="graph-span" style={{backgroundColor:"orange",height:"60px"}}></span></p>
        <p><span>125</span>
        <span className="graph-span" style={{backgroundColor:"red",height:"60px"}}></span></p>
        </div> 


        <div className="graph-right">
        <span style={{height:"60px"}}>high</span>
        <span style={{height:"60px"}}>Borderline high</span>
        <span style={{height:"60px"}}>your optimized zone</span>
        <span style={{height:"60px"}}>Borderline low</span>
        <span style={{height:"60px"}}>low</span>
        </div> 

        <div className="graph-points">
        <span style={{backgroundColor:"red"}}>
        <span className="spn-inner-1" style={{backgroundColor:"black"}}>
        <span className="spn-inner-2" style={{backgroundColor:"#ffc107"}} >
        <span className="spn-inner-3" style={{backgroundColor:"orange"}} >
          
          </span>
          </span>
        </span>
        </span>
  
        
        </div> 

    


       </div>  */}

      <Footer />
    </main>
  );
}

export default Homepage;
