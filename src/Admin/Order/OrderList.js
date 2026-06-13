import React, { useState, useEffect } from "react";
import axios from "axios";
import { getCookie } from "../../assets/helpers/Helpers";
import Header from "../../Components/Header/Header";
import Sidebar from "../../Components/Sidebar";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";
import Pagination from "../../Components/Pagination";

function OrderList() {
  const pageList = [5, 10, 15]; // show per page entries
  const orderStatusList = [
    { value: "PENDING", item: "Pending" },
    { value: "IN PROGRESS", item: "In Progress" },
    { value: "COMPLETED", item: "Completed" },
    { value: "CANCELLED", item: "Canceled" },
  ];


  const token = getCookie();
  const navigate = useNavigate();





  useEffect(() => {
    const handleResize = () => {
      const windowWidth = window.innerWidth;
      if (windowWidth < 1400) {
        setPerPageEntries(5);
      } else if (windowWidth < 1600) {
        setPerPageEntries(7);
      } else {
        setPerPageEntries(9);
      }
    };

    // Listen for resize events
    window.addEventListener('resize', handleResize);

    // Cleanup function to remove the resize event listener
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  // items per page depends on windows height ***********************************






  const [perPageEntries, setPerPageEntries] = useState(9); // page entries
  const [currentPage, setCurrentPage] = useState(1); // user current page
  const [pageCount, setPageCount] = useState(1); // total pages depend on order list
  const [filterExist, setFilterExist] = useState(false);

  const [data, setData] = useState([]); // all order list by server
  const [orderData, setOrderData] = useState([]); // display array according to entries pagination and if filtered exist
  const [filteredData, setFilteredData] = useState([]); // temp filtered data store
  // filter functionality
  const [filterState, setFilterState] = useState({
    customerName: "",
    orderStatus: "",
    total: "",
    fromDate: "",
    toDate: "",
  });

  // date formated
  // 2023-20-12T04:49:27.159Z to 20/12/2023
  const formattedDate = (date) => {
    const newFormat = date.split("T")[0];
    return newFormat;
  };

  // filter state change
  const handleFilterStateChange = (key, value) => {
    setFilterState({
      ...filterState,
      [key]: value,
    });
  };
  console.log('test')
  // filter reset
  const handleResetFilter = () => {
    setFilterExist(false);
    setCurrentPage(1);
    getAllOrder(token);
    setFilteredData([]);
    setFilterState({
      customerName: "",
      orderStatus: "",
      total: "",
      fromDate: "",
      toDate: "",
    });
  };

  const handleFilterSubmit = async (event) => {
    event.preventDefault();
    setFilterExist(true);
    let { customerName, fromDate, orderStatus, toDate, total } = filterState;

    let FILTEREDDATA = await data.filter((item) => {
      // Check customerName
      const nameMatch = customerName
        ? `${item.customer.firstName}`
          .toLowerCase()
          .includes(customerName.toLowerCase())
        : true;

      // Check orderStatus
      const statusMatch = orderStatus
        ? item.status.toLowerCase() === orderStatus.toLowerCase()
        : true;

      // Check total
      const totalMatch = total
        ? parseFloat(item.totalPrice) === parseFloat(total)
        : true;

      // Check fromDate and toDate

      const dateMatch =
        fromDate !== "" && toDate !== ""
          ? new Date(item.createdAt) >= new Date(`${fromDate}T00:00:00.000Z`) &&
          new Date(item.createdAt) <= new Date(`${toDate}T23:59:59.999Z`)
          : fromDate !== ""
            ? new Date(item.createdAt) >= new Date(`${fromDate}T00:00:00.000Z`)
            : toDate !== ""
              ? new Date(item.createdAt) <= new Date(`${toDate}T23:59:59.999Z`)
              : true;
      return nameMatch && dateMatch && statusMatch && totalMatch;
    });
    // Set current page to 1 after filtering
    setCurrentPage(1);
    const startIndex = 0;
    const endIndex = parseInt(perPageEntries);
    setFilteredData(FILTEREDDATA);
    // Update orderData state with paginated filteredData
    setOrderData(FILTEREDDATA.slice(startIndex, endIndex));

    // Update total pages
    let totalPages = Math.ceil(FILTEREDDATA.length / parseInt(perPageEntries));
    setPageCount(totalPages);
  };
  // filter functionality

  const handlePerPageChange = (event) => {
    setPerPageEntries(event.target.value);
    setCurrentPage(1);
  };

  const handlePageChange = (value) => {
    setCurrentPage(value);
  };

  // get all order
  const getAllOrder = async (token) => {
    try {
      let config = {
        headers: {
          Authorization: token,
        },
      };
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/order/getAll`,
        config
      );
      let DATA = response?.data?.orders;
      setData(DATA);
    } catch (err) {
      console.error("error", err);
    }
  };

  useEffect(() => {
    const startIndex = (currentPage - 1) * parseInt(perPageEntries);
    const endIndex = startIndex + parseInt(perPageEntries);
    if (!filterExist) {
      if (data.length > 0) {
        setOrderData(data.slice(startIndex, endIndex));
        let totalPages = Math.ceil(data.length / parseInt(perPageEntries));
        setPageCount(totalPages);
      }
    } else {
      setOrderData(filteredData.slice(startIndex, endIndex));
      let totalPages = Math.ceil(
        filteredData.length / parseInt(perPageEntries)
      );
      setPageCount(totalPages);
    }
  }, [data, perPageEntries, currentPage, filterExist, filteredData]);

  // componentDidMount
  useEffect(() => {
    if (token) {
      getAllOrder(token);
    }
  }, []);
  return (
    <div className="dashboards">
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side equal-height orderlist-height
 table-boxes">
            <h1
              className="mean-admin-title"
              style={{ color: "var(--Slate)", fontWeight: "600" }}
            >
              Order List
            </h1>
            {/* <div className="showentries">
              <label htmlFor="">Show</label>
              <select onChange={handlePerPageChange}>
                {pageList.map((item, index) => (
                  <option
                    selected={perPageEntries === item}
                    key={index}
                    value={item}
                  >
                    {item}
                  </option>
                ))}
              </select>
              <label htmlFor=""> entries</label>
            </div> */}
            <div className="row mt-3 mb-5">
              <div className="col-lg-9">
                <div className="order-lsit">
                  <div className="row-fi-order-box">
                    <ul className="order-list">
                      <li>
                        <a href="#">S.No</a>
                      </li>
                      <li>
                        <a href="#">Customer Name</a>
                      </li>
                      <li>
                        <a href="#">Phone</a>
                      </li>
                      <li>
                        <a href="#">Total</a>
                      </li>
                      <li>
                        <a href="#">Invoice No</a>
                      </li>
                      <li>
                        <a href="#">Date Added</a>
                      </li>
                      <li>
                        <a href="#">Action</a>
                      </li>
                    </ul>
                  </div>

                  {orderData.map((item, index) => (
                    <div key={index} className="body-data">
                      <ul className="sec-order-list">
                        <li>
                          <a>
                            {(currentPage - 1) * perPageEntries + index + 1}
                          </a>
                        </li>
                        <li>
                          <a>{`${item?.customer?.firstName}`}</a>
                        </li>
                        <li className="set-color-icn text-truncate">
                          <a>{`${item?.customer?.mobile}`}</a>
                        </li>
                        <li>
                          <a>{`$${item?.totalPrice}`}</a>
                        </li>
                        <li>
                          <a>{item?.invoiceNumber}</a>
                        </li>
                        <li>
                          <a>{formattedDate(item?.createdAt)}</a>
                        </li>
                        <li>
                          <button
                            onClick={() =>
                              navigate("/OrderDetail", { state: item?.id })
                            }
                          >
                            <i className="fa-solid fa-eye"></i>
                          </button>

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
</div>
                  <Pagination pageCount={pageCount} currentPage={currentPage} handlePageChange={handlePageChange} />


                  {/* Pagination end */}
                
              </div>
              <div className="col-lg-3">
                <div className="orderlist-form">
                  <div className="filter-reset">
                    <span>
                      <i className="fa-solid fa-filter"></i>Filter
                    </span>
                    <button onClick={handleResetFilter}>Reset</button>
                  </div>
                  <form onSubmit={handleFilterSubmit}>
                    {/* <div>
                      <label htmlFor="">Order ID</label>
                      <input
                        type="number"
                        placeholder="Order ID"
                        value={filters.orderId}
                        onChange={(e) =>
                          setFilters({ ...filters, orderId: e.target.value })
                        }
                      />
                    </div> */}
                    <div>
                      <label htmlFor="">Customer Name</label>
                      <input
                        type="text"
                        placeholder="Customer"
                        value={filterState.customerName}
                        onChange={(e) =>
                          handleFilterStateChange(
                            "customerName",
                            e.target.value
                          )
                        }
                      />
                    </div>
                    {/* <div>
                      <label htmlFor="">Order status</label>
                      <select
                        onChange={(e) =>
                          handleFilterStateChange("orderStatus", e.target.value)
                        }
                      >
                        <option value="" disabled selected>
                          Order status
                        </option>
                        {orderStatusList.map((v, i) => (
                          <option
                            selected={filterState.orderStatus === v.value}
                            key={i}
                            value={v.value}
                          >
                            {v.item}
                          </option>
                        ))}
                      </select>
                    </div> */}
                    <div>
                      <label htmlFor="">Total</label>
                      <input
                        type="number"
                        placeholder="Total"
                        value={filterState.total}
                        onChange={(e) =>
                          handleFilterStateChange("total", e.target.value)
                        }
                      />
                    </div>
                    <div>
                      <label htmlFor="">From Date</label>
                      <input
                        type="date"
                        value={filterState.fromDate}
                        onChange={(e) =>
                          handleFilterStateChange("fromDate", e.target.value)
                        }
                      />
                    </div>
                    <div>
                      <label htmlFor="">To Date</label>
                      <input
                        type="date"
                        value={filterState.toDate}
                        onChange={(e) =>
                          handleFilterStateChange("toDate", e.target.value)
                        }
                      />
                    </div>
                    <div className="order-apply">
                      <button type="submit">Apply</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default OrderList;
