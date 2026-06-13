import React, { useState, useEffect } from "react";
import Sidebar from "../Components/Sidebar";
import Header from "../Components/Header/Header";
import { Link, useNavigate } from "react-router-dom";
import Deletepopup from "../Components/Popups/Deletepopup";
import useFetch from "../APIs/Get";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import axios from "axios";
import { getCookie, getRole } from "../assets/helpers/Helpers";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Pagination from "../Components/Pagination"

function Biomarkers() {
  // const [show1, setShow1] = useState(false);
  const [show, setShow] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [id, setID] = useState(0);

// items per page depends on windows height ***********************************
useEffect(() => {
  const handleResize = () => {
    const windowWidth = window.innerWidth;
    if (windowWidth < 1400) {
      setItemsPerPage(14);
    } else if (windowWidth < 1600) {
      setItemsPerPage(15);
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





  const [itemsPerPage, setItemsPerPage] = useState(24);
  const [biomarkers, setBiomarkers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [biomarkerPopup, setBiomarkerPopup] = useState([]);

  const value = getRole();

  const handleShow = () => setShow(true);

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);
  const token = getCookie();
  const navigate = useNavigate();

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const { data, refetch } = useFetch(
    `${process.env.REACT_APP_BASE_URL}/biomarker/get`
  );

  const handleEdit = (item) => {
    navigate("/EditBiomarkers", {
      state: item,
    });
  };

  const handlePreview = (item) => {
    navigate("/PreviewBiomarker", {
      state: item,
    });
  };

  const handleView = (item) => {
    // console.log(item, " item new view");
    handleShow1();
    setBiomarkerPopup(item);
  };


  const productsExist = biomarkers && biomarkers.length > 0;

  const allProductsArray = productsExist ? biomarkers : [];

  const indexOfLastProduct = currentPage * itemsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const currentProducts = allProductsArray.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  useEffect(() => {
    if (data?.data) {
      setBiomarkers(data?.data);
    }
  }, [data]);

  const [show1, setShow1] = useState(false);

  const handleClose1 = () => setShow1(false);
  const handleShow1 = () => setShow1(true);

  return (
    <div className="dashboards product-admin">
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side   equal-height
">
            <div className="d-flex justify-content-between align-items-center">
              <h1
                className="mean-admin-title"
                style={{ color: "var(--Slate)", fontWeight: "600" }}
              >
                Biomarkers
              </h1>
            </div>
            <div className="d-flex  gap-3 biomarker-search-bar">
            <div className="search-product">
                <input
                  type="search"
                  placeholder="Search Recommendation"
                />
                <i className="fa-solid fa-magnifying-glass"></i>
              </div>
              <div className="biomarkerbtn">
                <Link to="/AddBiomarker">Add</Link>
              </div>
              {/* <div className="pagin text-end ">
                <select
                  aria-label="Default select example"
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(e.target.value);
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

            <div className="biomarker">
              <div className="biomarker-table-head mt-3">
                <ul>
                  <li>S.No</li>
                  <li>Biomarker</li>
                  <li>Measurement Unit</li>
                  <li>Description</li>
                  <li>Action</li>
                </ul>
              </div>

              {currentProducts.map((item, index) => (
                <div className="biomarker-table-body" key={item?.id}>
                  <ul>
                    <li>{index + 1 + (currentPage - 1) * itemsPerPage}</li>
                    <li className="text-truncate">{item?.name}</li>
                    <li> {item?.units?.unit}</li>
                    <li className="text-truncate">
                      {item?.description !== ""
                        ? item?.description
                        : item?.male_desc !== ""
                          ? item?.male_desc
                          : item?.female_desc}
                    </li>
                    <li>
                      <button onClick={() => handlePreview(item)}>
                        <i
                          className="fa fa-eye "
                          aria-hidden="true"
                          style={{
                            marginRight: "20px",
                            color: "var(--Slate)",
                          }}
                        ></i>
                      </button>
                      <button onClick={() => handleEdit(item)}>
                        <i
                          className="fa-solid fa-pencil"
                          style={{
                            marginRight: "20px",
                            color: "var(--Slate)",
                          }}
                        ></i>{" "}
                      </button>{" "}
                    </li>
                  </ul>
                </div>
              ))}

              {/* Pagination start */}
              {/* <div className="d-flex justify-content-between align-items-end">
                <div className="Pagination mt-4 ">
                  <div className="nmbering d-flex gap-3">
                    {Array.from({
                      length: Math.ceil(allProductsArray.length / itemsPerPage),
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

              {/* {show && <Deletepopup handleShow={setShow} />} */}
              {/* table body end */}
            </div>
            <Pagination pageCount={Math.ceil(allProductsArray.length / itemsPerPage)} currentPage={currentPage} handlePageChange={paginate} />
          </section>
        </div>

        {/* delete modal */}
        <Modal
          className="logoutmodal readonlybiomarkersmodal"
          show={show1}
          onHide={handleClose1}
        >
          <Modal.Body>
            <i
              className="fa-solid fa-xmark close-mod"
              style={{ background: "var(--Slate)" }}
              onClick={handleClose1}
            ></i>
            <h2> Biomarker Details </h2>
            <div className="readonlybio">
              <div className="">
                <p>Biomarker Name </p>
                <span>{biomarkerPopup?.name}</span>
              </div>
              <div className="">
                <p>Measurement Unit </p>
                <span>{biomarkerPopup?.units?.unit}</span>
              </div>

              <div className="">
                <p>Male Definition</p>
                <span>
                  {biomarkerPopup?.male_desc
                    ? biomarkerPopup?.male_desc
                    : " N/A"}
                </span>
              </div>

              <div className="">
                <p>Female Description</p>
                <span>
                  {biomarkerPopup?.female_desc
                    ? biomarkerPopup?.female_desc
                    : "N/A"}
                </span>
              </div>

              <div className="">
                <p>Why do deviations occur and what does this mean?</p>
                <span>{biomarkerPopup?.description}</span>
              </div>

              <div className="">
                <p>How to test ? </p>
                <span>{biomarkerPopup?.test_Testosterone}</span>
              </div>

              <div className="">
                <p>What specialist is required?</p>
                <span>{biomarkerPopup?.specialist}</span>
              </div>

              <div className="">
                <p>General recommendations</p>
                <span>{biomarkerPopup?.recommendation}</span>
              </div>

              <div className="">
                <p>Methods to increase</p>
                <span>{biomarkerPopup?.methods_Increase}</span>
              </div>

              <div className="">
                <p>Methods to decrease</p>
                <span>{biomarkerPopup?.methods_Decrease}</span>
              </div>

              <div className="">
                <p>References</p>
                <span>{biomarkerPopup?.references}</span>
              </div>

              <div className="biomarker-table mt-5">
                <div className="biomarkertbhead">
                  <ul>
                    <li>Group</li>
                    <li>Age</li>
                    <li>Reference </li>
                    <li>Optimal</li>
                  </ul>
                </div>
                <div className="biomarkertbhead">
                  <ul
                    style={{ background: "var(--Pale-Aqua)", color: "black" }}
                  >
                    <li>Male</li>
                    <li>0-18</li>
                    <li className="d-flex gap-2 justify-content-center">
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.children_Male_References ?? "{}"
                          )?.min
                        }
                        disabled
                      />
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.children_Male_References ?? "{}"
                          )?.max
                        }
                        disabled
                      />
                    </li>
                    <li className="d-flex gap-2 justify-content-center">
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.children_Male_Optimal ?? "{}"
                          )?.min
                        }
                        disabled
                      />
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.children_Male_Optimal ?? "{}"
                          )?.max
                        }
                        disabled
                      />
                    </li>
                  </ul>
                </div>
                <div className="biomarkertbhead">
                  <ul
                    style={{ background: "var(--Pale-Aqua)", color: "black" }}
                  >
                    <li>Male</li>
                    <li>19-49</li>
                    <li className="d-flex gap-2 justify-content-center">
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.adult_Male_References ?? "{}"
                          )?.min
                        }
                        disabled
                      />
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.adult_Male_References ?? "{}"
                          )?.max
                        }
                        disabled
                      />
                    </li>
                    <li className="d-flex gap-2 justify-content-center">
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(biomarkerPopup?.adult_Male_Optimal ?? "{}")
                            ?.min
                        }
                        disabled
                      />
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(biomarkerPopup?.adult_Male_Optimal ?? "{}")
                            ?.max
                        }
                        disabled
                      />
                    </li>
                  </ul>
                </div>
                <div className="biomarkertbhead">
                  <ul
                    style={{ background: "var(--Pale-Aqua)", color: "black" }}
                  >
                    <li>Male</li>
                    <li>50+</li>
                    <li className="d-flex gap-2 justify-content-center">
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.elder_Male_References ?? "{}"
                          )?.min
                        }
                        disabled
                      />
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.elder_Male_References ?? "{}"
                          )?.max
                        }
                        disabled
                      />
                    </li>
                    <li className="d-flex gap-2 justify-content-center">
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(biomarkerPopup?.elder_Male_Optimal ?? "{}")
                            ?.min
                        }
                        disabled
                      />
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(biomarkerPopup?.elder_Male_Optimal ?? "{}")
                            ?.max
                        }
                        disabled
                      />
                    </li>
                  </ul>
                </div>

                <div className="biomarkertbhead">
                  <ul
                    style={{ background: "var(--Pale-Aqua)", color: "black" }}
                  >
                    <li>Female</li>
                    <li>0-18</li>
                    <li className="d-flex gap-2 justify-content-center">
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.children_Female_References ?? "{}"
                          )?.min
                        }
                        disabled
                      />
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.children_Female_References ?? "{}"
                          )?.max
                        }
                        disabled
                      />
                    </li>
                    <li className="d-flex gap-2 justify-content-center">
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.children_Female_Optimal ?? "{}"
                          )?.min
                        }
                        disabled
                      />
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.children_Female_Optimal ?? "{}"
                          )?.max
                        }
                        disabled
                      />
                    </li>
                  </ul>
                </div>
                <div className="biomarkertbhead">
                  <ul
                    style={{ background: "var(--Pale-Aqua)", color: "black" }}
                  >
                    <li>Female</li>
                    <li>19-49</li>
                    <li className="d-flex gap-2 justify-content-center">
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.adult_Female_References ?? "{}"
                          )?.min
                        }
                        disabled
                      />
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.adult_Female_References ?? "{}"
                          )?.max
                        }
                        disabled
                      />
                    </li>
                    <li className="d-flex gap-2 justify-content-center">
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.adult_Female_Optimal ?? "{}"
                          )?.min
                        }
                        disabled
                      />
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.adult_Female_Optimal ?? "{}"
                          )?.max
                        }
                        disabled
                      />
                    </li>
                  </ul>
                </div>
                <div className="biomarkertbhead">
                  <ul
                    style={{ background: "var(--Pale-Aqua)", color: "black" }}
                  >
                    <li>Female</li>
                    <li>50+</li>
                    <li className="d-flex gap-2 justify-content-center">
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.elder_Female_References ?? "{}"
                          )?.min
                        }
                        disabled
                      />
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.elder_Female_References ?? "{}"
                          )?.max
                        }
                        disabled
                      />
                    </li>
                    <li className="d-flex gap-2 justify-content-center">
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.elder_Female_Optimal ?? "{}"
                          )?.min
                        }
                        disabled
                      />
                      <input
                        type="number"
                        placeholder={
                          JSON.parse(
                            biomarkerPopup?.elder_Female_Optimal ?? "{}"
                          )?.max
                        }
                        disabled
                      />
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Modal.Body>
        </Modal>
      </div>

     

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

export default Biomarkers;
