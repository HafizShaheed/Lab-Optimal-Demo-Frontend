import React, { useEffect, useState } from "react";
import PractitionerSIdebar from "./Component/PractitionerSIdebar";
import { Link, useNavigate } from "react-router-dom";
import formatDate, { countBiomarkers, getCookie } from "../assets/helpers/Helpers";
import { useSelector, useDispatch } from "react-redux";
import { getAllProducts } from "../assets/Store/reducers/AllProducts";
import Select from 'react-select';
import { CircularProgress } from "@mui/material";
import { getAllConnectedCustomers } from "../assets/Store/reducers/PractitionerGetConnectedCustomers";
import AllTest from "./AllTest";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import axios from "axios";

const SendTest = () => {
  const customStyles = {
    menuList: (styles) => ({
      ...styles,

      "::-webkit-scrollbar": {
        width: "0.5rem",
        height: "0px",
      },
      "::-webkit-scrollbar-track": {
        background: "inset 0 0 6px rgba(0, 0, 0, 0.3)"
      },
      "::-webkit-scrollbar-thumb": {
        background: "var(--dark-Pale-Aqua)"
      },
      "::-webkit-scrollbar-thumb:hover": {
        background: "#555"
      }
    }),
    control: (styles) => ({
      ...styles,
      backgroundColor: 'white', // Change background color of control
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected ? '#4f6367' : 'white', // Change background color of selected option
    }),
  };

  let loaderStyle = {
    width: 20,
    height: 20,
    color: '#fff',
    marginLeft: 10
  }

  // assign function
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = getCookie();

  // redux redux toolkit
  const { currentUser } = useSelector(store => store.currentUser);
  let pId = currentUser.id;
  const { allProducts, loader, error } = useSelector(store => store.allProducts);
  const { allConnectedCustomers, custLoader, custErr } = useSelector(store => store.practCustomers);
  // console.log("allConnectedCustomers", allConnectedCustomers)
  // component states
  const [allTestDisplay, setAllTestDisplay] = useState(false);
  const [products, setProducts] = useState([]); // allproduct for dropdown search product
  const [searchProduct, setSearchProduct] = useState([]); // product after search product
  const [refferedProduct, setRefferedProduct] = useState([]);
  const [searchClient, setSearchClient] = useState('');
  // console.log("searchClient", searchClient)

  // error states
  const [errText, setErrText] = useState('');
  const [errExist, setErrExist] = useState(false);
  const [errStatus, setErrStatus] = useState(false);

  // api status pending loader
  const [isLoader, setIsLoader] = useState(false);

  const descriptionTrim = text => { // for description text limit maximum 50
    if (text.length > 50) {
      return text.slice(0, 50) + '...'
    }
    else {
      return text;
    }
  }

  const handleChangeSearchProduct = event => { // for search test dropdown
    if (!event) {
      setSearchProduct([]);
    }
    else {
      setSearchProduct(event);
    }
  };

  const handleChangeSearchClient = event => { // for search client dropdown
    if (!event) {
      setSearchClient('');
    }
    else {
      setSearchClient(event);
    }
  };

  const handleAddProduct = () => {
    setRefferedProduct([...refferedProduct, ...searchProduct]);
    setSearchProduct([]);
  }

  const handleRemoveItem = (id) => {
    let data = refferedProduct.filter(v => {
      return v.id !== id
    });
    setRefferedProduct(data);
  };

  const handleSubmit = async () => {
    let cId = searchClient?.value;
    let cEmail = searchClient?.email;
    let prodId = refferedProduct.map(item => {
      return item.id;
    });
    let prodName = refferedProduct.map(item => {
      return item.name;
    });
    if (!searchClient) {
      setErrExist(true);
      setErrText('Please choose a client.');
      setErrStatus(false);
    }
    else if (!refferedProduct || refferedProduct.length == 0) {
      setErrExist(true);
      setErrText('Please select at least one test.');
      setErrStatus(false);
    }
    else {
      setIsLoader(true);
      try {
        let config = {
          headers: {
            Authorization: token,
          },
        };
        const response = await axios.post(
          `${process.env.REACT_APP_BASE_URL}/practitioner/suggest-test`,
          {
            customerId: cId,
            customerEmail: cEmail,
            productIds: prodId,
            productNames: prodName,
            practitionerId: pId
          },
          config);
        // console.log("response>>>", response)
        if (response.data) {
          setSearchClient('');
          setRefferedProduct([]);
          setSearchProduct([]);
          setErrExist(true);
          setErrText('The test has been successfully sent to the client.');
          setErrStatus(false);
        }
      }
      catch (err) {
        console.log("err>>>", err)
        if (err?.response?.status === 400 && err?.response?.data?.message === "Products already suggested") {
          let existingProduct = allProducts.find(product => product.id === err?.response?.data?.productId)
          // console.log("existingProduct>>>", existingProduct)
          setErrText(`Product "${existingProduct.name}" is already suggested.`);
          setErrExist(true);
          setErrStatus(false);
        } else {
          setErrExist(true);
          setErrText('Something went wrong! Please try again later');
          setErrStatus(false);
        }
      }
      setIsLoader(false);
    }
  }

  useEffect(() => {
    if (allProducts && allProducts.length > 0) {
      setProducts(allProducts)
    }
  }, [allProducts]); // redux api fetched succes

  useEffect(() => {
    dispatch(getAllProducts(token));
    dispatch(getAllConnectedCustomers({ token, pId }));
  }, [pId]); // component didMount

  return (
    <div>
      {errExist &&
        <ErrorPopup handleShow={setErrExist} text={errText} setText={setErrText} status={errStatus} />
      }
      <div className="customer-dashboard">
        <div className="container-1600">
          <div className="left-right-bar">
            <PractitionerSIdebar />

            {allTestDisplay ?
              <AllTest refferedProduct={refferedProduct} setRefferedProduct={setRefferedProduct} setAllTestDisplay={setAllTestDisplay} handleRemoveItem={handleRemoveItem} />
              :
              <section className="admin-side-side mt-4">
                <div className="namecart">
                  <div>
                    <h1 className="text-white mb-0">
                      Hi <b> {currentUser?.firstName || ''}!</b>
                    </h1>
                    <h4 className="text-white">
                      Welcome to Practitioner Dashboard
                    </h4>
                  </div>
                </div>

                <div className="serum-steve-order" style={{ background: "#B8D9D9" }} >
                  <h1 style={{ color: "var(--Slate)" }} className="text-capitalize semibold mt-2 mb-1 ">Send Test</h1>
                  <div className="pract-send-test">
                    <div className="productadminform  p-0" style={{ background: "none" }}>
                      <h1 style={{ color: "var(--Slate)" }} className="text-capitalize  semibold mt-2 mb-1 ">Client</h1>

                      <div className="form-group">
                        <div className="d-flex align-items-center gap-2 send-test-cust-search">
                          <label>Name</label>
                        </div>
                        <Select
                          value={searchClient}
                          onChange={handleChangeSearchClient}
                          options={allConnectedCustomers && allConnectedCustomers.map(v => ({ label: `${v?.Customer?.firstName} ${v?.Customer?.lastName}`, value: v?.Customer?.id, dob: v?.Customer?.dob, email: v?.Customer?.email }))}
                          isClearable
                          // menuPosition="fixed"
                          menuPlacement="bottom"
                          styles={customStyles}
                        />
                      </div>
                      {custLoader ? <div className="text-center"><CircularProgress style={{ color: '#4f6367' }} /></div> : null}
                      <div className="form-group">
                        <div className="d-flex align-items-center gap-2">
                          <label>Date of Birth</label>

                        </div>
                        <input
                          type="text"
                          className="form-control mob-search-pracClient"
                          value={searchClient?.dob ? formatDate(searchClient?.dob) : ''}
                          disabled
                        />
                      </div>
                      <div className="form-group">
                        <div className="d-flex align-items-center gap-2">
                          <label>Email</label>

                        </div>
                        <input
                          type="Email"
                          className="form-control"
                          value={searchClient?.email || ''}
                          disabled
                        />
                      </div>

                      <div className="form-group">
                        <div className="d-flex align-items-center gap-2">
                          <label>Test</label>

                        </div>
                        <div className="test-box-include">
                          <div className="ordertablebody3 ">
                            {refferedProduct.length > 0
                              ?
                              refferedProduct.map((item, index) => (
                                <ul key={index} style={{ backgroundColor: "#E9F6FF" }}>
                                  <i onClick={() => handleRemoveItem(item?.id)} className="fa-solid fa-xmark close-test-btn cursor-pointer"></i>
                                  <li>{item?.name}</li>
                                  <li>{item?.testPanels ? countBiomarkers(item?.testPanels) : item?.biomarkers.length}</li>
                                  <li style={{ wordWrap: 'break-word' }} className="ordertablebody2LiSed">{item.shortDescription ? descriptionTrim(item.shortDescription) : 'No Description'}</li>
                                  <li>{item?.testType?.testType || 'No Test Type'}</li>
                                  <li>{`$${item?.salePrice ? item?.salePrice : item?.regularPrice}`}</li>
                                </ul>
                              ))
                              :
                              <ul className="d-block" style={{ backgroundColor: "#E9F6FF" }}>
                                <li>No Selected Test</li>
                              </ul>
                            }
                          </div>


                        </div>
                      </div>
                      <div className="d-flex flex-column gap-4 justify-content-end mb-2">
                        <button disabled={isLoader} onClick={handleSubmit} class="biomarkeraddbtn blue text-white" style={{ marginInlineStart: "auto" }}>Send {isLoader ? <CircularProgress style={loaderStyle} /> : null}</button>

                      </div>
                      <div className="d-flex flex-column gap-4 justify-content-end">

                        <button onClick={() => setAllTestDisplay(true)} class="biomarkeraddbtn blue text-white" style={{ marginInlineStart: "auto" }}>All Test</button>
                      </div>

                      <h1 style={{ color: "var(--Slate)" }} className="text-capitalize semibold mt-2 mb-2 ">Find Tests</h1>
                      {loader ? <div className="text-center"><CircularProgress style={{ color: '#4f6367' }} /></div> : null}
                      <Select
                        className="custom-select-scroll"
                        // menuPosition="fixed"
                        menuPlacement="bottom"
                        placeholder="Search"
                        value={searchProduct}
                        onChange={handleChangeSearchProduct}
                        isMulti
                        options={products
                          .filter(product => !refferedProduct.some(refProduct => refProduct.id === product.id))
                          .map(v => ({ ...v, label: v.name, value: v.id }))
                        }
                        isClearable
                        styles={customStyles}
                      // menuIsOpen={true}
                      />

                    </div>


                  </div>

                  {searchProduct.length > 0 ?
                    <>
                      <div className="ordertable mob-ordertablebody3">
                        <div className="ordertablerow3 fiveColumn">
                          <ul>
                            <li>Test Name</li>
                            <li>Test Included</li>
                            <li className="ordertablebody3LiSed">Description </li>
                            <li>Test Type</li>
                            <li>Price</li>
                          </ul>
                        </div>
                        {searchProduct.map((item, index) => (
                          <div key={index} className="ordertablebody3 fiveColumn">
                            <ul style={{ backgroundColor: "white" }}>
                              <li>{item?.name}</li>
                              <li>{item?.testPanels ? countBiomarkers(item?.testPanels) : item?.biomarkers.length}</li>
                              <li style={{ wordWrap: 'break-word' }} className="ordertablebody2LiSed">{item?.shortDescription || 'No Description'}</li>
                              <li>{item?.testType?.testType || 'No Test Type'}</li>
                              <li>
                                {`$${item?.salePrice ? item?.salePrice : item?.regularPrice}`}
                              </li>
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="d-flex flex-column gap-4 justify-content-end">
                        <Link onClick={handleAddProduct} class="biomarkeraddbtn blue text-white" href="" style={{ marginInlineStart: "auto" }}>Add Test</Link>
                      </div>
                    </>
                    :
                    []
                  }
                </div>
              </section>
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default SendTest;
