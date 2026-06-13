import React, { useState, useEffect } from "react";
import Header from "../../Components/Header/Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../../Components/Sidebar";
import Modal from "react-bootstrap/Modal";
import deletimg from "../../assets/images/delet-img-icon.png";
import useFetch from "../../APIs/Get";
import formatDate from "../../assets/helpers/Helpers";
import Deletepopup from "../../Components/Popups/Deletepopup";
import AdminProductImg from "../../assets/images/admin-product-img.png";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import { getCookie } from "../../assets/helpers/Helpers";
import axios from "axios"
import { getRole } from "../../assets/helpers/Helpers";
import Pagination from "../../Components/Pagination";


function AdminProduct() {
  const [products, setProducts] = useState([]);

  const [show, setShow] = useState(false);

  const navigate = useNavigate();

  const [text, setText] = useState("");
  const [id, setID] = useState(0)
  const [del, setDel] = useState(false)
  const [err, setErr] = useState(false)
  const token = getCookie()
  const value = getRole();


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





  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const productsExist = filteredProducts && filteredProducts.length > 0;
  const allproductsArray = productsExist ? filteredProducts : [];
  const indexOfLastProduct = currentPage * itemsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const currentproducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const { data, refetch } = useFetch(
    `${process.env.REACT_APP_BASE_URL}/product/main/get`
  );

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`${process.env.REACT_APP_BASE_URL}/product/main/delete/${id}`, {
        headers: {
          Authorization: token
        }
      })

      if (res.status === 200) {
        setDel(false)
        refetch()
      }
    }
    catch (err) {
      setText("Error Deleting This Product Due To Foreign Key Issues")
      setErr(true)
    }
  }

  const handleEdit = (item) => {
    navigate("/editProducts", {
      state: item,
    });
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
    if (data) {
      // console.log(data);
      setProducts(data?.data);
    }
  }, [data]);

  return (
    <div className="dashboards product-admin">
      {/* <Header /> */}
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side   equal-height
">
            <h1 className="mean-admin-title" style={{ fontWeight: "600" }}>
              Products Page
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
                    {/* <Link to="">All ({products?.length})</Link> */}
                  </li>
                </ul>
                <div className="pagin text-end  d-flex gap-3">
                  <Link className="login-btn" to="/addProducts">
                    Add
                  </Link>

                
                </div>
              </div>

              {products?.length > 0 ? (
                <div className="latest-order-box-parent">
                  <div className="fi-order-box">
                    <ul className="order-list">
                      <li>
                        <a href="#"> S. No</a>
                      </li>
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
                  {currentproducts?.map((item, index) => (
                    <div className="sec-order-box" key={item?.id}>
                      <ul className="sec-order-list">
                        <li className="underline">
                          <Link
                            to=""
                            style={{ textDecoration: "underline !important" }}
                          >
                            {index + 1 + (itemsPerPage * (currentPage - 1))}
                          </Link>
                        </li>
                        <li>
                          <Link to="">{item?.name}</Link>
                        </li>
                        <li className="set-color-icn">
                          <Link to="">{countBiomarkers(item)}</Link>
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
                          <Link to="">{formatDate(item?.updatedAt)}</Link>
                        </li>

                        <li className="set-color-icn">
                          <span
                            onClick={() => handleEdit(item)}

                            style={{ marginRight: "10px", cursor: "pointer" }}
                          >
                            <i className="fa-solid fa-pencil"></i>{" "}
                          </span>

                          {value?.role == "1" || value?.role == "4" ? <button onClick={() => { setDel(true); setID(item?.id) }}>
                            {" "}
                            <i className="fa-solid fa-trash"></i>{" "}
                          </button> : <></>}
                        </li>
                      </ul>
                    </div>
                  ))}

                  {/* Pagination start */}
                  {/* <div className="d-flex justify-content-between align-items-end">
                    <div className="Pagination mt-4 ">
                      <div className="nmbering d-flex gap-3">
                        {Array.from({
                          length: Math.ceil(allproductsArray.length / itemsPerPage),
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
                          Math.ceil(allproductsArray.length / itemsPerPage) &&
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
              ) : (
                <></>
              )}
            </div>
            <Pagination pageCount={Math.ceil(allproductsArray.length / itemsPerPage)} currentPage={currentPage} handlePageChange={paginate} />

          </section>
        </div>
      </div>
      {del && <Deletepopup handleShow={setDel} text={"Product"} id={id} handleDelete={handleDelete} />}
      {err && <ErrorPopup handleShow={setErr} text={text} setText={setText} status={false} />}
    </div>
  );
}

export default AdminProduct;
