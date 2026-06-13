import React, { useState, useEffect, useContext, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Deletepopup from "../Components/Popups/Deletepopup";
import ErrorPopup from "../Components/Popups/ErrorPopup";

import axios from "axios";
import { getCookie } from "../assets/helpers/Helpers";
import { useSelector } from "react-redux";
import formatDate from "../assets/helpers/Helpers";
import { CartContext } from "../assets/context/Cart";
import AddToCartModal from "../Components/AddToCartModal";
import Pagination from "../Components/Pagination";
import debounce from "lodash.debounce";
import { CircularProgress } from "@mui/material";

function PractionarSignupRequest() {
  const { currentUser } = useSelector((store) => store.currentUser);
  let { id } = currentUser;
  let token = getCookie();
  const navigate = useNavigate();
  let config = {
    headers: {
      Authorization: `${token}`,
      "Content-Type": "application/json",
    },
  };

  const location = useLocation();
  const [loading, setLoading] = useState(false);

  const [showDiv, setShowDiv] = useState(
    location.state ? location.state.secondaryTab : 1,
  );
  const [runTimeUpd, setRunTimeUpd] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [pendingConnections, setPendingConnections] = useState("");
  const [pendingTests, setPendingTests] = useState("");

  const [allAP, setAllAP] = useState([]);
  const [allPR, setAllPR] = useState([]);
  const [allDP, setAllDP] = useState([]);
  const [allST, setAllST] = useState([]);
  // console.log("allAP >>", allAP)
  // console.log("allPR >>", allPR)
  // console.log("allDP >>", allDP)
  // console.log("allST >>", allST)
  const [filteredAP, setFilteredAP] = useState([]);
  const [filteredPR, setFilteredPR] = useState([]);
  const [filteredDP, setFilteredDP] = useState([]);
  const [filteredST, setFilteredST] = useState([]);
  // console.log("filteredAP >>", filteredAP)
  // console.log("filteredPR >>", filteredPR)
  // console.log("filteredDP >>", filteredDP)
  // console.log("filteredST >>", filteredST)

  const { addToCart } = useContext(CartContext);
  const [show, setShow] = useState(false);
  const [cartItem, setCartItem] = useState();

  const [currentPage, setCurrentPage] = useState(1);


  // items per page depends on windows height ***********************************
  useEffect(() => {
    const handleResize = () => {
      const windowWidth = window.innerWidth;
      if (windowWidth < 1400) {
        setItemsPerPage(4);
      } else if (windowWidth < 1600) {
        setItemsPerPage(6);
      } else {
        setItemsPerPage(9);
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




  const [itemsPerPage, setItemsPerPage] = useState(9);
  const [pageCount, setPageCount] = useState(1);
  let endingIndex = currentPage * itemsPerPage;
  let startingIndex = endingIndex - itemsPerPage;
  // console.log("startingIndex res>>", startingIndex)
  // console.log("endingIndex res>>", endingIndex)
  console.log("pageCount res>>", pageCount)

  const displayAP = filteredAP.slice(startingIndex, endingIndex);
  const displayPR = filteredPR.slice(startingIndex, endingIndex);
  const displayDP = filteredDP.slice(startingIndex, endingIndex);
  const displayST = filteredST.slice(startingIndex, endingIndex);
  // console.log("displayAP >>", displayAP)
  // console.log("displayPR >>", displayPR)
  // console.log("displayDP >>", displayDP)
  // console.log("displayST >>", displayST)

  const totalStates = [allAP, allPR, allDP, allST];
  const filteredStates = [filteredAP, filteredPR, filteredDP, filteredST];
  const filteredSetterFunction = [
    setFilteredAP,
    setFilteredPR,
    setFilteredDP,
    setFilteredST,
  ];
  const changeStatus = async (stt, prtId) => {
    if (stt === "delete") {
      try {
        const res = await axios.post(
          `${process.env.REACT_APP_BASE_URL}/customer/delete-connection`,
          {
            practitionerId: prtId,
            customerId: id,
          },
          config,
        );
      } catch (error) {
        console.error("ERROR", error);
      }
    } else {
      try {
        const res = await axios.post(
          `${process.env.REACT_APP_BASE_URL}/customer/change-status-connection`,
          {
            status: stt,
            practitionerId: prtId,
            customerId: id,
          },
          config,
        );
        console.log("suggested test res>>", res);
      } catch (error) {
        console.error("ERROR", error);
      }
    }
    setRunTimeUpd(!runTimeUpd);
  };

  const addProduct = async (status, item, prtId, itemId) => {
    console.log("addProduct>>>", status, item, prtId, itemId);
    setLoading(true);
    if (status === "purchased") {
      setCartItem(item);
      setShow(true);
      addToCart(item);
    }
    try {
      const res = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/customer/add-to-cart`,
        {
          TestStatus: status,
          practitionerId: prtId,
          customerId: id,
          productId: item.id,
          productName: item.name,
        },
        config,
      );
      console.log("addToCart res>>", res);

      if (res.status === 200) {
        // setAllST(prev => prev.filter(item => item.id !== itemId))
        // setDisplayST(prev => prev.filter(item => item.id !== itemId))
        // console.log("In filter res>>")
        setRunTimeUpd(!runTimeUpd);
      }
      setLoading(false);
    } catch (error) {
      console.error("ERROR", error);
    }
  };

  const handleClose = () => setShow(false);
  const handleNavigate = () => {
    navigate("/checkout");
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleItemsChange = (number) => {
    setItemsPerPage(number);
    let length = filteredStates[showDiv - 1].length;
    // console.log("length res>>", length)
    let totalPages = Math.ceil(length / parseInt(number));
    setPageCount(Math.ceil(parseInt(totalPages)));
  };

  const handleInputChange = (e) => {
    // console.log("handleInputChange >>", e.target.value)
    setSearchQuery(e.target.value);
    debouncedSearch(e.target.value);
  };

  const handleSearchChange = useCallback(
    (value) => {
      const stateToFilter = totalStates[showDiv - 1];
      const setterFunciton = filteredSetterFunction[showDiv - 1];

      const filteredArray = stateToFilter.filter((item) => {
        const myName = `${item?.Practitioner?.firstName} ${item?.Practitioner?.lastName}`;
        // console.log("value >>", value)
        // console.log("myName >>", myName)
        return myName.toLowerCase().includes(value.toLowerCase());
      });
      let length = filteredArray.length;
      // console.log(" handleSearchChange length res>>", length)
      let totalPages = Math.ceil(length / parseInt(itemsPerPage));
      setPageCount(Math.ceil(parseInt(totalPages)));
      setterFunciton(filteredArray);
      setCurrentPage(1);
    },
    [allAP, allPR, allDP, allST],
  );
  // }, [totalStates])

  const debouncedSearch = useCallback(debounce(handleSearchChange, 2000), [
    handleSearchChange,
  ]);

  useEffect(() => {
    setItemsPerPage(5);
    setCurrentPage(1);
    setSearchQuery("");
    if (showDiv == 1) {
      (async () => {
        try {
          const res = await axios.get(
            `${process.env.REACT_APP_BASE_URL}/customer/accepted-connection/${id}`,
            config,
          );
          const resArray = res.data?.acceptedPractitioners;
          setAllAP(resArray);
          setFilteredAP(resArray);
          let totalPages = Math.ceil(
            res.data?.acceptedPractitioners.length / parseInt(itemsPerPage),
          );
          setPageCount(Math.ceil(parseInt(totalPages)));
        } catch (error) {
          console.error("ERROR", error);
        }
      })();
    } else if (showDiv == 2) {
      (async () => {
        try {
          const res = await axios.get(
            `${process.env.REACT_APP_BASE_URL}/customer/pending-connections/${id}`,
            config,
          );
          const resArray = res.data?.pendingConnections;
          setAllPR(resArray);
          setFilteredPR(resArray);
          // setAllPR(res.data?.pendingConnections);
          // console.log(res.data?.pendingConnections)
          let totalPages = Math.ceil(
            res.data?.pendingConnections.length / parseInt(itemsPerPage),
          );
          setPageCount(Math.ceil(parseInt(totalPages)));

          // Adding read notifications
          const readConnectionsRes = await axios.get(
            `${process.env.REACT_APP_BASE_URL}/customer/read-connections/${id}`,
            config,
          );
          // console.log("readConnectionsRes>>>", readConnectionsRes)
        } catch (error) {
          console.error("ERROR", error);
        }
      })();
    } else if (showDiv == 3) {
      (async () => {
        try {
          const res = await axios.get(
            `${process.env.REACT_APP_BASE_URL}/customer/declined-connection/${id}`,
            config,
          );
          const resArray = res.data?.declinedPractitioners;
          setAllDP(resArray);
          setFilteredDP(resArray);
          // setAllDP(res.data?.declinedPractitioners);
          let totalPages = Math.ceil(
            res.data?.declinedPractitioners.length / parseInt(itemsPerPage),
          );
          setPageCount(Math.ceil(parseInt(totalPages)));
        } catch (error) {
          console.error("ERROR", error);
        }
      })();
    } else if (showDiv == 4) {
      (async () => {
        try {
          const res = await axios.get(
            `${process.env.REACT_APP_BASE_URL}/customer/suggested-tests/${id}`,
            config,
          );
          // console.log("suggested test res>>", res)
          const resArray = res.data?.data;
          setAllST(resArray);
          setFilteredST(resArray);
          // setAllST(res.data?.data);
          // setDisplayST(res.data?.data);
          // await handlePagination()
          let totalPages = Math.ceil(
            res.data?.data.length / parseInt(itemsPerPage),
          );
          setPageCount(Math.ceil(parseInt(totalPages)));

          const readSuggestionsRes = await axios.get(
            `${process.env.REACT_APP_BASE_URL}/customer/read-suggestions/${id}`,
            config,
          );
          console.log("readSuggestionsRes>>>", readSuggestionsRes);
        } catch (error) {
          console.error("ERROR", error);
        }
      })();
    }
  }, [showDiv, runTimeUpd, currentUser]);

  useEffect(() => {
    (async () => {
      const getPendingRes = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/customer/fetch-pending/${id}`,
        config,
      );
      // console.log("getPendingRes>>>", getPendingRes)
      if (getPendingRes.status === 200) {
        setPendingConnections(
          getPendingRes?.data?.pendingConnections > 0
            ? `(${getPendingRes?.data?.pendingConnections})`
            : "",
        );
        setPendingTests(
          getPendingRes?.data?.pendingTests > 0
            ? `(${getPendingRes?.data?.pendingTests})`
            : "",
        );
      }
    })();
  }, []);

  return (
    <>
      <div className="left-right-bar">
        <div className="d-flex justify-content-end">
          {/* <div className="signdeclinebtn">
                  <button
            
                  >
                  <span>
                          <img src={settimg1} alt="" className="m-1" />
                          Profile
                        </span>
                  </button>
                  <button className="active "
                
                  >
                    <span>
                          <i class="fa-solid fa-user-doctor m-1 "></i>
                          Practitioner
                        </span>
                  </button>
                  <button className="cust-pract-account"
                
                  >
                    <span>
                    <i class="fa-regular fa-user m-1"></i>                        Account Management
                        </span>
                  </button>
                </div> */}

          {/* <div className="pagin text-end pb-3">
            <select
              aria-label="Default select example"
              value={itemsPerPage}
              onChange={(e) => {
                handleItemsChange(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value={5} selected>
                5
              </option>
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={20}>20</option>
            </select>
          </div> */}
        </div>
        <h1
          className="mean-admin-title"
          style={{ color: "var(--Slate)", fontWeight: "600" }}
        >
          {" "}
          {showDiv === 1
            ? "Practitioners List"
            : showDiv === 2
              ? "Practitioners Request"
              : showDiv === 3
                ? "Practitioners Declined Request"
                : showDiv === 4
                  ? "Suggested Test"
                  : ""}
        </h1>

        <div className="cust-prac-nav">
          <ul>
            <li
              className={showDiv === 1 ? "active" : ""}
              onClick={() => setShowDiv(1)}
            >
              Practitioners List
            </li>
            <li
              className={showDiv === 2 ? "active" : ""}
              onClick={() => {
                setShowDiv(2);
                setPendingConnections("");
              }}
            >
              Practitioners Request {pendingConnections}
            </li>
            <li
              className={showDiv === 3 ? "active" : ""}
              onClick={() => setShowDiv(3)}
            >
              Declined Request
            </li>
            <li
              className={showDiv === 4 ? "active" : ""}
              onClick={() => {
                setShowDiv(4);
                setPendingTests("");
              }}
            >
              Suggested Test {pendingTests}
            </li>

          </ul>
          <div className="cust-search">
            <div className="practitioner-dash-top-search-parent position-relative">
              <span className="position-absolute">
                <i className="fa-solid fa-magnifying-glass" />
              </span>
              <input
                className="ps-5 py-3 pe-3"
                type="text"
                placeholder="Search Practitioner"
                style={{ width: "40%" }}
                value={searchQuery}
                onChange={handleInputChange}
              />
            </div>
          </div>
          {/* <div>
            <div className="pagin text-end">
              <select
                aria-label="Default select example"
                value={itemsPerPage}
                onChange={(e) => {
                  handleItemsChange(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value={5} selected>
                  5
                </option>
                <option value={10}>10</option>
                <option value={15}>15</option>
                <option value={20}>20</option>
              </select>
            </div>
          </div> */}
        </div>

        <div className="tabsignupreq">
          {showDiv === 1 && (
            <div className="practionar-request customer pract-request">
              <div className="latest-order-box-parent">

                <div className="fi-order-box">
                  <ul className="order-list">
                    <li>
                      <a>Practitioner Name</a>
                    </li>
                    <li>
                      <a>Email</a>
                    </li>
                    <li>
                      <a>Specialization</a>
                    </li>

                    <li>
                      <a>Status</a>
                    </li>
                  </ul>
                </div>

                {displayAP && displayAP.length > 0 ? (
                  displayAP.map((item, index) => (
                    <div key={index} className="sec-order-box">
                      <ul className="sec-order-list">
                        <li className="underline" style={{ cursor: "pointer" }}>
                          <Link
                            to="/PractitionerProfileDetail"
                            state={{
                              pId: item?.Practitioner?.id,
                              defaultTab: 2,
                              secondaryTab: 1,
                            }}
                          >
                            <span
                              style={{
                                textDecoration: "underline",
                                cursor: "pointer",
                              }}
                            >
                              {`${item?.Practitioner?.firstName} ${item?.Practitioner?.lastName}` ||
                                ""}
                              {/* {item?.Practitioner?.firstName || ''} */}
                            </span>
                          </Link>
                        </li>
                        <li>
                          <a>{item?.Practitioner?.email || ""}</a>
                        </li>
                        <li className="set-color-icn">
                          <a>{item?.Practitioner?.ahrpa || ""}</a>
                        </li>

                        <li>
                          <div className="admin-logout justify-content-center">
                            <Link to="/CustomerAllTest">View Test</Link>
                          </div>
                        </li>
                      </ul>
                    </div>
                  ))
                ) : (
                  <div className="sec-order-box">
                    <p className="text-center mb-0">
                      No Connected Practitioner
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {showDiv === 2 && (
            <div className="practionar-request customer pract-request">
              <div className="latest-order-box-parent">
                <div className="fi-order-box">
                  <ul className="order-list">
                    <li>
                      <a>Practitioner Name</a>
                    </li>
                    <li>
                      <a>Email</a>
                    </li>
                    <li>
                      <a>Specialization</a>
                    </li>

                    <li>
                      <a>Status</a>
                    </li>
                  </ul>
                </div>
                {displayPR && displayPR.length > 0 ? (
                  displayPR.map((item, index) => (
                    <div key={index} className="sec-order-box">
                      <ul className="sec-order-list">
                        <li className="underline" style={{ cursor: "pointer" }}>
                          <Link
                            to="/PractitionerProfileDetail"
                            state={{
                              pId: item?.Practitioner?.id,
                              defaultTab: 2,
                              secondaryTab: 2,
                            }}
                          >
                            <span
                              style={{
                                textDecoration: "underline",
                                cursor: "pointer",
                              }}
                            >
                              {/* {item?.Practitioner?.firstName || ''} */}
                              {`${item?.Practitioner?.firstName} ${item?.Practitioner?.lastName}` ||
                                ""}
                            </span>
                          </Link>
                        </li>
                        <li>
                          <a>{item?.Practitioner?.email || ""}</a>
                        </li>
                        <li className="set-color-icn">
                          <a>{item?.Practitioner?.ahrpa || ""}</a>
                        </li>
                        <li>
                          <div className="admin-logout justify-content-center">
                            <button
                              onClick={() =>
                                changeStatus("accepted", item?.Practitioner?.id)
                              }
                            >
                              Approve
                            </button>
                            <button
                              onClick={() =>
                                changeStatus("declined", item?.Practitioner?.id)
                              }
                            >
                              Decline
                            </button>
                          </div>
                        </li>
                      </ul>
                    </div>
                  ))
                ) : (
                  <div className="sec-order-box">
                    <p className="text-center mb-0">No Practitioner Request</p>
                  </div>
                )}
              </div>
            </div>
          )}


          {showDiv === 3 && (
            <div className="practionar-request customer pract-request">
              <div className="latest-order-box-parent">
                <div className="fi-order-box">
                  <ul className="order-list">
                    <li>
                      <a>Practitioner Name</a>
                    </li>
                    <li>
                      <a>Email</a>
                    </li>
                    <li>
                      <a>Specialization</a>
                    </li>

                    <li>
                      <a>Status</a>
                    </li>
                  </ul>
                </div>
                {displayDP && displayDP.length > 0 ? (
                  displayDP.map((item, index) => (
                    <div key={index} className="sec-order-box">
                      <ul className="sec-order-list">
                        <li className="underline" style={{ cursor: "pointer" }}>
                          <Link
                            to="/PractitionerProfileDetail"
                            state={{
                              pId: item?.Practitioner?.id,
                              defaultTab: 2,
                              secondaryTab: 3,
                            }}
                          >
                            <span
                              style={{
                                textDecoration: "underline",
                                cursor: "pointer",
                              }}
                            >
                              {/* {item?.Practitioner?.firstName || ''} */}
                              {`${item?.Practitioner?.firstName} ${item?.Practitioner?.lastName}` ||
                                ""}
                            </span>
                          </Link>
                        </li>
                        <li>
                          <a>{item?.Practitioner?.email || ""}</a>
                        </li>
                        <li className="set-color-icn">
                          <a>{item?.Practitioner?.ahrpa || ""}</a>
                        </li>

                        <li>
                          <div className="admin-logout justify-content-center">
                            {/* <button onClick={() => changeDeclinedRequest('restore', item?.Practitioner?.id)}>Restore</button> */}
                            <button
                              onClick={() =>
                                changeStatus("pending", item?.Practitioner?.id)
                              }
                            >
                              Restore
                            </button>
                            <button
                              onClick={() =>
                                changeStatus("delete", item?.Practitioner?.id)
                              }
                            >
                              Trash
                            </button>
                          </div>
                        </li>
                      </ul>
                    </div>
                  ))
                ) : (
                  <div className="sec-order-box">
                    <p className="text-center mb-0">No Declined Request</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {showDiv === 4 && (
            <div className="practionar-request customer pract-request">
              <div className="latest-order-box-parent">
                <div className="fi-order-box">
                  <ul className="order-list">
                    <li>
                      <a>Practitioner Name</a>
                    </li>
                    <li>
                      <a>Test Name</a>
                    </li>
                    <li>
                      <a>Send Date</a>
                    </li>

                    <li>
                      <a>Status</a>
                    </li>
                  </ul>
                </div>

                {displayST && displayST.length > 0 ? (
                  displayST.map((item, index) => (
                    <div className="sec-order-box" key={index}>
                      <div className="sec-order-box-test">
                        <ul className="sec-order-list">
                          <li className="underline" style={{ cursor: "pointer" }}>
                            <Link
                              to="/PractitionerProfileDetail"
                              state={{
                                pId: item?.Practitioner?.id,
                                defaultTab: 2,
                                secondaryTab: 4,
                              }}
                            >
                              <span
                                style={{
                                  textDecoration: "underline",
                                  cursor: "pointer",
                                }}
                              >
                                {`${item?.Practitioner?.firstName} ${item?.Practitioner?.lastName}` ||
                                  ""}
                              </span>
                            </Link>
                          </li>
                          <li>
                            <a>
                              {(item?.mainProduct
                                ? item?.mainProduct?.name
                                : item?.buildProduct?.name) || ""}
                            </a>
                          </li>
                          <li className="set-color-icn">
                            <a>{formatDate(item.createdAt) || ""}</a>
                          </li>

                          <li>
                            <div className="admin-logout justify-content-center">
                              <button
                                disabled={loading}
                                onClick={() =>
                                  addProduct(
                                    "purchased",
                                    item?.mainProduct
                                      ? item?.mainProduct
                                      : item.buildProduct,
                                    item.Practitioner.id,
                                    item.id,
                                  )
                                }
                              >
                                Add Test
                              </button>
                              <button
                                disabled={loading}
                                onClick={() =>
                                  addProduct(
                                    "deleted",
                                    item?.mainProduct
                                      ? item?.mainProduct
                                      : item.buildProduct,
                                    item.Practitioner.id,
                                    item.id,
                                  )
                                }
                              >
                                Delete
                              </button>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="sec-order-box">
                    <p className="text-center mb-0">No suggested tests.</p>
                  </div>
                )}

                {/* <div className="sec-order-box">
                <ul className="sec-order-list">
                  <li
                    className="underline"
                    style={{ cursor: "pointer" }}
                  >
                    <Link to="/PractitionerProfileDetail">
                      <span

                        style={{
                          textDecoration: "underline",
                          cursor: "pointer",
                        }}
                      >
                        Alexa Smith
                      </span>
                    </Link>
                  </li>
                  <li>
                    <a>Male Harmones</a>
                  </li>
                  <li className="set-color-icn">
                    <a>12-02-2023</a>
                  </li>

                  <li>
                    <div className="admin-logout justify-content-center">
                      <button

                      >
                        Add to Cart
                      </button>

                    </div>
                  </li>
                </ul>
              </div> */}
              </div>
            </div>
          )}

          <Pagination
            pageCount={pageCount}
            currentPage={currentPage}
            handlePageChange={handlePageChange}
          />

        </div>

        {/* delete modal */}
        {/* {show && (
        <Deletepopup
          handleShow={setShow}
          id={id}
          text={"Practitioner"}
          handleDelete={deletePrac}
        />
      )} */}
        {/* {loading && (
        <ErrorPopup
          text={popupMessage}
          setText={setPopupMessage}
          status={status}
          handleShow={setLoading}
        />
      )} */}
      </div>

      {/* ADD TO CART MODAL  */}
      <AddToCartModal
        show={show}
        handleClose={handleClose}
        item={cartItem}
        handleNavigate={handleNavigate}
      />
    </>
  );
}

export default PractionarSignupRequest;
