import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function TestimonialSlider() {

    var settings3 = {
        dots: true,
        centerMode: false,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 2500,
        Speed: 2500,
        slidesToShow: 4,
        slidesToScroll: 1,
        initialSlide: 0,

        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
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
                    dots: true,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    dots: true,
                },
            },
        ],
    };

    return (
        <div>
            <section className="testinal-slider testimonial-section">
                <div className="">
                    <div className="monial-txt-chnge">
                        <h2>Testimonials</h2>
                    </div>
                    <div className="container-1600" style={{ position: "relative" }}>
                        <Slider {...settings3} className="centerBox2 Home-Third-Slider-Set">

                            <div className="item">
                                <div className="monial-box-chnge">
                                    <div className="monial-box-grid-chnge">
                                        <div className="monial-box-txt-chnge">
                                        <h3>Trusted Customer</h3>
                                        <span>
                                        <i className="fa-solid fa-star"></i>
                                         <i className="fa-solid fa-star"></i> 
                                         <i className="fa-solid fa-star"></i> 
                                         <i className="fa-solid fa-star"></i> 
                                         <i className="fa-solid fa-star"></i></span>
                                            <p>
                                                Lorem ipsum dolor sit amet, consectetur adipiscing

                                                elit, sed do eiusmod tempor incididunt ut labore et{" "}

                                                dolore magna aliqua
                                            </p>
                                            <p className="Date-time-testimonial">Trusted Customer - December 16, 2023</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="item">
                                <div className="monial-box-chnge">
                                    <div className="monial-box-grid-chnge">
                                        <div className="monial-box-txt-chnge">
                                        <h3>Trusted Customer</h3>
                                        <span>
                                        <i className="fa-solid fa-star"></i>
                                         <i className="fa-solid fa-star"></i> 
                                         <i className="fa-solid fa-star"></i> 
                                         <i className="fa-solid fa-star"></i> 
                                         <i className="fa-solid fa-star"></i></span>
                                            <p>
                                                Lorem ipsum dolor sit amet, consectetur adipiscing

                                                elit, sed do eiusmod tempor incididunt ut labore et{" "}

                                                dolore magna aliqua
                                            </p>
                                            <p className="Date-time-testimonial">Trusted Customer - December 16, 2023</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="item">
                                <div className="monial-box-chnge">
                                    <div className="monial-box-grid-chnge">
                                        <div className="monial-box-txt-chnge">
                                        <h3>Trusted Customer</h3>
                                        <span>
                                        <i className="fa-solid fa-star"></i>
                                         <i className="fa-solid fa-star"></i> 
                                         <i className="fa-solid fa-star"></i> 
                                         <i className="fa-solid fa-star"></i> 
                                         <i className="fa-solid fa-star"></i></span>
                                            <p>
                                                Lorem ipsum dolor sit amet, consectetur adipiscing

                                                elit, sed do eiusmod tempor incididunt ut labore et{" "}

                                                dolore magna aliqua
                                            </p>
                                            <p className="Date-time-testimonial">Trusted Customer - December 16, 2023</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="item">
                                <div className="monial-box-chnge">
                                    <div className="monial-box-grid-chnge">
                                        <div className="monial-box-txt-chnge">
                                        <h3>Trusted Customer</h3>
                                        <span>
                                        <i className="fa-solid fa-star"></i>
                                         <i className="fa-solid fa-star"></i> 
                                         <i className="fa-solid fa-star"></i> 
                                         <i className="fa-solid fa-star"></i> 
                                         <i className="fa-solid fa-star"></i></span>
                                            <p>
                                                Lorem ipsum dolor sit amet, consectetur adipiscing

                                                elit, sed do eiusmod tempor incididunt ut labore et{" "}

                                                dolore magna aliqua
                                            </p>
                                            <p className="Date-time-testimonial">Trusted Customer - December 16, 2023</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="item">
                                <div className="monial-box-chnge">
                                    <div className="monial-box-grid-chnge">
                                        <div className="monial-box-txt-chnge">
                                        <h3>Trusted Customer</h3>
                                        <span>
                                        <i className="fa-solid fa-star"></i>
                                         <i className="fa-solid fa-star"></i> 
                                         <i className="fa-solid fa-star"></i> 
                                         <i className="fa-solid fa-star"></i> 
                                         <i className="fa-solid fa-star"></i></span>
                                            <p>
                                                Lorem ipsum dolor sit amet, consectetur adipiscing

                                                elit, sed do eiusmod tempor incididunt ut labore et{" "}

                                                dolore magna aliqua
                                            </p>
                                            <p className="Date-time-testimonial">Trusted Customer - December 16, 2023</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
           
                        </Slider>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default TestimonialSlider
