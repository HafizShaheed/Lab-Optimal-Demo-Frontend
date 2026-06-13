import React, { useEffect, useState, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import baseline from "../assets/images/baseline.png";
import productinnericon1 from "../assets/images/productinnericon1.png";
import productinnericon2 from "../assets/images/productinnericon2.png";
import productinnericon3 from "../assets/images/productinnericon3.png";
import bannersample from "../assets/images/productinner-bannersample.png";
import bannerhomeleftimg from "../assets/images/bannerhomeleftimg.png";
import ProductTestTubes from "../assets/images/ProductTestTubes.png";
import WebProductInnerImg from "../assets/images/admin-product-img.png";
import testins1 from "../assets/images/testins1.svg";
import testins2 from "../assets/images/testins2.svg";
import testins3 from "../assets/images/testins3.svg";
import testins4 from "../assets/images/testins4.svg";
import Faqleftimg from "../assets/images/Faqleftimg.png";
import plusinnericon from "../assets/images/plusinnericon.png";
import { CartContext } from "../assets/context/Cart";
import axios from "axios";

function ProductInner() {
  



  var settings3 = {
    responsive: [
      // **New breakpoint for disabling on desktops:**
      // **Existing settings for tablets (breakpoint: 600):**
      {
        breakpoint: 767,
        settings: {
          settings: "unslick", 
          slidesToShow: 1,
          infinite: true,
          dots: true,
          arrows: false,
          slidesToScroll: 1,
          centerMode: false,
          speed: 300,
          autoplaySpeed: 5000,
          centerPadding: "20px",

          autoplay: false,
        },
      },
      // **Existing settings for mobile (breakpoint: 480):**
      {
        breakpoint: 480,
        settings: {
          settings: "unslick", 
          slidesToShow: 1,
          infinite: true,
          dots: true,
          arrows: false,
          slidesToScroll: 1,
          centerMode: false,
          centerPadding: "20px",

          speed: 300,
          autoplaySpeed: 5000,
          autoplay: false,
        },
      },
    ],
  };
  




  const [products, setProducts] = useState([]);

  const { addToCart } = useContext(CartContext);

  const [innerProduct, setInnerProduct] = useState([]);

  const location = useLocation();

  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/product/main/get-three`
      );
      setProducts(res?.data?.data);
    } catch (err) {
    }
  };

  const handleInnerProduct = (value) => {
    const instructions = value?.instructions?.split("^^^");
    const questions = value?.questions?.split("^^^");
    const answers = value?.answers?.split("^^^");

    value = { ...value, instructions, questions, answers };

    scrollToTop();

    setInnerProduct(value);
  };

  function countBiomarkers(product) {
    let biomarkerCount = 0;

    if (product.testPanels && Array.isArray(product.testPanels)) {
      product.testPanels.forEach((panel) => {
        if (panel.biomarkers && Array.isArray(panel.biomarkers)) {
          biomarkerCount += panel.biomarkers.length;
        }
      });
    }
    return biomarkerCount;
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    scrollToTop();
  }, []);

  useEffect(() => {
    console.log('fdsafdsa', location)
    if (location?.state) {
      let value = location?.state;


      const instructions = value?.instructions?.split("^^^");
      const questions = value?.questions?.split("^^^");
      const answers = value?.answers?.split("^^^");

      value = { ...value, instructions, questions, answers };

      setInnerProduct(value);
    }
  }, []);

  return (
    <div>
      <Header />
      <>
        <section className="innerbanner  productinnersec1">
          <span className="left-ban-img">
            <img src={bannerhomeleftimg} alt="" />
          </span>
          <div className="container-1600">
            <div className="hambar">
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="">Product</Link>
                </li>
              </ul>
              <ul>
                <li>{/* <Link to="">Related Article</Link> */}</li>
              </ul>
            </div>
            <div className="row ">
              <div className="col-lg-6">
                <div className="innerbannercontent">
                  <h1>{innerProduct?.name ? innerProduct?.name : ""}</h1>
                  <h4>
                    $
                    {parseFloat(innerProduct?.salePrice) > 0
                      ? innerProduct?.salePrice
                      : innerProduct?.regularPrice}
                  </h4>
                  <p>Per test</p>
                  <div className="test-offer">
                    <span>
                      <img src={productinnericon1} alt="" />
                      <p>
                        {innerProduct?.testType
                          ? innerProduct?.testType?.testType
                          : ""}
                      </p>
                    </span>
                    <span>
                      <img src={productinnericon2} alt="" />
                      <p>{countBiomarkers(innerProduct)} Biomarkers</p>
                    </span>
                    <span>
                      <img src={productinnericon3} alt="" />
                      <p>
                        Results estimated in{" "}
                        {innerProduct?.estimatedDays
                          ? innerProduct?.estimatedDays
                          : ""}{" "}
                        working{" "}
                        {innerProduct?.estimatedDays > 1 ? "days" : "day"}
                      </p>
                    </span>
                  </div>
                  <p>
                    {innerProduct?.shortDescription
                      ? innerProduct?.shortDescription
                      : ""}
                  </p>

                  {/* <button onClick={()=>addToCart(innerProduct)}>
                    <i className="fa-solid fa-cart-shopping"></i> Add to cart
                  </button> */}
                </div>
                <div className="d-flex  add-cart-btn">
                  <Link
                    onClick={() => addToCart(innerProduct)}
                    className="viewdemo viewtest"
                  >
                    {" "}
                    <span>Add to cart</span>
                  </Link>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="innerbanner-img">
                  <img
                    src={
                      process.env.REACT_APP_BASE_URL +
                      "/user-images/" +
                      innerProduct?.primaryImagePath
                    }
                    style={{ borderRadius: "10px" }}
                    alt=""
                  />
                </div>
              </div>
              <div className="col-lg-6">
                <img
                  src={
                    process.env.REACT_APP_BASE_URL +
                    "/user-images/" +
                    innerProduct?.secondaryImagePath
                  }
                  className="mt-5 primary-banner-img"
                  style={{ borderRadius: "10px" }}
                />
              </div>
              <div className="col-lg-6">
                <div className="innerbannercontent para">
                  <p>
                    {innerProduct?.longDescription
                      ? innerProduct?.longDescription
                      : ""}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {innerProduct?.Question1 != null || innerProduct?.Question1 != "" ? (
          <section
            className="productinnersec2"
            style={{ background: "var(--Pale-Aqua)" }}
          >
            <div className="container-1600">
              <div className="row ">
                <div className="col-lg-5">
                  <h2>{innerProduct.Question1}</h2>
                </div>

                <div className="col-lg-7">
                  <p>{innerProduct.Answer1}</p>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <></>
        )}
        <section className="productinnersec2">
          <div className="container-1600">
            {innerProduct.Question2 ? (
              <div className="row ">
                <div className="col-lg-5">
                  <h2>{innerProduct.Question2}</h2>
                </div>

                <div className="col-lg-7">
                  <p>{innerProduct?.Answer2}</p>
                </div>
              </div>
            ) : (
              <></>
            )}
          </div>
        </section>
        <section
          className="productinnersec2"
          style={{ background: "var(--Pale-Aqua)" }}
        >
          <div className="container-1600">
            {innerProduct?.Question3 ? (
              <div className="row ">
                <div className="col-lg-5">
                  <h2>{innerProduct?.Question3}</h2>
                </div>

                <div className="col-lg-7">
                  <p>{innerProduct?.Answer3}</p>
                </div>
              </div>
            ) : (
              <></>
            )}
          </div>
        </section>

        <section className="wetest">
          <h1 className="mt-4">What We Test</h1>
          <div className="container-1600">
            <div className="row">
              {innerProduct?.testPanels &&
                innerProduct?.testPanels?.map((panel) => (
                  <div className="col-lg-6 mb-3" key={panel.id}>
                    <div className="test-harmones">
                      <img
                        className="inner-icon-plus"
                        src={plusinnericon}
                        alt=""
                      />
                      <img
                        className="inner-icon-plus pro-innicontwo"
                        src={plusinnericon}
                        alt=""
                      />
                      <h1>{panel.name}</h1>
                      <p>{panel.description}</p>
                      <h4>This blood test measures:</h4>
                      <div className="test-count">
                        {panel?.biomarkers &&
                          panel?.biomarkers.map((biomarker) => (
                            <div className="position-relative hover-detail-bio">
                              <span key={biomarker.id}>{biomarker.name}</span>
                              <p
                                className="hover-detail-show"
                                dangerouslySetInnerHTML={{
                                  __html:
                                    biomarker?.male_desc === "" &&
                                    biomarker?.female_desc === ""
                                      ? `${biomarker?.description}`
                                      : `<b>Male:</b><br>${biomarker?.male_desc}<br><b>Female:</b><br>${biomarker?.female_desc}`,
                                }}
                              ></p>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>

        <section className="wetest intructionsec">
          <span className="circle-left">
            <img src={Faqleftimg} alt="" />
          </span>
          <h1>How to prepare for your test</h1>
          <div className="container-1600">
            <div className="">
              <div className="productinner-test-type row">
              {innerProduct?.instructions?.map((instruction, index) => (
                <div className="col-lg-3">
                  <div className="test-intruct">
                    <img
                      src={
                        index === 0
                          ? testins1
                          : index === 1
                          ? testins2
                          : index === 2
                          ? testins3
                          : testins4
                      }
                      alt=""
                    />
                    <p>{instruction}</p>
                  </div>
                </div>
              ))}
              </div>
            </div>
          </div>
        </section>
        <section className="FaqSectioninner mt-5">
          <div className="container-1600">
            <div className="accordion Faqinneracc" id="myAccordion">
              <h1>faqs</h1>

              {innerProduct?.questions?.map((item, index) => {
                return (<div className="accordion-item" key={`a_${index}`}>
                      <h2 className="accordion-header" id={`h_${index}`}>
                        <button
                          type="button"
                          className="accordion-button collapsed"
                          data-bs-toggle="collapse"
                          data-bs-target={`#c_${index}`}
                        >
                          {item}
                        </button>
                      </h2>
                      <div
                        id={`c_${index}`}
                        className="accordion-collapse collapse"
                        data-bs-parent="#myAccordion"
                      >
                        <div className="card-body">
                          <p>
                          {innerProduct?.answers[index]}
                          </p>
                        </div>
                      </div>
                    </div>
                );
              })}

              {/* <div className="accordion-item">
                <h2 className="accordion-header" id="headingOne">
                  <button
                    type="button"
                    className="accordion-button collapsed"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseOne"
                  >
                    Lorem ipsum dolor sit amet ipsum dolor sit amet ed do
                    eiusmod tempor incididunt ut labore?
                  </button>
                </h2>
                <div
                  id="collapseOne"
                  className="accordion-collapse collapse"
                  data-bs-parent="#myAccordion"
                >
                  <div className="card-body">
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                    </p>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingTwo">
                  <button
                    type="button"
                    className="accordion-button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseTwo"
                  >
                    hChack 2?
                  </button>
                </h2>
                <div
                  id="collapseTwo"
                  className="accordion-collapse collapse show"
                  data-bs-parent="#myAccordion"
                >
                  <div className="card-body">
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                    </p>{" "}
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingThree">
                  <button
                    type="button"
                    className="accordion-button collapsed"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseThree"
                  >
                    Lorem ipsum dolor sit amet ipsum dolor sit amet ed do
                    eiusmod tempor incididunt ut labore?
                  </button>
                </h2>
                <div
                  id="collapseThree"
                  className="accordion-collapse collapse"
                  data-bs-parent="#myAccordion"
                >
                  <div className="card-body">
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                    </p>{" "}
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </section>

        <section className="prod-boxes-sec interested-test">
          <h1>You may also be interested in</h1>
          <div className="container-1600">
            <div className="parent-product-boxes ">
              <div className="grid-product-boxes">
              {products?.slice(0, 4).map((product) => ( 
                  <div className="box-product-prnt box-product-desk hd-division" key={product?.id}>
                    <div className="box-product-inner">
                      <div className="test-kits">
                        {" "}
                        {product?.testKit ? <span>Test Kit</span> : <></>}
                      </div>
                      <div className="img-product-box">
                        {/* <img src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/ProductTestTubes.png" alt="" /> */}
                        <h5>{product?.name}</h5>
                      </div>
                      <div className="test-pro-info">
                        <span>{product?.shortDescription}</span>
                      </div>
                      <div className="content_product_bx">
                        <div className="total-test">
                          <span>
                            <img
                              src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/testincludeicon.png"
                              alt=""
                            />{" "}
                            {countBiomarkers(product)} Tests Included
                          </span>
                          <span>
                            <img
                              src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/bloodsampleicon.png"
                              alt=""
                            />{" "}
                            Type: {product?.testType?.testType}
                          </span>
                        </div>

                        <p>
                          $
                          {parseFloat(product?.salePrice) > 0
                            ? product?.salePrice
                            : product?.regularPrice}
                        </p>
                        <div className="crd-btn-grid-prod">
                          <div className="">
                            <button
                              onClick={() => addToCart(product)}
                              className="ad-to-crt"
                            >
                              Add to cart
                            </button>
                          </div>
                          <div className="">
                            <button
                              onClick={() => handleInnerProduct(product)}
                              className="lrn-more-btn"
                            >
                              Learn more
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <Slider {...settings3} className="" >
                {products?.slice(0, 4).map((product) => ( 
                  <div className="box-product-prnt productinner-mb hd-division-2" key={product?.id}>
                    <div className="box-product-inner">
                      <div className="test-kits">
                        {" "}
                        {product?.testKit ? <span>Test Kit</span> : <></>}
                      </div>
                      <div className="img-product-box">
                        {/* <img src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/ProductTestTubes.png" alt="" /> */}
                        <h5>{product?.name}</h5>
                      </div>
                      <div className="test-pro-info">
                        <span>{product?.shortDescription}</span>
                      </div>
                      <div className="content_product_bx">
                        <div className="total-test">
                          <span>
                            <img
                              src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/testincludeicon.png"
                              alt=""
                            />{" "}
                            {countBiomarkers(product)} Tests Included
                          </span>
                          <span>
                            <img
                              src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/bloodsampleicon.png"
                              alt=""
                            />{" "}
                            Type: {product?.testType?.testType}
                          </span>
                        </div>

                        <p>
                          $
                          {parseFloat(product?.salePrice) > 0
                            ? product?.salePrice
                            : product?.regularPrice}
                        </p>
                        <div className="crd-btn-grid-prod">
                          <div className="">
                            <button
                              onClick={() => addToCart(product)}
                              className="ad-to-crt"
                            >
                              Add to cart
                            </button>
                          </div>
                          <div className="">
                            <button
                              onClick={() => handleInnerProduct(product)}
                              className="lrn-more-btn"
                            >
                              Learn more
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                </Slider>
              </div>
            </div>
          </div>
        </section>
      </>

      <Footer />
    </div>
  );
}

export default ProductInner;
