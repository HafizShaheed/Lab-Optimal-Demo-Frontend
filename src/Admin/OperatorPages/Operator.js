import React, { useState, useEffect } from "react";

import { Link, useNavigate } from "react-router-dom";
import Modal from "react-bootstrap/Modal";
import deletimg from "../../assets/images/delet-img-icon.png";
import Sidebar from "../../Components/Sidebar";
import Header from "../../Components/Header/Header";
import useFetch from "../../APIs/Get";
import formatDate, { getCookie } from "../../assets/helpers/Helpers";
import axios from "axios";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import Deletepopup from "../../Components/Popups/Deletepopup";

function Operator() {
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [operators, setOperators] = useState([])
  const [id, setID] = useState(0);

  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const token = getCookie();

  const handleClose = () => setShow1(false);
  const handleShow = () => setShow1(true);

// items per page depends on windows height ***********************************
useEffect(() => {
  const handleResize = () => {
    const windowWidth = window.innerWidth;
    if (windowWidth < 1400) {
      setItemsPerPage(7);
    } else if (windowWidth < 1600) {
      setItemsPerPage(9);
    } else {
      setItemsPerPage(12);
    }
  };
handleResize()

  // Listen for resize events
  window.addEventListener('resize', handleResize);

  // Cleanup function to remove the resize event listener
  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, []);
// items per page depends on windows height ***********************************



  const [itemsPerPage, setItemsPerPage] = useState(12);

  const [currentPage, setCurrentPage] = useState(1);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const { data, refetch } = useFetch(
    `${process.env.REACT_APP_BASE_URL}/user/get-all`
  );

  const handleNavigate = (item) => {
    navigate("/EditOperator", {
      state: item,
    });
  };

  const handleDelete = async () => {
    try {
      const res = await axios.delete(
        `${process.env.REACT_APP_BASE_URL}/user/delete-admin/${id}`,
        {
          headers: {
            Authorization: `${token}`,
          },
        }
      );

      handleClose();

      if (res?.status === 200) {
        setPopupMessage("Deleted successfully");
        setLoading(true);
        refetch();
      }
    } catch (err) {
      handleClose();

      if (err?.res?.status === 404) {
        setPopupMessage("No such admin exists");
        setLoading(true);
      } else {
        setPopupMessage("Error occured while deleting this admin");
        setLoading(true);
      }
    }
  };

  const operatorsExist = operators && operators.length > 0;

  const alloperatorsArray = operatorsExist ? operators : [];

  const indexOfLastProduct = currentPage * itemsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const currentoperators = alloperatorsArray.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  useEffect(() => {
    if (data?.data) {
      setOperators(data?.data);
    }
  }, [data]);

  return (
    <div className="dashboards" style={{ overflowX: "initial" }}>

      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side operatosadmin equal-height
">
            <h1 className="mean-admin-title" style={{ fontWeight: "600" }}>
              All Operators
            </h1>
            <div className="pagin text-end pb-3">
              {/* <select
                aria-label="Default select example"
                value={itemsPerPage}
                onChange={(e) => { setItemsPerPage(e.target.value); setCurrentPage(1) }}
              >
                <option value={5} selected>
                  5
                </option>
                <option value={10}>10</option>
                <option value={15}>15</option>
                <option value={20}>20</option>
              </select> */}
            </div>

            <div className="practionar-request">
              <div className="latest-order-box-parent">
                <div className="fi-order-box">
                  <ul className="order-list">
                    <li>
                      <Link to="">User Name</Link>
                    </li>
                    <li>
                      <Link to="">Name</Link>
                    </li>
                    <li>
                      <Link to="">Email</Link>
                    </li>
                    <li>
                      <Link to="">Role</Link>
                    </li>
                    <li>
                      <Link to="">Last login</Link>
                    </li>
                    <li>
                      <Link to="">Action</Link>
                    </li>
                  </ul>
                </div>
                {currentoperators?.map((item) => (
                  <div className="sec-order-box" key={item}>
                    <ul className="sec-order-list">
                      <li className="underline">{item?.username}</li>
                      <li>{item?.firstName}</li>
                      <li className="set-color-icn">{item?.email}</li>
                      <li>{item?.role.role.toUpperCase()}</li>
                      <li>
                        {item?.lastLogin === null
                          ? "Hasn't Logged-in Yet"
                          : formatDate(item?.lastLogin)}
                      </li>
                      <li>
                        <button
                          onClick={() => handleNavigate(item)}
                          style={{ marginRight: "30px" }}
                        >
                          <i className="fa-solid fa-pencil"></i>{" "}
                        </button>
                        <Link
                          to=""
                          onClick={() => {
                            handleShow();
                            setID(item.id);
                          }}
                        >
                          {" "}
                          <i className="fa-solid fa-trash"></i>
                        </Link>
                      </li>
                    </ul>
                  </div>
                ))}

              </div>
              {/* Pagination start */}
              <div className="d-flex justify-content-between align-items-end">
                <div className="Pagination mt-4 ">
                  <div className="nmbering d-flex gap-3">
                    {Array.from({
                      length: Math.ceil(
                        alloperatorsArray.length / itemsPerPage
                      ),
                    }).map((_, index) => (
                      <span
                        key={index}
                        className={
                          currentPage === index + 1
                            ? "active-pagination"
                            : "pginte-curser"
                        }
                        onClick={() => paginate(index + 1)}
                      >
                        {index + 1}
                      </span>
                    ))}
                  </div>
                  <div className="linepag">
                    <span></span>
                  </div>
                </div>
                <div className="left-right-arrow-pag">
                  <span
                    className="p-3"
                    onClick={() =>
                      currentPage > 1 && paginate(currentPage - 1)
                    }
                  >
                    <i
                      className="fa-solid fa-angle-left"
                      style={{ cursor: "pointer" }}
                    ></i>
                  </span>
                  <span
                    onClick={() =>
                      currentPage <
                      Math.ceil(alloperatorsArray.length / itemsPerPage) &&
                      paginate(currentPage + 1)
                    }
                  >
                    <i
                      className="fa-solid fa-angle-right"
                      style={{ cursor: "pointer" }}
                    ></i>
                  </span>
                </div>
              </div>
              {/* Pagination end */}
            </div>




          </section>
        </div>
      </div>

      {show1 && <Deletepopup handleShow={setShow1} text={"Operator"} id={id} handleDelete={handleDelete} />}

      {loading && (
        <ErrorPopup
          text={popupMessage}
          setText={setPopupMessage}
          status={false}
          handleShow={setLoading}
        />
      )}
    </div>
  );
}

export default Operator;
