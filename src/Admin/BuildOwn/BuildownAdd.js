import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import Header from "../../Components/Header/Header";
import Sidebar from "../../Components/Sidebar";
import useFetch from "../../APIs/Get";
import forwardicon from "../../assets/images/forwardicon.png";
import axios from "axios";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import { getCookie } from "../../assets/helpers/Helpers";
import plusiconBio from "../../assets/images/plusiconBio.svg";
import minusBio from "../../assets/images/minusBio.svg";
import Pagination from "../../Components/Pagination";

function BuildownAdd() {
  // const [selectTest, setSelectTest] = React.useState("");

  const [buildprice, setBuildPrice] = useState({
    name: "",
    RegularPrice: "",
    SalePrice: "",
    SkuPrice: "",
    testKit: false,
    biomarkers: [],
  });
  const [isButtonDisabled, setButtonDisabled] = useState(false);
  const token = getCookie();
  const location = useLocation();
  const navigate = useNavigate();
  const [mainHeading, setMainHeading] = useState("Add");
  const [dynamicEndpoint, setDynamicEndpoint] = useState("/add");
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);


  //BIOMARKERS PAGE UPDATED
  const { data } = useFetch(`${process.env.REACT_APP_BASE_URL}/biomarker/get`);

  const [availableItems, setAvailableItems] = useState(data?.data || []);
  const [selectedItems, setSelectedItems] = useState([]);

  const [showBiomarker, setShowBiomarker] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const searchedBiomarkers = availableItems.filter((biomarker) =>
    biomarker.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const indexOfLastProduct = currentPage * itemsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const displaySearchedBiomarkers = searchedBiomarkers.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const BuildTestName = (values) => {
    if (values.length >= 25) {
      return;
    }

    setBuildPrice({ ...buildprice, name: values });
  };

  const BuildRegularPirce = (values) => {
    if (values.length >= 8) {
      return;
    }

    if (parseFloat(buildprice?.SalePrice) > parseFloat(values)) {
      setPopupMessage(
        "Sorry, sale price cannot be greater than regular price."
      );
      setStatus(false);
      setLoading(true);
      return;
    }

    setBuildPrice({ ...buildprice, RegularPrice: values });
  };

  const BuildSalePrice = (values) => {
    if (values.length >= 8) {
      return;
    }
    if (parseFloat(buildprice?.RegularPrice) < parseFloat(values)) {
      setPopupMessage(
        "Sorry, sale price cannot be greater than regular price."
      );
      setStatus(false);
      setLoading(true);
      return;
    }

    setBuildPrice({ ...buildprice, SalePrice: values });
  };

  const BuildSkuPrice = (values) => {
    if (values.length >= 8) {
      return;
    }
    setBuildPrice({ ...buildprice, SkuPrice: values });
  };

  const handleAddItem = (item) => {
    setAvailableItems((prevAvailableItems) =>
      prevAvailableItems.filter((i) => i?.id !== item?.id)
    );
    setSelectedItems((prevSelectedItems) => [...prevSelectedItems, item]);
  };

  const handleRemoveItem = (item) => {
    setSelectedItems((prevSelectedItems) =>
      prevSelectedItems.filter((i) => i?.id !== item?.id)
    );
    setAvailableItems((prevAvailableItems) => [...prevAvailableItems, item]);
  };

  const handleTestKitChange = (event) => {
    const isChecked = event.target.checked;

    setBuildPrice((prevBuildPrice) => ({
      ...prevBuildPrice,
      testKit: isChecked,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!buildprice.name) {
        setPopupMessage("Please enter a Name.");
        setStatus(false);
        setLoading(true);
      } else if (!buildprice.RegularPrice) {
        setPopupMessage("Please enter Regular Price.");
        setStatus(false);
        setLoading(true);
      } else if (selectedItems.length < 1) {
        setPopupMessage("Please add Biomarker.");
        setStatus(false);
        setLoading(true);
      } else {
        try {
          //CONVERTING SELECTED ITEMS OF BIOMARKERS FROM NAME TO IDS

          const biomarkerIds = selectedItems.map((biomarkerName) => {
            const selectedBiomarker = data?.data.find(
              (item) => item.name === biomarkerName
            );
            return selectedBiomarker ? selectedBiomarker.id : null;
          });
          await axios.post(
            `${process.env.REACT_APP_BASE_URL}/product/build_your_own` +
            dynamicEndpoint,
            {
              name: buildprice.name.trim(),
              regularPrice: formatDecimal(buildprice.RegularPrice),
              salePrice: formatDecimal(
                buildprice.SalePrice ? buildprice.SalePrice : ""
              ),
              sku: buildprice.SkuPrice.trim(),
              testKit: buildprice.testKit,
              biomarkers: biomarkerIds,
            },
            {
              headers: {
                Authorization: `${token}`,
                "Content-Type": "application/json",
              },
            }
          );

          setPopupMessage("Form submitted successfully!");
          setStatus(true);
          setLoading(true);

          setTimeout(() => {
            setBuildPrice({
              name: "",
              RegularPrice: "",
              SalePrice: "",
              SkuPrice: "",
              testKit: false,
              biomarkers: "",
            });
            navigate("/Buildown");
          }, 800);
        } catch (error) {
          console.log(error);
          if (error?.response?.data?.message) {
            setPopupMessage("This product already exists");
            setLoading(true);
            return;
          }

          if (error?.response) {
            setPopupMessage(`Server error: ${error?.response?.status}`);
          } else if (error?.request) {
            setPopupMessage("No response from the server");
          } else {
            setPopupMessage("An error occurred while making the request");
          }

          setStatus(false);
          setLoading(true);
        }
      }
    } catch (err) { }
  };

  const handleClick = () => {
    setButtonDisabled(true);
  };

  const handleShow = (index) => {
    // const totalPanels = testPanels.length;
    // setSelectedPanelIndex(index < totalPanels ? index : totalPanels - 1);

    // setSelectedBiomarkers(testPanels[index].biomarkers);
    setShowBiomarker(true);
  };

  const handleBiomarkerAdd = (biomarker) => {
    let currentBiomarkers = [...selectedItems];
    if (currentBiomarkers.includes(biomarker)) {
      // currentBiomarkers.filter(bio => bio === biomarker)
      currentBiomarkers = currentBiomarkers.filter((bio) => bio !== biomarker);
    } else {
      currentBiomarkers.push(biomarker);
    }
    setSelectedItems(currentBiomarkers);
  };

  const handleClose = () => {
    setSearchQuery('')
    setShowBiomarker(false);
  };

  function formatDecimal(value) {
    // Check if the value is a valid number
    if (!isNaN(parseFloat(value))) {
      // Use toFixed to always have two decimal places
      return parseFloat(value).toFixed(2);
    }
  }

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1)
  };

  const handlePageChange = (value) => {
    setCurrentPage(value);
  };

  useEffect(() => {
    if (data && data?.data) {
      const items = data?.data;

      if (location.state) {
        const value = location.state;
        if (!value == "") {
          setMainHeading("Edit");
          setDynamicEndpoint("/update/" + value.id);

          // Map biomarkers from location.state to corresponding data array
          const mappedBiomarkers = value.biomarkers.map((locationBiomarker) => {
            const correspondingBiomarker = data?.data.find(
              (dataBiomarker) => dataBiomarker.id === locationBiomarker.id
            );
            return correspondingBiomarker || locationBiomarker;
          });

          const updatedAvailableItems = items.filter(
            (item) =>
              !mappedBiomarkers.some((mappedItem) => mappedItem.id === item.id)
          );

          const receivedBiomarkers = value.biomarkers.map(biomarker => biomarker.name)

          setSelectedItems(receivedBiomarkers);

          setBuildPrice({
            name: value?.name,
            RegularPrice: value?.regularPrice,
            SalePrice: value?.salePrice,
            SkuPrice: value?.sku,
            testKit: value?.testKit,
            biomarkers: receivedBiomarkers,
          });

          setAvailableItems(items);
        }
      } else {
        setAvailableItems(items);
      }
    }
  }, [data, location.state]);

  // useEffect(() => {
  //   const biomarkersArray = selectedItems?.map((item) => item?.id);

  //   setBuildPrice((prevBuildPrice) => ({
  //     ...prevBuildPrice,
  //     biomarkers: biomarkersArray,
  //   }));
  // }, [selectedItems]);

  // useEffect(() => {
  //   const startIndex = (currentPage - 1) * parseInt(itemsPerPage);
  //   const endIndex = startIndex + parseInt(itemsPerPage);
  //    const abc = searchedBiomarkers.slice(startIndex, endIndex)
  //   setDisplaySearchedBiomarkers(...abc);
  // }, [searchedBiomarkers, currentPage, itemsPerPage]);

  return (
    <>
      <div className="dashboards">
        <div className="container-1600">
          <div className="left-right-bar">
            <Sidebar />

            <section className="admin-side-side equal-height
 table-boxes">
              <div className="d-flex justify-content-between mb-3">
                <h1
                  className="mean-admin-title mb-0"
                  style={{ fontWeight: "600" }}
                >
                  {" "}
                  Build Your own
                </h1>
                <Link to="/Buildown">
                  <img className="bck-btn-img" src={forwardicon} alt="" />
                </Link>
              </div>
              {!showBiomarker ? (
                <form onSubmit={handleSubmit}>
                  <div className="row addtestbuildrow mb-5">
                    <div className="col-lg-7">
                      <div className="form-group">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Test Name"
                          value={buildprice.name}
                          onChange={(e) => BuildTestName(e.target.value)}
                        />
                      </div>
                      <div className="addNcut ">
                        {/* <p className="selet-biom">Select Biomarker</p>
                        <div className="addtestname mt-4">
                          <ul>
                            {selectedItems &&
                              selectedItems.map((item) => (
                                <li key={item?.id} className="mb-4">
                                  <span>
                                    <i
                                      style={{ cursor: "pointer" }}
                                      className="fa-regular fa-circle-xmark"
                                      onClick={() => handleRemoveItem(item)}
                                    ></i>{" "}
                                    {item?.name}
                                  </span>
                                </li>
                              ))}
                          </ul>
                        </div> */}
                        <div className="addprice-sku">
                          <div>
                            <label htmlFor="">Regular Price</label>
                            <input
                              type="number"
                              step=".01"
                              min={0}
                              value={buildprice.RegularPrice}
                              onChange={(e) =>
                                BuildRegularPirce(e.target.value)
                              }
                            />
                          </div>
                          <div>
                            <label htmlFor="">Sale Price</label>
                            <input
                              type="number"
                              step=".01"
                              min={0}
                              value={buildprice.SalePrice}
                              onChange={(e) => BuildSalePrice(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="form-txt">
                          <input
                            type="checkbox"
                            checked={buildprice.testKit}
                            onChange={handleTestKitChange}
                          />
                          <p>Test Kit Included</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-5">
                      <div className="biomarkerlivepreview">
                        <h2>Live Preview</h2>
                        <div className="cart-out-box-own">
                          <div className="cart-inner-own-test">
                            <div className="cart-own-top">
                              <h1>{buildprice.name}</h1>
                              <small style={{ textAlign: "start" }}>
                                {selectedItems ? selectedItems.length : "No"}{" "}
                                tests included
                              </small>
                              <div className="btn-cart-own">
                                {selectedItems &&
                                  selectedItems.map((item) => (
                                    <div key={item}>
                                      <button
                                        onClick={handleClick}
                                        disabled={isButtonDisabled}
                                      >
                                        {item}
                                      </button>
                                    </div>
                                  ))}
                              </div>
                            </div>
                            <div className="pric-cart-own-test">
                              <div className="price-own text-center">
                                <span>
                                  $
                                  {parseFloat(buildprice.SalePrice) > 0
                                    ? buildprice.SalePrice
                                    : buildprice.RegularPrice}
                                </span>
                              </div>
                              <div className="cart-own-learn-flex">
                                <Link to="" className="add-to-cart-own">
                                  Add to Cart
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                        <button type="submit" className="publishbtn">
                          Publish
                        </button>
                      </div>
                    </div>
                    <div className="col-lg-7">
                      <div className="d-flex justify-content-between align-items-center mt-4">
                        <h2 className="label-title">Biomarkers</h2>
                        <div className="">
                          <a
                            className="biomarkeraddbtn blue text-white"
                            onClick={handleShow}
                          >
                            {selectedItems.length < 1 ? "Add" : "Edit"}
                          </a>
                        </div>
                      </div>

                      {/* <div className="biomarkers-add">
                        <ul>
                          {selectedItems &&
                            selectedItems.map((item) => (
                              <div key={item?.id}>
                                <li>
                                  {item?.name}

                                  <i
                                    style={{ cursor: "pointer" }}
                                    className="fa-solid fa-plus"
                                    onClick={() => handleAddItem(item)}
                                  ></i>
                                </li>
                              </div>
                            ))}
                        </ul>
                      </div> */}
                      {selectedItems && selectedItems.length > 0 && (
                        <div className="biomarkers-add">
                          <ul>
                            {selectedItems.map((item) => (
                              <div key={item}>
                                <li>
                                  {item}
                                  {/* <i
                                    style={{ cursor: "pointer" }}
                                    className="fa-solid fa-plus"
                                    onClick={() => handleAddItem(item)}
                                  ></i> */}
                                </li>
                              </div>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </form>
              ) : (
                <div>
                  <div className="biomarkers-added-new">
                    <h4>Biomarkers</h4>

                    {selectedItems.length > 0 ? (
                      <>
                        <div className="bio-proadded">
                          {selectedItems.map((biomarker, index) => {
                            return <p key={biomarker}>{biomarker}</p>;
                          })}
                        </div>
                      </>
                    ) : (
                      <p key="noBiomarker">
                        Please add biomarkers from the list below.
                      </p>
                    )}
                  </div>
                  <div className="mt-5 mb-3">
                    <h1
                      className="mean-admin-title"
                      style={{ fontWeight: "600" }}
                    >
                      Select Biomarkers
                    </h1>
                    <div className="categoriesFilter">
                      <div className="search-product">
                        <input
                          type="text"
                          placeholder="Select Biomarkers"
                          value={searchQuery}
                          onChange={handleSearchChange}
                        />
                        <i className="fa-solid fa-magnifying-glass"></i>
                      </div>
                    </div>
                  </div>

                  <div className="biomarker">
                    <div className="biomarker-table-head mt-3">
                      <ul>
                        <li>S. No</li>
                        <li>Biomarker</li>
                        <li>Measurement_Unit</li>
                        <li>Description</li>
                        <li>Action</li>
                      </ul>
                    </div>

                    <div className="biomarker-table-body">
                      {/* <ul>
                        <li>1</li>
                        <li className="text-truncate">Item name</li>
                        <li>unit</li>
                        <li className="text-truncate">Lorem, ipsum dolor.</li>
                        <li>
                          <button>
                            <img src={plusiconBio} alt="" className="" />
                          </button>
                        </li>
                      </ul> */}

                      {displaySearchedBiomarkers.map((biomarker, ind) => {
                        return (
                          <ul key={biomarker.id}>
                            <li>
                              {(currentPage - 1) * itemsPerPage + ind + 1}
                            </li>
                            <li className="text-truncate">{biomarker.name}</li>
                            <li>{biomarker.units.unit}</li>
                            <li className="text-truncate">
                              {biomarker?.description !== ""
                                ? biomarker?.description
                                : biomarker?.male_desc !== ""
                                  ? biomarker?.male_desc
                                  : biomarker?.female_desc}
                            </li>
                            <li>
                              <button
                                onClick={() =>
                                  handleBiomarkerAdd(biomarker.name)
                                }
                              >
                                <img
                                  src={
                                    selectedItems.includes(biomarker.name)
                                      ? minusBio
                                      : plusiconBio
                                  }
                                  alt=""
                                  className=""
                                />
                              </button>
                            </li>
                          </ul>
                        );
                      })}
                    </div>
                  </div>
                  {/* Pagination start */}
                  <Pagination pageCount={searchedBiomarkers.length / itemsPerPage} currentPage={currentPage} handlePageChange={handlePageChange} />
                  {/* Pagination end */}
                  <div className="biomarkerbtn my-3">
                    <button type="submit" onClick={handleClose}>
                      Save
                    </button>
                  </div>
                </div>
                // <p> biomarkers page </p>
              )}
            </section>
          </div>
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
    </>
  );
}

export default BuildownAdd;
