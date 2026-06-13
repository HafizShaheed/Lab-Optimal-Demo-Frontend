import React, { useEffect, useState } from "react";
import Header from "../Components/Header/Header";
import Sidebar from "../Components/Sidebar";

import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function CustomerTest() {
  const location = useLocation();
  const navigate = useNavigate();
  let UID = location?.state?.customer?.id;
  console.log(location);

  const [allTest, setAllTest] = useState([]); // map state
  console.log("allTest>>>", allTest);

  const [data, setData] = useState([]); // all data
  const [currentPage, setCurrentPage] = useState(1); // current page
  const [totalPages, setTotalPages] = useState(1);
  const perPageEntries = 5; // page per entries or display entry count

  const formatedDate = (dateString) => {
    const date = new Date(dateString);
    const formattedDate = date.toISOString().split("T")[0];
    return formattedDate;
  };

  const handleNavigateDetail = (testId, productId) => {
    // console.log("a>>>", testId, "b>>>", productId);
    navigate("/TestReport", {
      state: {
        testId,
        productId,
        customerId: location?.state?.customer?.id,
        name: `${location?.state?.customer?.firstName} ${location?.state?.customer?.lastName}`,
      },
    });
    // /TestReport
  };

  useEffect(() => {
    if (!UID) {
      navigate("/CustomerRequest");
    } else {
      (async () => {
        try {
          const response = await axios.get(
            `${process.env.REACT_APP_BASE_URL}/order/getResult/${UID}`
          );
          let apiData = response.data?.tests;
          setData(apiData);
          console.log("response", apiData);
          setTotalPages(Math.ceil(apiData.length / parseInt(perPageEntries)));
        } catch (err) {
          console.error(err);
        }
      })();
    }
  }, []);

  useEffect(() => {
    if (data.length > 0) {
      const endIndex = parseInt(currentPage * perPageEntries);
      setAllTest(data.slice(0, endIndex));
    }
  }, [data, currentPage]);

  return (
    <div className="dashboards">
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side equal-height
 table-boxes">
            <h1
              className="mean-admin-title"
              style={{ color: "var(--Slate)", fontWeight: "600" }}
            >
              {" "}
              <Link to={-1}>
                <i className="fa-solid fa-chevron-left"></i>
              </Link>{" "}
              All Test
            </h1>
            <div className="testall">
              <div className="fi-order-box">
                <ul className="order-list">
                  <li>
                    <a href="#">Test</a>
                  </li>
                  <li>
                    <a href="#">Date</a>
                  </li>
                  <li>
                    <a href="#">Practitioner</a>
                  </li>
                  <ul>
                    <p>Result</p>
                    <div className="two-lnk">
                      <li>
                        <a href="#">Desireable</a>
                      </li>
                      <li>
                        <a href="#">Abnormal</a>
                      </li>
                    </div>
                  </ul>
                </ul>
              </div>

              {allTest && allTest.length > 0 ? (
                allTest.map((item, index) => (
                  <div key={index} className="sec-order-box">
                    <ul className="sec-order-list">
                      <li className="underline">
                        {item.mainProduct ? (
                          <p>{item?.mainProduct?.name}</p>
                        ) : (
                          <p>{item?.buildProduct?.name}</p>
                        )}
                      </li>
                      <li>
                        <p>{formatedDate(item?.CollectionDate)}</p>
                      </li>
                      <li className="set-color-icn">
                        <p>{`${item?.practitioner?.firstName} ${item?.practitioner?.lastName}`}</p>
                      </li>
                      <li>
                        <p>{item?.desirable}</p>
                      </li>
                      <li>
                        <p>{item?.abnormal}</p>
                      </li>
                      <li>
                        <button
                          onClick={() =>
                            handleNavigateDetail(
                              item.id,
                              item.mainProductId
                                ? item.mainProductId
                                : item.buildProductId
                            )
                          }
                        >
                          {/* const { testId, productId } = req.body; */}
                          <i className="fa-solid fa-eye"></i>
                        </button>
                      </li>
                    </ul>
                  </div>
                ))
              ) : (
                <div className="sec-order-box">
                  <div className="no-test-des">No Test</div>
                </div>
              )}
              </div>
              <div className=" my-4 d-flex justify-content-center">
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                  className={`btn-test-view-more my-4 ${currentPage === totalPages ? "cursor-not-allowed" : ""
                    }`}
                >
                  Load More
                </button>
              
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default CustomerTest;
