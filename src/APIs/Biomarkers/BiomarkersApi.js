import React, { useState, useEffect } from "react";
import Header from "../../Components/Header/Header";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Deletepopup from "../../Components/Popups/Deletepopup";
import useFetch from "../Get";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import axios from "axios";
import { getCookie, getRole } from "../../assets/helpers/Helpers";
import adminicon6 from "../../assets/images/adminicon6.svg";
import adminicon2 from "../../assets/images/adminicon2.svg";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
function BiomarkersApi() {
  const location = useLocation();
  const [path, setPath] = useState("");
  // const [show1, setShow1] = useState(false);
  const [show, setShow] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [id, setID] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(5);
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
  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(
        `${process.env.REACT_APP_BASE_URL}/biomarker/delete/${id}`,
        {
          headers: {
            Authorization: `${token}`,
          },
        }
      );

      if (res?.status === 200) {
        setShow(false);

        setPopupMessage(`Biomarker Deleted Successfully`);
        setLoading(true);
        setStatus(true);
        refetch();
      }
    } catch (error) {
      if (error?.response?.status === 500) {
        setPopupMessage(`Server error: ${error?.response?.data?.message}`);
        setLoading(true);
        setStatus(false);
      } else if (error?.response?.status === 402) {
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

  useEffect(() => {
    setPath(location.pathname);
  }, [location]);

  const [show1, setShow1] = useState(false);

  const handleClose1 = () => setShow1(false);
  const handleShow1 = () => setShow1(true);

  return (
    <div className="dashboards product-admin">
      <div className="container-1600">
        <div className="left-right-bar">
          <div className="sidebaradmin">
            <div className="my-file-upload">
            <img src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/optimalogo.png" className="w-50"/>
              <div className="admin-menus">
                <ul>
                  <li className={path === "/biomarkers-list" ? "active" : " "}>
                    <img src={adminicon6} /> <Link to="#"> Biomarkers</Link>
                  </li>
                  <li className={path === "/biomarkers-api" ? "active" : " "}>
                    <img src={adminicon2} /> <Link to="#"> Biomarkers API</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <section className="admin-side-side   pt-5">
            <div className="d-flex justify-content-between align-items-center">
              <h1
                className="mean-admin-title"
                style={{ color: "var(--Slate)", fontWeight: "600" }}
              >
                Biomarkers
              </h1>
            </div>
            <div className="d-flex justify-content-end gap-3">
              <div className="biomarkerbtn">
                <Link to="/AddBiomarker">Add</Link>
              </div>
              <div className="pagin text-end ">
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
              </div>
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
                      {value?.role == "1" || value?.role == "4" ? (
                        <button
                          onClick={() => {
                            handleShow();
                            setID(item?.id);
                          }}
                        >
                          {" "}
                          <i
                            className="fa-solid fa-trash"
                            style={{ color: "var(--Slate)" }}
                          ></i>
                        </button>
                      ) : (
                        <> </>
                      )}
                    </li>
                  </ul>
                </div>
              ))}

              {/* Pagination start */}
              <div className="d-flex justify-content-between align-items-end">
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
              </div>
              {/* Pagination end */}

              {/* {show && <Deletepopup handleShow={setShow} />} */}
              {/* table body end */}
            </div>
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

      {show && (
        <Deletepopup
          handleShow={setShow}
          text={" Biomarker"}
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

export default BiomarkersApi;
