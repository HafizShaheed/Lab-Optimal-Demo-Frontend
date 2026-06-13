import React, { useEffect, useState } from "react";
import Header from "../Components/Header/Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import healthicon from "../assets/images/healthicon.png";
import axios from "axios";
import { getCookie, getRole } from "../assets/helpers/Helpers";
import CircularProgress from "@mui/material/CircularProgress";
import Pagination from "../Components/Pagination"
import socketIO from "socket.io-client";


function CustomerReuest() {
  let socket;
  useEffect(() => {
    (async () => {
      try {
        socket =await socketIO.connect(process.env.REACT_APP_BASE_URL);
        socket.on("connect_error", (error) => {
          console.error("WebSocket connection error:", error);
          socket.disconnect();
        });
  
        // Handle socket disconnect
        socket.on("disconnect", () => {
          console.log("WebSocket disconnected");
        });
      }
      catch (err) {
        console.error("ERROR", err);
        socket = null;
      }
    })()

    return () => {
      try {
        if (socketIO) {
          socketIO.off("notification");
          socketIO.off("storeUserInfo");
          socketIO.disconnect(); // Disconnect socket on component unmount
        }
      } catch (err) {
        console.error("Cleanup error:", err);
      }
    };
  }, []);
  
  if(socket){
    socket.emit("storeUserInfo", { userId: 123, email: "user@example.com" });
  }
  const [data, setData] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loader, setLoader] = useState(false);
  const [item, setItem] = useState(-1);

  useEffect(() => {
    const handleResize = () => {
      const windowWidth = window.innerWidth;
      if (windowWidth < 1400) {
        setPerPageEntries(7);
      } else if (windowWidth < 1600) {
        setPerPageEntries(9);
      } else {
        setPerPageEntries(12);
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



  // pagination
  const [perPageEntries, setPerPageEntries] = useState(12); // page entries
  const [currentPage, setCurrentPage] = useState(1); // user current page
  const [pageCount, setPageCount] = useState(1); // total pages depend on order list
  // pagination

  const navigate = useNavigate();

  const token = getCookie();
  let roleId = getRole().role;

  const changeStatus = async (status, email, index, id) => {
    try {
      setLoader(true);
      setItem(index);
      const res = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/customer/change-status`,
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
        // Update the local array with the new status for the matching email
        const updatedCustomers = data.map((customer) => {
          if (customer.email === email) {
            return {
              ...customer,
              status: status,
            };
          }
          return customer;
        });

        // Set the updated array to the state or wherever you store your customers
        setData(updatedCustomers);

        if (socket) {
          socket.emit('customerStatusChange', { email, status, userId: id });
        }
      }

      setItem(-1);
      setLoader(false);
    } catch (err) {
      console.error(err);

      setItem(-1);
      setLoader(false);
    }
  };

  const handleNavigate = (customer) => {
    navigate("/CustomerDetial", {
      state: customer,
    });
  };
  const handleNavigatefoorHealthProfile = (customer) => {
    navigate("/HealthProfile", {
      state: customer,
    });
  };

  const handleNavigateforAddNewtest = (customer) => {
    navigate("/CustomerAddTest", {
      state: customer,
    });
  };

  const emailFormate = (email) => {
    if (email.length > 24) {
      return email.slice(0, 24) + "...";
    } else {
      return email;
    }
  };

  const handlePageChange = (value) => {
    setCurrentPage(value);
  };

  const customerAllTest = (customer) => {
    navigate("/CustomerTest", {
      state: { customer },
    });
  };

  useEffect(() => {
    const startIndex = (currentPage - 1) * parseInt(perPageEntries);
    const endIndex = startIndex + parseInt(perPageEntries);

    if (data.length > 0) {
      setCustomers(data.slice(startIndex, endIndex));
      let totalPages = Math.ceil(data.length / parseInt(perPageEntries));
      setPageCount(totalPages);
    }
  }, [data, perPageEntries, currentPage]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await axios.get(
          `${process.env.REACT_APP_BASE_URL}/customer/get`,
          {
            headers: {
              Authorization: token,
            },
          }
        );

        setData(data?.data?.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetch();
  }, []);

  return (
    <div className="">
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side equal-height
   table-boxes">
    <div className="d-flex justify-content-between mb-2">
            <h1
              className="mean-admin-title"
              style={{ color: "var(--Slate)", fontWeight: "600" }}
            >
              Customers
            </h1>
            <div className="search-product">
                <input
                  type="search"
                  placeholder="Search "
         
                />
                <i className="fa-solid fa-magnifying-glass"></i>
              </div>
              </div>  
            <div className="practionar-request customer">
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
                      <a>Health Profile</a>
                    </li>
                    <li>
                      <a>Action</a>
                    </li>
                    <li>
                      <a>Status</a>
                    </li>
                  </ul>
                </div>

                {customers &&
                  customers.map((customer, index) => (
                    <div className="sec-order-box">
                      <ul className="sec-order-list">
                        <li className="underline text-truncate">
                          <span
                            onClick={() => handleNavigate(customer?.id)}
                            style={{ textDecoration: "underline !important" }}
                          >
                            {customer?.firstName}
                          </span>
                        </li>
                        <li className="text-truncate">
                          <a>{emailFormate(customer?.email)}</a>
                        </li>
                        <li className="set-color-icn">
                          <a>{customer?.mobile}</a>
                        </li>
                        <li>
                          <span>
                            <img
                              src={healthicon}
                              alt=""
                              style={{ cursor: "pointer" }}
                              onClick={() =>
                                handleNavigatefoorHealthProfile(customer)
                              }
                            />
                          </span>
                        </li>
                        <li>
                          <div className="admin-logout admin-all-add-btn">
                            <button
                              onClick={() => customerAllTest(customer)}
                            >
                              All Test
                            </button>
                            <a
                              onClick={() =>
                                handleNavigateforAddNewtest(customer)
                              }
                            >
                              Add New Test
                            </a>
                          </div>
                        </li>
                        <li>
                          {loader && index === item ? (
                            <CircularProgress />
                          ) : (
                            <div className="act-inact d-flex justify-content-evenly">
                              <button
                                disabled={roleId == 5}
                                onClick={() =>
                                  changeStatus(
                                    "ACTIVE",
                                    customer?.email,
                                    index,
                                    customer?.id
                                  )
                                }
                                className={`actve ${customer?.status === "ACTIVE"
                                  ? "dash-prac-status-check"
                                  : ""
                                  } ${roleId == 5 ? "cursor-not-allowed" : ""}`}
                                title={
                                  roleId == 5 ? "Not Authorized" : "Active"
                                }
                              >
                                Active
                              </button>
                              <button
                                disabled={roleId == 5}
                                onClick={() =>
                                  changeStatus(
                                    "INACTIVE",
                                    customer?.email,
                                    index,
                                    customer?.id
                                  )
                                }
                                className={`actve Inact ${customer?.status === "INACTIVE"
                                  ? "dash-prac-status-uncheck"
                                  : ""
                                  } ${roleId == 5 ? "cursor-not-allowed" : ""}`}
                                title={
                                  roleId == 5 ? "Not Authorized" : "In Active"
                                }
                              >
                                Inactive
                              </button>
                            </div>
                          )}
                        </li>
                      </ul>
                    </div>
                  ))}

                {/* Pagination start */}
                {/* <div className="d-flex justify-content-between align-items-end">
                  <div className="Pagination mt-4 ">
                    <div className="nmbering d-flex gap-3">
                      {Array.from({ length: pageCount }, (_, index) => (
                        <span
                          key={index}
                          className={
                            currentPage === index + 1
                              ? "active-pagination"
                              : "pginte-curser"
                          }
                          onClick={() => handlePageChange(index + 1)}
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
                        currentPage > 1 && handlePageChange(currentPage - 1)
                      }
                    >
                      <i
                        className="fa-solid fa-angle-left"
                        style={{ cursor: "pointer" }}
                      ></i>
                    </span>
                    <span
                      onClick={() =>
                        currentPage < pageCount &&
                        handlePageChange(currentPage + 1)
                      }
                    >
                      <i
                        className="fa-solid fa-angle-right"
                        style={{ cursor: "pointer" }}
                      ></i>
                    </span>
                  </div>
                </div> */}
                {/* Pagination end */}
                {/* PAGINATION COMPONENT  */}
                </div>
                <Pagination pageCount={pageCount} currentPage={currentPage} handlePageChange={handlePageChange} /> 
              
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default CustomerReuest;
