import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import step1demo from "../assets/images/step1demo.png";
import step2demo from "../assets/images/step2demo.png";
import step3demo from "../assets/images/step3demo.png";
import step4demo from "../assets/images/step4demo.png";
import step5demo from "../assets/images/step5demo.png";
function AccountDemo() {


    var settings1 = {
        dots: false,
        arrows:true,
        infinite: true,
        autoplay: false,
        autoplaySpeed: 2500,
        Speed: 2500,
        slidesToShow: 3,
        slidesToScroll: 1,
        initialSlide: 0,
    
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 1,
              infinite: true,
              dots: true,
            },
          },
          {
            breakpoint: 600,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1,
              initialSlide: 2,
            },
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
        ],
      };

  return (
    <div>
      <section className='accountdemosec'>
        <div className="backhome"><Link to="/"><i className="fa-solid fa-arrow-left"></i><i className="fa-solid fa-house"></i></Link></div>
        <div className="title-accounts">
            <h1>Demo Account</h1>
        </div>
      <div className="container-1600">
      <Slider {...settings1} >
      
        <div className="item">
        <div className="demoaccount">
            <h4 className='blue-text'>Step 01: Purchase Test</h4>
            <img src={step1demo} alt="" />
        </div>
        </div>
        <div className="item">
        <div className="demoaccount">
            <h4 className='blue-text'>Step 02: Complete Test</h4>
            <img src={step2demo} alt="" />
        </div>
        </div>
        <div className="item">
        <div className="demoaccount">
            <h4 className='blue-text'>Step 03: View Results</h4>
            <img src={step3demo} alt="" />
        </div>
        </div>

        <div className="item">
        <div className="demoaccount">
            <h4 className='blue-text'>Step 04: view test Result</h4>
            <img src={step4demo} alt="" />
        </div>
        </div>

        <div className="item">
        <div className="demoaccount">
            <h4 className='blue-text'>Step 05: download pdf</h4>
            <img src={step5demo} alt="" />
        </div>
        </div>
        </Slider>

      </div>
      </section>
    </div>
  )
}

export default AccountDemo
