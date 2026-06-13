import React, { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import axios from "axios";
import { CartContext } from "../assets/context/Cart";
function PopularTest() {
  var settings1 = {
    dots: true,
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

  const [products, setProducts] = useState([]);

  const navigate = useNavigate();

  const { addToCart } = useContext(CartContext);

  const fetchPopular = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/product/main/get-popular`
      );

      // console.log(res);

      if (res?.status === 200) {
        setProducts(res?.data?.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleNavigate = (product) => {
    navigate("/ProductInner", {
      state: product,
    });
  };

  useEffect(() => {
    fetchPopular();
  }, []);

  return (
    <div>
      <section className="testinal-slider pop-test">
        <div className="container-1600" style={{ position: "relative" }}>
          <div className="top-txt-pop">
            <h2>Popular Test</h2>
          </div>
          <div>
            <div className="left-side-test-icon">
              <img
                src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/popularlefticon.png"
                alt=""
              />
            </div>
            <div className="right-side-test-icon">
              <img
                src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/popularlefticon.png"
                alt=""
              />
            </div>
            {products?.length > 3 ? (
              <Slider
                {...settings1}
                className="owl-carousel owl-theme centerBox Home-sec-Slider-set"
              >
                {products?.map((product) => (
                  <div>
                    <div className="item">
                      <div className="box-pop-parent">
                        <div className="box-pop-inner">
                          <div className="box-pop-txt-grid">
                            <div className="inner-grid-txt-left">
                              <div>
                                {" "}
                                <h2>
                                  $
                                  {parseFloat(product?.salePrice) > 0
                                    ? product?.salePrice
                                    : product?.regularPrice}
                                </h2>
                                <h4>Per test</h4>
                              </div>
                              <div className="inner-grid-txt-right">
                                <h6>Most Popular</h6>
                              </div>
                            </div>
                            <h5>{product?.name}</h5>
                          </div>
                          <p>{product?.shortDescription}</p>
                          <div className="pop-slide-btn-parent">
                            <div className="d-flex ">
                              <button
                                to=""
                                className="viewdemo viewtest viewdemo-mb"
                                onClick={() => addToCart(product)}
                              >
                                <span className=""> Add to cart</span>
                              </button>
                            </div>

                            <button
                              className="pop-slide-btn-two"
                              onClick={() => handleNavigate(product)}
                            >
                              Learn More
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            ) : (
              <>
                <div className="d-flex justify-content-evenly">
                  {products?.map((product) => (
                    <div className="item">
                      <div className="box-pop-parent">
                        <div className="box-pop-inner">
                          <div className="box-pop-txt-grid">
                            <div className="inner-grid-txt-left">
                              <div>
                                {" "}
                                <h2>
                                  $
                                  {parseFloat(product?.salePrice) > 0
                                    ? product?.salePrice
                                    : product?.regularPrice}
                                </h2>
                                <h4>Per test</h4>
                              </div>
                              <div className="inner-grid-txt-right">
                                <h6>Most Popular</h6>
                              </div>
                            </div>
                            <h5>{product?.name}</h5>
                          </div>
                          <p>{product?.shortDescription}</p>
                          <div className="pop-slide-btn-parent">
                            <button
                              className="pop-slide-btn-one"
                              onClick={() => addToCart(product)}
                            >
                              <span>
                                <i className="fa-solid fa-cart-shopping"></i>
                              </span>
                              Add to cart
                            </button>
                            <button
                              className="pop-slide-btn-two"
                              onClick={() => handleNavigate(product)}
                            >
                              Learn More
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default PopularTest;
