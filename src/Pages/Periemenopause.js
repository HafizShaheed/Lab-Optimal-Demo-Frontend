import React from "react";
import Header from "../Components/Header/Header";
import { Link } from "react-router-dom";
import baseline from "../assets/images/baseline.png";
import baselineimg from "../assets/images/baselineimg.png";
import Footer from "../Components/Footer/Footer";

function Periemenopause() {
  return (
    <div>
      <Header />

      <section className="innerbanner">
        {/* <span className="left-ban-img">
          <img src={bannerhomeleftimg} alt="" />
        </span> */}
        <div className="container-1600">
          <div className="row ">
            <div className="col-lg-6">
              <div className="innerbannercontent">
                <h1>MyFORM periemenopause</h1>
                <h4>$79</h4>
                <p>Per test</p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  irure dolor in reprehenderit in voluptate
                </p>

                <Link to="">
                  <i className="fa-solid fa-cart-shopping"></i> Add to cart
                </Link>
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
                <h1>Peace of Mind</h1>

                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Periemenopause;
