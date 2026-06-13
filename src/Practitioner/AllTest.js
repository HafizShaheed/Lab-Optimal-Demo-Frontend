import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useSelector, useDispatch } from "react-redux";
import { getCookie, countBiomarkers } from "../assets/helpers/Helpers";
import { getAllProducts } from "../assets/Store/reducers/AllProducts";
import { CircularProgress } from "@mui/material";
const AllTest = ({ refferedProduct, setRefferedProduct, setAllTestDisplay, handleRemoveItem }) => {
  console.log(refferedProduct)
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const token = getCookie();

  const { currentUser } = useSelector(store => store.currentUser);
  const { allProducts, loader, error } = useSelector(store => store.allProducts);

  const [filteredExist, setFilteredExist] = useState(false);
  const [displayAllTest, setDisplayAllTest] = useState([]);

  const [searchText, setSearchText] = useState('');

  let perPage = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const descriptionTrim = text => {
    if (text.length > 50) {
      return text.slice(0, 50) + '...'
    }
    else {
      return text;
    }
  };

  const onChangeFilter = text => {
    setSearchText(text);
    setCurrentPage(1);
    if (text && text.length > 0) {
      const debounceTimer = setTimeout(() => {
        const filteredProducts = allProducts.filter(item => (
          item.name.toLowerCase().includes(text.toLowerCase())
        ));
        setFilteredExist(filteredProducts);
        setTotalPages(Math.ceil(filteredProducts.length / perPage));
      }, 1500);
      return () => clearTimeout(debounceTimer);
    }
    else {
      setFilteredExist(false);
      setDisplayAllTest(allProducts);
    }
  };

  const handleAdd = obj => {
    setRefferedProduct([...refferedProduct, obj]);
  }

  useEffect(() => {
    if (filteredExist) {
      const startIndex = (currentPage - 1) * perPage;
      const endIndex = startIndex + perPage;
      setDisplayAllTest(filteredExist.slice(startIndex, endIndex));
      setTotalPages(Math.ceil(filteredExist.length / perPage));
    }
    else {
      const startIndex = (currentPage - 1) * perPage;
      const endIndex = startIndex + perPage;
      setDisplayAllTest(allProducts.slice(startIndex, endIndex));
      setTotalPages(Math.ceil(allProducts.length / perPage));
    }
  }, [allProducts, currentPage, filteredExist]);

  useEffect(() => {
    if (token) {
      dispatch(getAllProducts(token));
    }
    else {
      navigate("/login");
    }
  }, []);
  return (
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
        <div className="practitioner-dash-top-search-parent position-relative">
          <span className="position-absolute">
            <i className="fa-solid fa-magnifying-glass"></i>
          </span>
          <input
            className="ps-5 w-75 py-3 pe-3 mob-search-pracClient"
            type="search"
            placeholder="Test Name"
            value={searchText}
            onChange={(e) => onChangeFilter(e.target.value)}
          />
        </div>
      </div>

      <div className="serum-steve-order">
        <h1 style={{ color: "var(--Slate)" }} className="text-uppercase semibold mt-2 mb-4 ">ALL TEST</h1>
        <div>
          <div className="ordertable mob-ordertable">
            <div className="ordertablerow3">
              <ul>
                <li>Test Name</li>
                <li>Test Included</li>
                <li>Test Type</li>
                <li className="ordertablebody3LiSed">Description </li>
                <li>Price</li>
                <li>Action</li>
              </ul>
            </div>
            {loader ?
              <div className="text-center">
                <CircularProgress style={{ color: '#4f6367' }} />
              </div>
              : null}
            <div className="ordertablebody3 ordertablebody3-mob">
              {displayAllTest && displayAllTest.length > 0
                ?
                displayAllTest.map((item, index) => (
                  <ul key={index} style={{ backgroundColor: "white" }}>
                    <li>{item?.name}</li>
                    <li>{item?.testPanels ? countBiomarkers(item?.testPanels) : item?.biomarkers.length}</li>
                    <li>{item?.testType?.testType || 'No Test Type'}</li>
                    <li className="ordertablebody2LiSed" style={{ wordWrap: 'break-word' }}>{item.shortDescription ? descriptionTrim(item.shortDescription) : 'No Description'}</li>
                    <li>{`$${item?.salePrice ? item?.salePrice : item?.regularPrice}`}</li>
                    <li>
                      <button className="plus-test-icon">
                        {refferedProduct.some(refProduct => refProduct.id === item.id)
                          ?
                          <i onClick={() => handleRemoveItem(item.id)} className="fa-solid fa-minus"></i>
                          :
                          <i onClick={() => handleAdd(item)} className="fa-solid fa-plus"></i>
                        }
                      </button>
                    </li>
                  </ul>
                ))
                :
                <p>No Products</p>
              }
            </div>

          </div>
          {/* Pagination start */}
          <div className="d-flex justify-content-between align-items-end">
            <div className="Pagination mt-4 ">
              <div className="nmbering d-flex gap-3">
                {Array.from({
                  length: totalPages,
                }).map((_, index) => (
                  <span
                    key={index}
                    className={
                      currentPage === index + 1
                        ? "active-pagination"
                        : "pginte-curser"
                    }
                    onClick={() => setCurrentPage(index + 1)}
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
                onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
              >
                <i
                  className="fa-solid fa-angle-left"
                  style={{ cursor: "pointer" }}
                ></i>
              </span>
              <span
                onClick={() =>
                  currentPage <
                  totalPages &&
                  setCurrentPage(currentPage + 1)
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
          <div class="biomarkerbtn my-3"><button onClick={() => setAllTestDisplay(false)} type="submit">Add Test</button></div>
        </div>
      </div>
    </section>
  );
};

export default AllTest;
