import React, { useState } from "react";
import Header from "../../../Components/Header/Header";
import { Link } from "react-router-dom";
import Sidebar from "../../../Components/Sidebar";
import adminproductimg from "../../../assets/images/adminproductimg.png";
import Deletepopup from "../../../Components/Popups/Deletepopup";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
// import useFetch from "../../APIs/Get";

function AllBlogsDetail() {
  const [show, setShow] = useState(false);
  // const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [defaultTab, setDefaultTab] = useState(0);

  // const { data, error, isPending } = useFetch(
  //   `${process.env.REACT_APP_BASE_URL}/blogs/get-all`
  // );

  return (
    <div className="dashboards product-admin">
      {/* <Header /> */}
      <div className="container-1600">
        <div className="">
          {/* <Sidebar /> */}

          <section className="admin-side-side   pt-5">
            {/* <h1 className="mean-admin-title" style={{ fontWeight: "600" }}>
              All Blogs
            </h1> */}

            <div className="practionar-request Blogstable ">
              <div className="showTable">
                <ul>
                  <li>
                  {/* <Tabs defaultActiveKey={defaultTab} id="uncontrolled-tab-example">
                  <Tab
                    eventKey={1}
                    title={
                      <span>
                         All (45)
                      </span>
                    }
                  >
                    
                  </Tab>
                  </Tabs> */}
                    <Link to="">All (45)</Link>
                    <Link to="">Published (40)</Link>
                    <Link to="">Trash (5)</Link>
                  </li>
                </ul>
                <div className="pagin text-end">
                <select aria-label="Default select example">
                  <option value={5} selected>
                    5
                  </option>
                  <option value={10}>10</option>
                  <option value={15}>15</option>
                  <option value={20}>20</option>
                </select>
              </div>
              </div>
              
              <div className="latest-order-box-parent">
                <div className="fi-order-box blog-order-box">
                  <ul className="order-list">
                    <li style={{ opacity: "0" }}>
                      <a href="#"> </a>
                    </li>
                    <li style={{ textAlign: "left" }}>
                      <a href="#">Title </a>
                    </li>
                    <li>
                      <a href="#">Date Modified</a>
                    </li>
                    <li>
                      <a href="#">Action</a>
                    </li>
                  </ul>
                </div>

                <div className="sec-order-box blog-second-order-box">
                  <ul className="sec-order-list">
                    <li className="underline">
                      <Link
                        to="/CustomerDetial"
                        style={{ textDecoration: "underline !important" }}
                      >
                        <img src={adminproductimg} alt="" />
                      </Link>
                    </li>
                    <li style={{ textAlign: "left" }}>
                      <a href="#">
                        What Are the Benefits of Regular Exercise for Heart
                        Health?
                      </a>
                    </li>
                    <li className="set-color-icn">
                      <a href="#">20-January-2023</a>
                    </li>
                    <li className="set-color-icn">
                      <Link to="" style={{ marginRight: "10px" }}>
                        <i className="fa-solid fa-pencil"></i>{" "}
                      </Link>

                      <button onClick={handleShow}>
                        {" "}
                        <i className="fa-solid fa-trash"></i>{" "}
                      </button>
                    </li>
                  </ul>
                </div>
                <div className="sec-order-box blog-second-order-box">
                  <ul className="sec-order-list">
                    <li className="underline">
                      <Link
                        to="/CustomerDetial"
                        style={{ textDecoration: "underline !important" }}
                      >
                        <img src={adminproductimg} alt="" />
                      </Link>
                    </li>
                    <li style={{ textAlign: "left" }}>
                      <a href="#">
                        What Are the Benefits of Regular Exercise for Heart
                        Health?
                      </a>
                    </li>
                    <li className="set-color-icn">
                      <a href="#">20-January-2023</a>
                    </li>
                    <li className="set-color-icn">
                      <Link to="" style={{ marginRight: "10px" }}>
                        <i className="fa-solid fa-pencil"></i>{" "}
                      </Link>

                      <button onClick={handleShow}>
                        {" "}
                        <i className="fa-solid fa-trash"></i>{" "}
                      </button>
                    </li>
                  </ul>
                </div>
                <div className="sec-order-box blog-second-order-box">
                  <ul className="sec-order-list">
                    <li className="underline">
                      <Link
                        to="/CustomerDetial"
                        style={{ textDecoration: "underline !important" }}
                      >
                        <img src={adminproductimg} alt="" />
                      </Link>
                    </li>
                    <li style={{ textAlign: "left" }}>
                      <a href="#">
                        What Are the Benefits of Regular Exercise for Heart
                        Health?
                      </a>
                    </li>
                    <li className="set-color-icn">
                      <a href="#">20-January-2023</a>
                    </li>
                    <li className="set-color-icn">
                      <Link to="" style={{ marginRight: "10px" }}>
                        <i className="fa-solid fa-pencil"></i>{" "}
                      </Link>

                      <button onClick={handleShow}>
                        {" "}
                        <i className="fa-solid fa-trash"></i>{" "}
                      </button>
                    </li>
                  </ul>
                </div>
              
              </div>
            </div>
          </section>
        </div>
      </div>

      {show && <Deletepopup handleShow={setShow} />}
    </div>
  );
}

export default AllBlogsDetail;
