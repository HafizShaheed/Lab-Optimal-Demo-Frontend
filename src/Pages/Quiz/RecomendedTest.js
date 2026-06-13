import React, { useEffect, useState, useContext } from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import droptest1 from "../../assets/images/droptest1.svg";
import biomarkersvg from "../../assets/images/biomarkersvg.svg";
import dayssvg from "../../assets/images/dayssvg.svg";
import testins1 from "../../assets/images/testins1.svg";
import testins2 from "../../assets/images/testins2.svg";
import testins3 from "../../assets/images/testins3.svg";
import testins4 from "../../assets/images/testins4.svg";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { countBiomarkers, getCookie } from "../../assets/helpers/Helpers";
import axios from "axios";
import { CartContext } from '../../assets/context/Cart'
import AddToCartModal from "../../Components/AddToCartModal";

function RecomendedTest() {
  const navigate = useNavigate();
  const location = useLocation();
  // console.log("location", location)
  const [cartItem, setCartItem] = useState();
  const [show, setShow] = useState(false);
  const { addToCart } = useContext(CartContext);

  let token = getCookie();

  const handleBack = () => {
    console.log("handleBack", location)
    if (location?.state?.quizStep) {
      let state = { quizStep: location?.state?.quizStep }
      navigate('/quiz', { state })
    }
    else {
      navigate('/quiz')
    }
  }

  const handleNavigate = () => {
    navigate("/checkout");
  };

  let testName = location.state?.testName;

  const [productDetail, setProductDetail] = useState({});
  // console.log("productDetail>>>", productDetail)

  let config = {
    headers: {
      Authorization: `${token}`,
      "Content-Type": "application/json",
    },
  };

  const addProduct = async () => {
    // console.log("addProduct>>>", status, item, prtId, itemId)
    // setLoading(true)
    setCartItem(productDetail);
    setShow(true);
    addToCart(productDetail);


  }

  const handleClose = () => setShow(false);


  useEffect(() => {
    if (testName) {
      (async () => {
        try {
          const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/customer/fetch-quiz-test/${testName}`, config);
          setProductDetail(res.data?.product);
        }
        catch (err) {
          console.error("ERROR", err);
        }
      })();
    }
  }, [testName]);
  return (
    <div>
      <Header />

      <section className=" recom-test-sec">
        <div className="container-1600">
          <div className="row">
            <span className="backtoquiz mb-3">
              <button onClick={handleBack}>
                {" "}
                <i className="fa-solid fa-left-long"></i> Back to Quiz
              </button>
            </span>
            <div className="col-lg-3">
              <h2 className="rectitle">
                Recommended <br />
                Tests
              </h2>
              <div className="recom-testtab">
                <ul className="nav nav-tabs" id="myTab" role="tablist">
                  <li className="nav-item" role="presentation">
                    <p>01</p>
                    <button
                      className="nav-link active"
                      id="home-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#home"
                      type="button"
                      role="tab"
                      aria-controls="home"
                      aria-selected="true"
                    >
                      {productDetail?.name || ''}
                    </button>
                  </li>
                </ul>
                <div className="d-flex justify-content-center">
                  <Link to="" className="btnadtocart"
                    onClick={addProduct}

                  >
                    <i className="fa-solid fa-cart-shopping"></i> Add to cart
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-9">
              <div className="tab-content" id="myTabContent">
                <div
                  className="tab-pane fade show active"
                  id="home"
                  role="tabpanel"
                  aria-labelledby="home-tab"
                >
                  <div className="recometesttitlebg">
                    <h1>{productDetail?.name || ''}</h1>
                  </div>
                  <div className="innertabtestcontent p-4 my-3">
                    <div className="clienttestname ">
                      <h3>Dear User</h3>
                      <p>{`You have been recommended ${productDetail?.name || ''} because:`}</p>
                    </div>
                    <hr />
                    <div className="clienttestname mt-5 d-flex justify-content-between">
                      <div className="d-flex align-items-center">
                        <img src={droptest1} alt="" className="" />
                        <h4>{productDetail?.testType?.testType || ''}</h4>
                      </div>
                      <div className="d-flex align-items-center">
                        <img src={biomarkersvg} alt="" />
                        <h4>{productDetail?.testPanels ? countBiomarkers(productDetail?.testPanels) : 0} Biomarkers</h4>
                      </div>
                      <div className="d-flex align-items-center">
                        <img src={dayssvg} alt="" />
                        <h4>{`Results estimated in ${productDetail?.estimatedDays || ''} working days`}</h4>
                      </div>
                    </div>
                    <div className="clienttestname mt-2">
                      <p>{productDetail?.longDescription || ''}</p>
                    </div>
                    <hr />

                    <div className="row test-inst-row">
                      <h1 className="my-4">Test Instructions</h1>
                      <div className="col-lg-6  mb-3 col-6">
                        <div className="rectest-instruction">
                          <img src={testins1} alt="" className="mb-4" />
                          <p>
                            {productDetail?.instructions?.split("^^^")[0]}
                          </p>
                        </div>
                      </div>

                      <div className="col-lg-6 mb-3  col-6">
                        <div className="rectest-instruction">
                          <img src={testins2} alt="" className="mb-4" />
                          <p>
                            {productDetail?.instructions?.split("^^^")[1]}
                          </p>
                        </div>
                      </div>
                      <div className="col-lg-6 col-6">
                        <div className="rectest-instruction">
                          <img src={testins3} alt="" className="mb-4" />
                          <p>
                            {productDetail?.instructions?.split("^^^")[2]}
                          </p>
                        </div>
                      </div>
                      <div className="col-lg-6 col-6">
                        <div className="rectest-instruction">
                          <img src={testins4} alt="" className="mb-4" />
                          <p>
                            {productDetail?.instructions?.split("^^^")[3]}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AddToCartModal show={show} handleClose={handleClose} item={cartItem} handleNavigate={handleNavigate} />


      <Footer />
    </div>
  );
}

export default RecomendedTest;
