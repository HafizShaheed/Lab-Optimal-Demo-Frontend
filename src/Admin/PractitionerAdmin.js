import React, { useState, useEffect } from "react";
import Header from "../Components/Header/Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import Modal from "react-bootstrap/Modal";
import deletimg from "../assets/images/delet-img-icon.png";
import axios from "axios";
import Deletepopup from "../Components/Popups/Deletepopup";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import { getCookie, getRole } from "../assets/helpers/Helpers";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { useDispatch, useSelector } from "react-redux";
import { unReadZero } from "../assets/Store/reducers/PractitionerPending";
import Pagination from "../Components/Pagination";

function PractionarSignupRequest() {
  const dispatch = useDispatch();
  const { unReadPrationarCount } = useSelector(
    (state) => state.PractitionerPending
  );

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
  const [list, setList] = useState(-1);

  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);

  const [loader, setLoader] = useState(false);

  const [show, setShow] = useState(false);
  const [error, setError] = useState(false);
  const [text, setText] = useState("");

  const [id, setID] = useState(0);

  const [showDiv, setShowDiv] = useState(3);

  const token = getCookie();

  const role = getRole();

  const [practitioners, setPractitioners] = useState([]);

  let list2 = [];

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const practitionersExist = practitioners && practitioners.length > 0;
  const allpractitionersArray = practitionersExist ? practitioners : [];

  const indexOfLastpractitioner = currentPage * itemsPerPage;
  const indexOfFirstpractitioner = indexOfLastpractitioner - itemsPerPage;
  const currentpractitioners = allpractitionersArray.slice(
    indexOfFirstpractitioner,
    indexOfLastpractitioner
  );


  const navigate = useNavigate();

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const fetch = async (id) => {
    try {
      let url;
      setLoader(true);
      if (id === 1) {
        url = `${process.env.REACT_APP_BASE_URL}/practitioner/get-pending`;
        dispatch(unReadZero());
        let res = await axios.get(url, {
          headers: {
            Authorization: token,
          },
        });

        setPractitioners(res?.data?.data);

        url = `${process.env.REACT_APP_BASE_URL}/practitioner/account-read`;

        res = await axios.post(url, {
          headers: {
            Authorization: token,
          },
        });
      } else if (id === 2) {
        url = `${process.env.REACT_APP_BASE_URL}/practitioner/get-declined`;

        const res = await axios.get(url, {
          headers: {
            Authorization: token,
          },
        });


        setPractitioners(res?.data?.data);
      } else if (id === 3) {
        url = `${process.env.REACT_APP_BASE_URL}/practitioner/get-approved`;

        const res = await axios.get(url, {
          headers: {
            Authorization: token,
          },
        });

        
        setPractitioners(res?.data?.data);

        // setPractitioners([res?.data?.data, ...res?.data?.data, ...res?.data?.data, ...res?.data?.data, ...res?.data?.data, ...res?.data?.data, ...res?.data?.data]);
      }

      setLoader(false);
    } catch (err) {
      console.log(err);

      setLoader(false);
    }
  };

  const update = async (email, status, index) => {
    if (role?.role !== "5") {
      setLoader(true);
      if (error) {
        return;
      }
      setList(index);
      setError(true);

      try {
        const res = await axios.post(
          `${process.env.REACT_APP_BASE_URL}/user/update-status`,
          {
            email: email,
            status: status,
          },
          {
            headers: {
              Authorization: token,
            },
          }
        );

        if (res.status === 200) {
          setList(-1);
          fetch(showDiv);
        }
      } catch (err) {
        // setList(list.filter((item) => item !== index));

        setList(-1);
        console.log(err);
      }

      setLoader(false);
    } else {
      setPopupMessage("Unauthorized");
      setLoading(true);
      setStatus(true);
    }
    setError(false);
  };

  const deletePrac = async (id, index) => {
    if (role?.role !== "5") {
      if (error) {
        return;
      }
      setError(true);
      setList(index);
      try {
        const res = await axios.delete(
          `${process.env.REACT_APP_BASE_URL}/practitioner/delete/${id}`,
          {
            headers: {
              Authorization: token,
            },
          }
        );

        if (res.status === 200) {
          fetch(showDiv);
          setShow(false);
          setText("Practitioner Deleted Successfully");
        }
      } catch (err) {
        console.log(err);
      }

      setError(false);
      setList(-1);
    } else {
      setPopupMessage("Unauthorized");
      setLoading(true);
      setStatus(true);
    }
    setError(false);
  };

  const handleNavigate = (id) => {
    navigate("/PractitionerDetail", {
      state: id,
    });
  };

  useEffect(() => {
    setCurrentPage(1);
    fetch(showDiv);
  }, [showDiv]);

  return (
    <div className="">
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side equal-height
 table-boxes">
            <h1
              className="mean-admin-title"
              style={{ color: "var(--Slate)", fontWeight: "600" }}
            >
              Practitioners{" "}
              {showDiv === 1
                ? "Signup Request"
                : showDiv === 2
                  ? "Declined Request"
                  : ""}
            </h1>
            <div className="mob-pract-admin-details">
              <div className="d-flex justify-content-between mb-2">
                <div className="signdeclinebtn">
                  <button
                    className={showDiv === 3 ? "active" : ""}
                    onClick={() => setShowDiv(3)}
                  >
                    Practitioners
                  </button>
                  <button
                    className={showDiv === 1 ? "active" : ""}
                    onClick={() => setShowDiv(1)}
                  >
                    Pending Request
                    {unReadPrationarCount != 0 ? (
                      <span>{unReadPrationarCount}</span>
                    ) : (
                      ""
                    )}
                  </button>
                  <button
                    className={showDiv === 2 ? "active" : ""}
                    onClick={() => setShowDiv(2)}
                  >
                    Declined Request
                  </button>
                </div>
                <div className="search-product">
                  <input
                    type="search"
                    placeholder="Search "


                  />
                  <i className="fa-solid fa-magnifying-glass"></i>
                </div>
              </div>
              <div className="tabsignupreq">
                {showDiv === 1 && (
                  <div className="practionar-request customer pract-request">
                    <div className="latest-order-box-parent">
                      <div className="fi-order-box">
                        <ul className="order-list">
                          <li>
                            <a>Name</a>
                          </li>
                          <li>
                            <a>Email</a>
                          </li>
                          <li>
                            <a>Phone</a>
                          </li>

                          <li>
                            <a>Status</a>
                          </li>
                        </ul>
                      </div>

                      {currentpractitioners?.map((practitioner, index) => (
                        <div className="sec-order-box" key={index}>
                          <ul className="sec-order-list">
                            <li className="underline">
                              <span
                                onClick={() => handleNavigate(practitioner?.id)}
                              >
                                {practitioner?.firstName}
                              </span>
                            </li>
                            <li className="text-truncate">
                              <a >{practitioner?.email}</a>
                            </li>
                            <li className="set-color-icn">
                              <a>{practitioner?.emergencyNumber}</a>
                            </li>

                            <li>
                              <div className="admin-logout">
                                {index === list ? (
                                  <CircularProgress />
                                ) : (
                                  <>
                                    <button
                                      onClick={() =>
                                        update(
                                          practitioner?.email,
                                          "ACTIVE",
                                          index
                                        )
                                      }
                                    >
                                      Approve
                                    </button>
                                    <button
                                      onClick={() =>
                                        update(
                                          practitioner?.email,
                                          "DECLINED",
                                          index
                                        )
                                      }
                                    >
                                      Decline
                                    </button>{" "}
                                  </>
                                )}
                              </div>
                            </li>
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {showDiv === 2 && (
                  <div className="practionar-request customer pract-request">
                    <div className="latest-order-box-parent">
                      <div className="fi-order-box">
                        <ul className="order-list">
                          <li>
                            <a>Name</a>
                          </li>
                          <li>
                            <a>Email</a>
                          </li>
                          <li>
                            <a>Phone</a>
                          </li>

                          <li>
                            <a>Status</a>
                          </li>
                        </ul>
                      </div>
                      {currentpractitioners.map((practitioner) => (
                        <div className="sec-order-box">
                          <ul className="sec-order-list">
                            <li
                              className="underline"
                              style={{ cursor: "pointer" }}
                            >
                              <span
                                onClick={() => handleNavigate(practitioner?.id)}
                                style={{
                                  textDecoration: "underline",
                                  cursor: "pointer",
                                }}
                              >
                                {practitioner?.firstName}
                              </span>
                            </li>
                            <li className="text-truncate">
                              <a  >{practitioner.email}</a>
                            </li>
                            <li className="set-color-icn text-truncate">
                              <a>{practitioner.emergencyNumber}</a>
                            </li>

                            <li className="text-truncate">
                              <div className="admin-logout justify-content-center">
                                <button
                                  onClick={() =>
                                    update(practitioner.email, "PENDING")
                                  }
                                >
                                  Restore
                                </button>
                                <button
                                  onClick={() => {
                                    handleShow();
                                    setID(practitioner.id);
                                  }}
                                >
                                  Trash
                                </button>
                              </div>
                            </li>
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              {showDiv === 3 && (
                <div className="practionar-request">
                  <div className="latest-order-box-parent">
                    <div className="fi-order-box">
                      <ul className="order-list">
                        <li>
                          <a>Name</a>
                        </li>
                        <li>
                          <a>Email</a>
                        </li>
                        <li>
                          <a>Phone</a>
                        </li>
                        <li>
                          <a>Customers</a>
                        </li>
                        <li>
                          <a>Status</a>
                        </li>
                      </ul>
                    </div>
                    {currentpractitioners?.map((practitioner, index) => (
                      <div className="sec-order-box">
                        <ul className="sec-order-list">
                          <li className="underline">
                            <span
                              onClick={() => handleNavigate(practitioner?.id)}
                              style={{ textDecoration: "underline !important" }}
                            >
                              {practitioner?.firstName}
                            </span>
                          </li>
                          <li className="text-truncate">
                            <a  >{practitioner?.email}</a>
                          </li>
                          <li className="set-color-icn">
                            <a>{practitioner?.emergencyNumber}</a>
                          </li>
                          <li>
                            <div className="admin-logout">
                              <Link to="/practitioner-customer-list" state={{ pId: practitioner?.id }}>Show List</Link>
                            </div>
                          </li>
                          <li>
                            <div className="act-inact d-flex justify-content-evenly">
                              {list === index ? (
                                <CircularProgress />
                              ) : (
                                <>
                                  <button
                                    onClick={() => {
                                      practitioner?.status === "ACTIVE"
                                        ? null
                                        : update(
                                          practitioner?.email,
                                          "ACTIVE",
                                          index
                                        );
                                    }}
                                    className={`actve ${practitioner?.status === "ACTIVE"
                                      ? "dash-prac-status-check"
                                      : ""
                                      }`}
                                  >
                                    Active
                                  </button>
                                  <button
                                    onClick={() => {
                                      practitioner?.status === "INACTIVE"
                                        ? null
                                        : update(
                                          practitioner?.email,
                                          "INACTIVE",
                                          index
                                        );
                                    }}
                                    className={`actve Inact ${practitioner?.status === "INACTIVE"
                                      ? "dash-prac-status-uncheck"
                                      : ""
                                      }`}
                                  >
                                    {" "}
                                    Inactive
                                  </button>
                                </>
                              )}
                            </div>
                          </li>
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {/* Pagination start */}
            {/* <div className="d-flex justify-content-between align-items-end">
              <div className="Pagination mt-4 ">
                <div className="nmbering d-flex gap-3">
                  {Array.from({
                    length: Math.ceil(
                      allpractitionersArray.length / itemsPerPage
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
                  onClick={() => currentPage > 1 && paginate(currentPage - 1)}
                >
                  <i
                    className="fa-solid fa-angle-left"
                    style={{ cursor: "pointer" }}
                  ></i>
                </span>
                <span
                  onClick={() =>
                    currentPage <
                    Math.ceil(allpractitionersArray.length / itemsPerPage) &&
                    paginate(currentPage + 1)
                  }
                >
                  <i
                    className="fa-solid fa-angle-right"
                    style={{ cursor: "pointer" }}
                  ></i>
                </span>
              </div>
            </div> */}

            <Pagination pageCount={Math.ceil(allpractitionersArray.length / itemsPerPage)} currentPage={currentPage} handlePageChange={paginate} />

            {/* Pagination end */}

          </section>
        </div>
      </div>

      {/* delete modal */}
      {show && (
        <Deletepopup
          handleShow={setShow}
          id={id}
          text={"Practitioner"}
          handleDelete={deletePrac}
        />
      )}
      {loading && (
        <ErrorPopup
          text={popupMessage}
          setText={setPopupMessage}
          status={status}
          handleShow={setLoading}
        />
      )}
    </div>
  );
}

export default PractionarSignupRequest;
