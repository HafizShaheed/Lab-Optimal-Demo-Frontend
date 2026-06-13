import Footer from "../Components/Footer/Footer";
import Header from "../Components/Header/Header";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Healthhubtab from "../Components/Healthhubtab";
import HealthHubContent from "../Components/HealthHubContent";
import PopularBlogs from "../Components/PopularBlogs";
import CategoryBlogs from "../Components/CategoryBlogs";

function HealthHub() {
  const [currentPage, setCurrentPage] = useState("");
  const [blogsToDisplay, setBlogsToDisplay] = useState([]);
  console.log("blogsToDisplay>>", blogsToDisplay)


  return (
    <div className="about-innerpages Healthhb">
      <Header />

      <section className="innerbanner ">
        <span className="sidebannericon">
          <img
            src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/bannersideiconround.png"
            alt=""
          />
        </span>
        <span className="sidebannericon right-sd">
          <img
            src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/bannersideiconround.png"
            alt=""
          />
        </span>
        <div className="container-1600">
          <div className="row ">
            <div className="col-lg-12">
              <div className="innerbannercontent">
                <h1 className="blue-white">
                  {currentPage === "" ? "Health Hub" : currentPage}
                </h1>

                <p>
                  Our team of medical experts and industry professionals work <br />
                  to curate engaging articles that delve into the ever-evolving <br />
                  landscape of medical research, breakthroughs and innovations. <br />
                  Join us on a journey of discovery, learning, and ultimately, <br />
                  achieving optimal health and well-being.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Healthhubtab currentPage={currentPage} setCurrentPage={setCurrentPage} setBlogsToDisplay={setBlogsToDisplay} />

      {
        currentPage === ""
          ? <>
            <HealthHubContent />
            <PopularBlogs />
          </>
          : <CategoryBlogs blogsToDisplay={blogsToDisplay} currentPage={currentPage} />
      }


      {/* {currentPage === "" ? <HealthHubContent /> : <></>}

      <PopularBlogs newCurrentPage={currentPage} /> */}

      <section className="five-sect">
        <span className="left-ban-img">
          <img
            src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/bannerhomeleftimg.png"
            alt=""
          />
        </span>
        <div className="container">
          <div className="five-grid">
            <div className="five-grid-txt">
              <h1>Schedule one of our tests today</h1>
              {/* <a href="product.php">Book a Test</a> */}
              <div className="d-flex">
                <Link to="/Products" className="viewdemo viewtest">
                  <span className="">Book Now!</span>
                </Link>
              </div>
            </div>

            <div className="five-grid-img">
              <img
                src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/blogdetailimg.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default HealthHub;
