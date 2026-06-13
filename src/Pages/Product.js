import React, { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import axios from "axios";
import { CartContext } from "../assets/context/Cart";
import { TruncatedText, getRole } from "../assets/helpers/Helpers";
import { Modal } from "react-bootstrap";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import Slider from "react-slick";
// Import css files
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import AddToCartModal from "../Components/AddToCartModal"

function Product() {
  const [show, setShow] = useState(false);
  const [item, setItem] = useState();
  const [categories, setCategories] = useState([]);
  const [show1, setShow1] = useState(false);
  const [text, setText] = useState("");
  const [settingsCount, setSettingsCount] = useState(5)
  const { addToCart } = useContext(CartContext);
  const role = getRole();

  const handleClose = () => setShow(false);
  const handleShow = (item) => {
    console.log("item>>>", item)
    setItem(item);
    setShow(true);
    addToCart(item);
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: settingsCount,
    slidesToScroll: 1,
    slidesToShow: window.innerWidth > 767 ? settingsCount : 2,

  };


  const [initialVisibleProducts, setInitialVisibleProducts] = useState(8);
  const [additionalProductsToShow, setAdditionalProductsToShow] = useState(4);
  const [currentFilter, setCurrentFilter] = useState("");
  const [displayProducts, setDisplayProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);

  const [sortBy, setSortBy] = useState("featured");

  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/product/main/get`
      );

      setAllProducts(res?.data?.data);
      setDisplayProducts(res?.data?.data);
    } catch (err) {

    }
  };

  const fetchCategories = async () => {
    try {
      const data = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/category/get`
      );


      setCategories(data?.data?.data);

      let value = data?.data?.data

      value?.length < 10 ? setSettingsCount(Math.ceil(value?.length / 2)) : setSettingsCount(5)
    } catch (err) {

    }
  };

  const applyFilters = (filter) => {
    let filteredProducts = [...displayProducts];

    if (filter === "featured") {
    } else if (filter === "bestSelling") {
    } else if (filter === "alphabeticalAZ") {
      filteredProducts.sort((a, b) => a?.name.localeCompare(b?.name));
    }

    setDisplayProducts(filteredProducts);
  };

  const applyPanelFilters = (filter) => {
    if (filter === currentFilter) {
      setCurrentFilter("");
      setDisplayProducts(allProducts);
    } else {

      setCurrentFilter(filter);

      const newProducts = allProducts.filter((product) =>
        product?.productCategories?.some((link) => link?.name === filter)
      );

      setDisplayProducts(newProducts);
    }
    scrollToPosition(500);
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

  const handleInnerProduct = (item) => {
    navigate("/ProductInner", {
      state: item,
    });
  };

  const handleNavigate = () => {
    if (!role) {
      navigate("/login", {
        state: { fromProduct: true },
      });
      handleClose();
    } else {
      if (role?.role == 3) {
        navigate("/checkout");
        handleClose();
      } else {
        handleClose();

        setText("You must login as customer to checkout");
        setShow1(true);
      }
    }
  };

  const getTemplate = (category) => {
    const list = [];
    for (let i = 0; i < (category.length); i = i + 2) {
      list.push(
        <div className="inner-box-prodsmall">
          <a href>
            <div
              className={`box-prod ${category[i]?.name === currentFilter ? "box-prod-active" : ""
                }`}
              onClick={() => {
                applyPanelFilters(category[i]?.name);
              }}
            >
              <img
                src={
                  "https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/ProductGroup3527.png"
                }
                alt=""
              />
              <h3>{category[i]?.name}</h3>
            </div>
          </a>
          {((category.length % 2 !== 0 && i != category?.length - 1) || (category?.length % 2 === 0)) ? <a href>
            <div
              className={`box-prod ${category[i + 1]?.name === currentFilter ? "box-prod-active" : ""
                }`}
              onClick={() => {
                applyPanelFilters(category[i + 1]?.name);
              }}
            >
              <img
                src={
                  "https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/ProductGroup3527.png"
                }
                alt=""
              />
              <h3>{category[i + 1]?.name}</h3>
            </div>
          </a> : <></>}
        </div>
      );
    }



    return list;
  };


  const scrollToPosition = (position) => {
    window.scrollTo({
      top: position,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  useEffect(() => {
    applyFilters(sortBy);
  }, [sortBy]);
  const [faqOpen,SetFaqOpen] =useState(false)
  const handleOpen =()=>{
    SetFaqOpen(true)
        // document.getElementById('yourElementId').style.display = 'none';

  }
  const handleFaqClose =()=>{
    SetFaqOpen(false)
  }

  return (
    <main>
      <div className="overflow-collection-centre">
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
        <header className="main-haeder">
          <Header />
          <section className="product-banner">
            <span className="sidebannericon">
              {" "}
              <img
                src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/bannersideiconround.png"
                alt=""
              />
            </span>
            <div className="container-1600">
              <div className="product-ban-txt">
                <h2 data-aos="fade-right" data-aos-duration="800">
                  Products
                </h2>
              </div>
              <div
                className="product-banner-box-parent"
                data-aos="fade-right"
                data-aos-duration="400"
              >
                <div className="product-banner-box">
                  <div className="test-panel-top-txt">
                    <h2>Refine your search through our curated categories</h2>
                  </div>

                  <div className="inner-prod-box">
                    <Slider {...settings}>{getTemplate(categories)}</Slider>
                  </div>
                </div>
              </div>
              {/* <div className="buildown">
                <Link to="/Buildtest">Build Your Own</Link>
                <Link to="">Find Your Test</Link>
              </div> */}
              <div className="d-flex gap-4 build-test-btn">
                <Link to="/Buildtest" class="viewdemo viewtest viewdemo-3">
                  {" "}
                  <span>Build Your Own</span>{" "}
                </Link>
                <Link class="viewdemo viewtest viewdemo-3" to="/QuizStart">
                  {" "}
                  <span>Find Your Test</span>{" "}
                </Link>
              </div>
            </div>
          </section>
        </header>
        <section className="prod-boxes-sec">
          <div className="container-1600">
            {/* 
           <div className="sorting" style={{ textAlign: "end" }}>
              <DropdownButton
                className="sortingproducts"
                id="dropdown-basic-button"
                title="Sort By"
                onSelect={(eventKey) => setSortBy(eventKey)}
              >
                <Dropdown.Item eventKey="alphabeticalAZ">
                  Alphabetically A-Z
                </Dropdown.Item>
              </DropdownButton>
            </div>
          
          */}

            <div className="parent-product-boxes " id="sectionId">
              <div className="grid-product-boxes">
                {displayProducts
                  ?.slice(0, initialVisibleProducts)
                  .map((product) => (
                    <div className="box-product-prnt" key={product?.id}>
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
                          <TruncatedText
                            text={product?.shortDescription}
                            maxLength={50}
                          />
                          {/* <span>
                          {product?.shortDescription}
                        </span> */}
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
                                onClick={() => handleShow(product)}
                                className="ad-to-crt"
                                style={{ cursor: "pointer" }}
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
              </div>

              {initialVisibleProducts < displayProducts.length && (
                <div className="d-flex justify-content-center">
                  <button
                    className="viewdemo viewtest"
                    onClick={() =>
                      setInitialVisibleProducts(
                        initialVisibleProducts + additionalProductsToShow
                      )
                    }
                  >
                    <span> View More</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="look-somethng">
          <span className="circle-left">
            <img
              src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/Faqleftimg.png"
              alt=""
            />
          </span>
          <span className="circle-right">
            <img
              src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/Faqrightimg.png"
              alt=""
            />
          </span>
          <div className="container-1600">
            <div className="content-somthng">
              <h2>Looking for something specific?</h2>
              <div className="d-flex justify-content-center">
                <Link to="/Buildtest" className="viewdemo viewtest">
                  {" "}
                  <span> Build your own</span>
                </Link>
              </div>
            </div>
          </div>
          {show1 && (
            <ErrorPopup
              handleShow={setShow1}
              text={text}
              setText={setText}
              status={false}
            />
          )}
        </section>
        <Footer />
      </div>

      <AddToCartModal show={show} handleClose={handleClose} item={item} handleNavigate={handleNavigate} />
      {/* <Modal className="huz-modal logoutmodal" show={show} onHide={handleClose}>
        <Modal.Body>
          <i
            className="fa-solid fa-xmark huz-cncl-mark"
            style={{ background: "#F53546" }}
            onClick={handleClose}
          ></i>
          <h1 className="web-prdct-text text-center">{item?.name}</h1>
          <p className="web-prdct-para">Has been successfully added to your cart</p>
        </Modal.Body>
        <Modal.Footer>
          <Link className="cntnu-shop-btn" to="" onClick={handleClose}>
            Continue Shopping
          </Link>
          <button
            onClick={handleNavigate}
            className="viewdemo viewtest"
          >
            <span className=""> Checkout</span>
          </button>

        </Modal.Footer>
      </Modal> */}
    </main>
  );
}

export default Product;
