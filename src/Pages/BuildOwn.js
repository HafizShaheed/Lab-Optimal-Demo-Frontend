import React, { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import axios from "axios";
import { CartContext } from "../assets/context/Cart";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { getRole } from "../assets/helpers/Helpers";
import ErrorPopup from "../Components/Popups/ErrorPopup";
function Buildtest() {
  const [products, setProducts] = useState([]);

  const [markers, setMarkers] = useState([]);

  const [sortBy, setSortBy] = useState("featured");

  const [show1, setShow1] = useState(false);
  const [text, setText] = useState("");

  const [initialVisibleProducts, setInitialVisibleProducts] = useState(8);
  const [additionalProductsToShow, setAdditionalProductsToShow] = useState(4);
  const [show, setShow] = useState(false);
  const [show3, setShow3] = useState(false);
  const [item, setItem] = useState();

  const { addToCart } = useContext(CartContext);

  const navigate = useNavigate()

  const handleClose3 = () => setShow3(false);
  const handleShow3 = (item) => {
    setItem(item);
    setShow3(true);
    addToCart(item);
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/product/build_your_own/get`
      );

      if (res.status === 200) {
        setProducts(res?.data?.data);
      }
    } catch (err) {}
  };

  const applyFilters = (filter) => {
    let filteredProducts = [...products];

    if (filter === "featured") {
    } else if (filter === "bestSelling") {
    } else if (filter === "alphabeticalAZ") {
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    setProducts(filteredProducts);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    applyFilters(sortBy);
  }, [sortBy]);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const role = getRole();

  const handleNavigate = () => {
    if (!role) {
      navigate("/login");
      handleClose3();
    } else {
      if (role?.role == 3) {
        handleClose3();
        navigate("/checkout");
      } else {
        handleClose3();

        setText("You must login as customer to checkout");
        setShow1(true);
      }
    }
  };

  return (
    <>
      <div>
        <header className="main-haeder">
          <div className="askquestion">
            <Link to="/Faqs">Ask a Question</Link>
          </div>
          <Header />
          <section className="product-banner build-test-banner">
            <span className="sidebannericon">
              {" "}
              <img
                src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/bannersideiconround.png"
                alt=""
              />
            </span>
            <span className="sidebannericon">
              {" "}
              <img
                src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/bannersideiconround.png"
                alt=""
                style={{ left: "initial", right: "-16%" }}
              />
            </span>
            <div className="container-1600">
              <div className="product-ban-txt build-test-heading">
                <div className="">
                  {/* <Link to="/Products">
                    <i className="fa-solid fa-arrow-left"></i>Back to products
                  </Link> */}
                  <div className="d-flex mb-4 mx-4">
                    <Link to="/Products" className="viewdemo viewtest">
                      {" "}
                      <span>Back to products</span>
                    </Link>
                  </div>
                </div>
                <h2
                  data-aos="fade-right"
                  data-aos-duration="800"
                  className="aos-init aos-animate"
                >
                  Build Your Own
                </h2>
              </div>
            </div>
          </section>
        </header>
        <section className="own-test-carts-sec mt-5">
          <div className="container-1600">
            <div className="cart-main-own">
              <div className="cart-own-grid">
                {products?.slice(0, initialVisibleProducts).map((product) => (
                  <div className="cart-out-box-own" key={product?.id}>
                    <div className="cart-inner-own-test">
                      <div className="test-kits">
                        {" "}
                        {product?.testKit ? <span>Test Kit</span> : <></>}
                      </div>
                      <div className="cart-own-top">
                        <h1>{product?.name}</h1>
                        <small>
                          {product?.biomarkers?.length > 1
                            ? product?.biomarkers?.length + " tests"
                            : product?.biomarkers?.length + " test"}{" "}
                          included
                        </small>
                        <div className="btn-cart-own">
                          {product?.biomarkers?.slice(0, 2).map((biomarker) => (
                            <button
                              className="text-truncate"
                              title={`${biomarker?.name}`}
                              key={biomarker?.id}
                            >
                              {biomarker?.name}
                            </button>
                          ))}
                          {product?.biomarkers?.length === 3 ? (
                            <button
                              className="text-truncate"
                              title={`${product?.biomarkers[2]?.name} ${product?.biomarkers[2]?.description}`}
                              key={product?.biomarkers[2]?.biomarker?.id}
                            >
                              {product?.biomarkers[2]?.name}
                            </button>
                          ) : product?.biomarkers?.length > 2 ? (
                            <button
                              onClick={() => {
                                setMarkers(product?.biomarkers);
                                handleShow();
                              }}
                            >
                              +{product?.biomarkers?.length - 2} More
                            </button>
                          ) : (
                            <></>
                          )}
                        </div>
                      </div>
                      <div className="pric-cart-own-test">
                        <div className="price-own">
                          <span>
                            ${" "}
                            {parseFloat(product?.salePrice) > 0
                              ? product?.salePrice
                              : product?.regularPrice}{" "}
                          </span>
                        </div>
                        <div className="cart-own-learn-flex">
                          <Link to="" className="add-to-cart-own">
                            <button
                              style={{ cursor: "Pointer" }}
                              onClick={() => handleShow3(product)}
                            >
                              Add to cart
                            </button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {show1 && (
                <ErrorPopup
                  handleShow={setShow1}
                  text={text}
                  setText={setText}
                  status={false}
                />
              )}
            </div>
            {initialVisibleProducts < products.length && (
              <div className="d-flex justify-content-center mb-5">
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
        </section>

        <Footer />

        <Modal
          className="logoutmodal delet-modale"
          show={show}
          onHide={handleClose}
        >
          <Modal.Body onClick={handleClose} className="p-2">
            <i
              className="fa-solid fa-xmark close-mod"
              style={{ backgroundColor: "var(--Slate)" }}
            ></i>
            <div className="cart-inner-own-test">
              <div className="cart-own-top more-biomarkers">
                <h1 className="mb-2 mt-0">Biomarkers Included</h1>

                <div className="btn-cart-own">
                  {markers?.map((biomarker) => (
                    <button>{biomarker?.name}</button>
                  ))}
                </div>
              </div>
            </div>
          </Modal.Body>
        </Modal>
        
      </div>
         <Modal
        className="huz-modal logoutmodal" show={show3} onHide={handleClose3}
      >
       <Modal.Body>
            <i
              className="fa-solid fa-xmark huz-cncl-mark"
              style={{ background: "#F53546" }}
              onClick={handleClose3}
            ></i>
            <h1 className="web-prdct-text text-center">{item?.name}</h1>
            <p className="web-prdct-para">
              Has been successfully added to your cart
            </p>
          </Modal.Body>
         <Modal.Footer>
            <Link className="cntnu-shop-btn"  to="" onClick={handleClose3}>
              Continue Shopping
            </Link>
            <button onClick={handleNavigate} className="viewdemo viewtest">
              <span className=""> Checkout</span>
            </button>
          </Modal.Footer>
      </Modal>
    </>
  );
}

export default Buildtest;
