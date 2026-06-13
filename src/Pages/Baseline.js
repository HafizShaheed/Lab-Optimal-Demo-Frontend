import React, { useEffect, useState } from "react";
import Header from "../Components/Header/Header";
import { useLocation } from "react-router-dom";
import baseline from "../assets/images/baseline.png";
import baselineimg from "../assets/images/baselineimg.png";
import Footer from "../Components/Footer/Footer";
// import { CartContext } from "../Context/Cart";

function Baseline() {
  // const navigate = useNavigate();
  const location = useLocation();

  // const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState({
    id: 0,
    titleBtn: "",
    price: 0,
    shortDescription: "",
    longDescription: "",
  });

  useEffect(() => {
    if (location.state) {
      setProduct({
        id: location.state.id,
        titleBtn: location.state.product.name,
        price: location.state.product.regularPrice,
        shortDescription: location.state.shortDescription,
        longDescription: location.state.longDescription,
      });
    }
  }, []);

  return (
    <div>
      <Header />
      {product ? (
        <>
          <section className="innerbanner">
            {/* <span className="left-ban-img">
          <img src={bannerhomeleftimg} alt="" />
        </span> */}
            <div className="container-1600">
              <div className="row ">
                <div className="col-lg-6">
                  <div className="innerbannercontent">
                    <h1>{product.titleBtn}</h1>
                    <h4>${product.price}</h4>
                    <p>Per test</p>
                    <p>{product.shortDescription}</p>

                    <button>
                      <i className="fa-solid fa-cart-shopping"></i> Add to cart
                    </button>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="innerbanner-img">
                    <img src={baseline} alt="" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="baseline-sec">
            <div className="container-1600">
              <div className="row ">
                <div className="col-lg-6">
                  <div className="baseline-img">
                    <img src={baselineimg} alt="" />
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="baselinecontent">
                    {/* <h1>Peace of Mind</h1> */}

                    <p>{product.longDescription}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        <></>
      )}

      <Footer />
    </div>
  );
}

export default Baseline;
