import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../../Components/Sidebar";
import Deletepopup from "../../Components/Popups/Deletepopup";
import useFetch from "../../APIs/Get";
import formatDate, {
  getCookie,
  getRole,
} from "../../assets/helpers/Helpers.js";

import axios from "axios";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import Pagination from "../../Components/Pagination"

function Buildown() {
  const [show, setShow] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);

  const [id, setID] = useState(0);


// items per page depends on windows height ***********************************
useEffect(() => {
  const handleResize = () => {
    const windowWidth = window.innerWidth;
    if (windowWidth < 1400) {
      setItemsPerPage(6);
    } else if (windowWidth < 1600) {
      setItemsPerPage(8);
    } else {
      setItemsPerPage(11);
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




  const [itemsPerPage, setItemsPerPage] = useState(11);
  const [currentPage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  const token = getCookie();

  const role = getRole();

  const handleShow = () => setShow(true);

  const { data, refetch } = useFetch(
    `${process.env.REACT_APP_BASE_URL}/product/build_your_own/get`
  );

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleEdit = (item) => {
    navigate("/BuildownAdd", {
      state: item,
    });
  };

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(
        `${process.env.REACT_APP_BASE_URL}/product/build_your_own/delete/${id}`,
        {
          headers: {
            Authorization: token,
          },
        }
      );

      if (res?.status === 200) {
        setShow(false);

        setPopupMessage(`Deleted Successfully`);
        setLoading(true);
        setStatus(true);

        refetch();
      }
    } catch (err) {
      if (err?.response?.status === 500) {
        setPopupMessage(`Server error: ${err?.response?.data?.message}`);
        setLoading(true);
        setStatus(false);
      } else if (err?.response?.status === 402) {
        setPopupMessage(`Cannot delete because it is included in a product`);
        setLoading(true);
        setStatus(false);
      } else {
        setPopupMessage("An error occurred while making the request");
        setLoading(true);
        setStatus(false);
      }
    }
  };

  function countBiomarkers(product) {
    let biomarkerCount = 0;

    if (product.testPanels && Array.isArray(product.testPanels)) {
      product.testPanels.forEach((panel) => {
        if (panel.biomarkers && Array.isArray(panel.biomarkers)) {
          biomarkerCount += panel.biomarkers.length;
        }
      });
    }
    return biomarkerCount;
  }

  useEffect(() => {
    if (data?.data) {
      setProducts(data?.data);
    }
  }, [data]);

  const filteredProducts = products.filter((product) =>
    new RegExp(searchTerm, "i").test(product.name)
  );

  const productsExist = filteredProducts && filteredProducts.length > 0;
  const allProductsArray = productsExist ? filteredProducts : [];

  const indexOfLastProduct = currentPage * itemsPerPage;

  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const currentProducts = allProductsArray.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  return (
    <div className="dashboards Buildownadmin">
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side   equal-height
">
            <h1 className="mean-admin-title" style={{ fontWeight: "600" }}>
              Build Your own
            </h1>

           
            <div className="practionar-request ">
              <div className="showTable">
                <ul>
                  <li>
                  <div className="categoriesFilter">
              <div className="search-product">
                <input
                  type="text"
                  placeholder="Search Product"
                  value={searchTerm}
                  onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1) }}
                />
                <i className="fa-solid fa-magnifying-glass"></i>
              </div>
            </div>
                    {/* <Link to="">All ({data?.data?.length})</Link> */}
                  </li>
                </ul>
                <div className="pagin text-end  d-flex gap-3">
                  <Link className="login-btn" to="/BuildownAdd">
                    Add
                  </Link>

                  {/* <select
                    aria-label="Default select example"
                    value={itemsPerPage}
                    onChange={(e) => {
                      setItemsPerPage(e.target.value);
                      setCurrentPage(1);
                    }}
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={15}>15</option>
                    <option value={20}>20</option>
                  </select> */}
                </div>
              </div>

              <div className="latest-order-box-parent">
                <div className="fi-order-box">
                  <ul className="order-list">
                    <li>
                      <a href="#">Name </a>
                    </li>
                    <li>
                      <a href="#">No. of Biomarkers</a>
                    </li>
                    <li>
                      <a href="#">Price</a>
                    </li>

                    <li>
                      <a href="#">Date Modified</a>
                    </li>
                    <li>
                      <a href="#">Action</a>
                    </li>
                  </ul>
                </div>
                {currentProducts.map((item) => (
                  <div className="sec-order-box" key={item.id}>
                    <ul className="sec-order-list">
                      <li>
                        <a href="#" onClick={(event) => event.preventDefault()}>
                          {item.name}
                        </a>
                      </li>
                      <li className="set-color-icn">
                        <a href="#" onClick={(event) => event.preventDefault()}>
                          {item?.biomarkers?.length}
                        </a>
                      </li>
                      <li className="set-color-icn">
                        <a href="#" onClick={(event) => event.preventDefault()}>
                          <>
                            {parseFloat(item?.salePrice) > 0 ? (
                              <>
                                <del>${item.regularPrice}</del> <br />$
                                {item.salePrice}
                              </>
                            ) : (
                              "$" + item?.regularPrice
                            )}
                          </>
                        </a>
                      </li>
                      <li>
                        <Link to="">{formatDate(item.updatedAt)}</Link>
                      </li>
                      <li className="set-color-icn">
                        <button
                          style={{ marginRight: "10px" }}
                          onClick={() => handleEdit(item)}
                        >
                          <i className="fa-solid fa-pencil"></i>{" "}
                        </button>
                        {role?.role == "1" || role?.role == "4" ? (
                          <button
                            onClick={() => {
                              setID(item.id);
                              handleShow();
                            }}
                          >
                            {" "}
                            <i className="fa-solid fa-trash"></i>{" "}
                          </button>
                        ) : (
                          <></>
                        )}
                      </li>
                    </ul>
                  </div>
                ))}

                {/* Pagination start */}
                {/* <div className="d-flex justify-content-between align-items-end">
                  <div className="Pagination mt-4 gap-3">
                    <div className="nmbering d-flex gap-3">
                      {Array.from({
                        length: Math.ceil(
                          filteredProducts.length / itemsPerPage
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
                        Math.ceil(allProductsArray.length / itemsPerPage) &&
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


                {/* Pagination end */}
              </div>
              <Pagination pageCount={Math.ceil(filteredProducts.length / itemsPerPage)} currentPage={currentPage} handlePageChange={paginate} />

            </div>
          </section>
        </div>
      </div>

      {show && (
        <Deletepopup
          handleShow={setShow}
          text={"Product"}
          id={id}
          handleDelete={handleDelete}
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

export default Buildown;
