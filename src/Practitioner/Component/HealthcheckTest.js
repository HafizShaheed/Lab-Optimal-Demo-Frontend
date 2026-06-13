import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import formatDate, { getCookie } from "../../assets/helpers/Helpers";
import axios from "axios";

function HealthcheckTest() {
  const { currentUser } = useSelector(store => store.currentUser);
  const navigate = useNavigate();
  let token = getCookie();
  const location = useLocation();
  let { id, firstName, lastName, email } = location.state;

  const [allTest, setAllTest] = useState([]); // map state
  // console.log('allTest>>>', allTest);

  const [data, setData] = useState([]); // all data
  const [currentPage, setCurrentPage] = useState(1); // current page
  const [totalPages, setTotalPages] = useState(1);
  const perPageEntries = 5; // page per entries or display entry count

  const handleNavigateDetail = (testId, productId) => {
    navigate("/CustomerTestReport", { state: { testId, productId } });
  };

  const viewResult = (testId, productId, customerId, customerName, customerEmail) => {
    navigate('/PractitionerTestResult', {
      state: {
        testId,
        productId,
        customerId,
        customerName,
        customerEmail,
      },
    })
  }

  useEffect(() => {
    if (id && token) {
      (async () => {
        try {
          let config = {
            headers: {
              Authorization: `${token}`,
              "Content-Type": "application/json",
            },
          };
          const response = await axios.get(`${process.env.REACT_APP_BASE_URL}/order/getResult/${id}`, config);
          let data = response.data?.tests;
          setData(data);
          setAllTest(data);
          setTotalPages(Math.ceil(data.length / parseInt(perPageEntries)));
        } catch (err) {
          console.error('ERROR', err);
        }
      })();
    }
    else {
      navigate('/Login');
    }
  }, []);

  useEffect(() => {
    if (data.length > 0) {
      const endIndex = parseInt(currentPage * perPageEntries);
      setAllTest(data.slice(0, endIndex));
    }
  }, [data, currentPage]);

  return (
    <div>



      <div className="customer-test-title mb-5">
        <h1 className=" mb-0" style={{ color: "var(--Slate)" }}>
          Hi{" "}
          <span>
            {" "}



            <b>{currentUser?.firstName || ''}!</b>

          </span>
        </h1>
        <h4 className=" mb-0" style={{ color: "var(--Slate)" }}>
          View tests below.
        </h4>
      </div>
      <div className="mob-customer-all-test-result">
        <div className="mob-customer-all-table">
      {allTest.length > 0 ?
        allTest.map((item, index) => (
          <div key={index} className="customer-all-test-result mb-3" style={{ backgroundColor: "#B8D9D9" }}>
            <div className="alltest-box">
              <p>Latest Result</p>
              <ul>
                <li className="mb-2">

                  <span
                    className="p-1 "
                    style={{
                      background: "#7A9EA0",
                      borderRadius: "50px",
                      color: "white",
                    }}
                  >
                    Health Checks
                  </span>
                </li>

                <li>{item?.mainProduct ? item?.mainProduct?.name : item?.buildProduct?.name}</li>



              </ul>
            </div>
            <div className="alltest-box-1 responsve-alltest-box">
              <ul>
                <li>Date</li>
                <li>PRACTITIONER</li>
                <li>RESULTS</li>
              </ul>

              <ul className="mt-4">
                <li>{item?.CollectionDate ? formatDate(item?.CollectionDate) : ''}</li>
                <li>{`${item?.practitioner?.firstName} ${item?.practitioner?.lastName}`}</li>
                <li>
                  <p>

                    <span style={{ background: "#4BB206" }}>
                      {item?.desirable || 0}
                    </span>
                    Desirable
                  </p>
                  <p>

                    <span style={{ background: "#FF221C" }}>
                      {item?.abnormal || 0}
                    </span>
                    Abnormal
                  </p>
                </li>
              </ul>
            </div>
            <div className="text-end view-result-mob">
              <button
                onClick={() =>
                  viewResult(
                    item.id,
                    item.mainProductId
                      ? item.mainProductId
                      : item.buildProductId,
                    id,
                    `${firstName} ${lastName}`,
                    email
                  )
                }
                className="btn-all-test-view">View Results</button>
            </div>
          </div>
        ))
        :
        <p>No Test</p>
      }
        </div>
      </div>
      {allTest.length > 0 &&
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
      }



    </div>
  );
}

export default HealthcheckTest;