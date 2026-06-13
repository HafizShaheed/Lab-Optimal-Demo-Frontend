import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // Import useLocation
import Sidebar from "../../Components/Sidebar";
import adminproductimg from "../../assets/images/adminproductimg.png";
import Deletepopup from "../../Components/Popups/Deletepopup";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import formatDate, { encryptId, getCookie, getRole } from "../../assets/helpers/Helpers";
import axios from "axios";
import { CircularProgress } from "@mui/material";
import Pagination from "../../Components/Pagination";
import ErrorPopup from "../../Components/Popups/ErrorPopup";

function AllBlogs() {
  const token = getCookie();
  const navigate = useNavigate();
  const getUsrRole = getRole() || [];
  console.log(getUsrRole?.role);
  const [show, setShow] = useState(false);

  const [defaultTab, setdefaultTab] = useState(0);

  const [isModalShow, setIsModalShow] = useState(false);
  const [modalText, setModalText] = useState(false);

  const [boool, setBool] = useState(false); // for after deleted successfully api data update

  // INTEGRATION STATE
  const [allBlogCount, setAllBlogCount] = useState({});
  const [isLoader, setIsLoader] = useState(false);
  const [pageCount, setPageCount] = useState(false);


// items per page depends on windows height ***********************************
useEffect(() => {
  const handleResize = () => {
    const windowWidth = window.innerWidth;
    if (windowWidth < 1400) {
      setPerPage(6);
    } else if (windowWidth < 1600) {
      setPerPage(7);
    } else {
      setPerPage(8);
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





  const [perPage, setPerPage] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);

  const [allBlogs, setAllBlogs] = useState([]); // for publish
  const [allBlogsDisplay, setAllBlogsDisplay] = useState([]); // for publish
  const [draftBlogs, setDraftBlogs] = useState([]); // for draft
  const [draftBlogsDisplay, setDraftBlogsDisplay] = useState([]); // for draft
  const [trashBlogs, setTrashBlogs] = useState([]); // for trash
  const [trashBlogsDisplay, setTrashBlogsDisplay] = useState([]); // for trash
  const [deleteId, setDeleteId] = useState(false);

  let config = {
    headers: {
      Authorization: `${token}`,
    },
  };

  const handleTabChange = key => {
    setdefaultTab(key);
    setCurrentPage(1);
  };

  const handleLimitChange = (event) => {
    setPerPage(event.target.value);
    setCurrentPage(1);
  };

  const handleShowDelete = (id) => { // for modal show
    setDeleteId(id);
    setShow(true);
  };

  const handleConfirmDelete = async (id) => { // after confirm delete
    setIsLoader(true);
    try {
      const response = await axios.delete(`${process.env.REACT_APP_BASE_URL}/blogs/${defaultTab == 0 || defaultTab == 1 ? 'delete' : 'permenant-delete'}/${deleteId}`, config);
      if (response.status) {
        setBool(!boool);
        setShow(false);
        setIsModalShow(true);
        setModalText(response?.data?.message);
      }
    }
    catch (err) {
      console.error("ERROR", err);
      setShow(false);
    }
    setIsLoader(false);
  };

  const handleRestore = async (id) => {
    try {
      const response = await axios.post(`${process.env.REACT_APP_BASE_URL}/blogs/change-status`,
        { id, status: 'draft' }
        , config);
      if (response.status) {
        setBool(!boool);
        setShow(false);
        setIsModalShow(true);
        setModalText(response?.data?.message);
      }
    }
    catch (err) {
      console.error("ERROR", err);
    }
  }

  const handlePaginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  useEffect(() => {
    if (token) {
      (async () => {
        setIsLoader(true);
        try {
          if (defaultTab == 0) {
            const getAll = await axios.get(`${process.env.REACT_APP_BASE_URL}/blogs/get-all`, config);
            setAllBlogs(getAll.data?.data);
          }
          else if (defaultTab == 1) {
            const getDraft = await axios.get(`${process.env.REACT_APP_BASE_URL}/blogs/get-drafts`, config);
            setDraftBlogs(getDraft.data?.data);
          }
          else if (defaultTab == 2) {
            const getTrash = await axios.get(`${process.env.REACT_APP_BASE_URL}/blogs/get-trash`, config);
            setTrashBlogs(getTrash.data?.data);
          }
          else { }
        }
        catch (err) {
          console.error("ERROR", err);
        }
        setIsLoader(false);
      })();
    }
    else {
      navigate('/login');
    }
  }, [boool, defaultTab]);

  useEffect(() => {
    let startIndex = (currentPage - 1) * perPage;
    let lastIndex = startIndex + perPage;
    if (defaultTab == 0) {
      setAllBlogsDisplay(allBlogs.slice(startIndex, lastIndex));
      setPageCount(Math.ceil(allBlogs.length / perPage));
    }
    else if (defaultTab == 1) {
      setDraftBlogsDisplay(draftBlogs.slice(startIndex, lastIndex));
      setPageCount(Math.ceil(draftBlogs.length / perPage));
    }
    else if (defaultTab == 2) {
      setTrashBlogsDisplay(trashBlogs.slice(startIndex, lastIndex));
      setPageCount(Math.ceil(trashBlogs.length / perPage));
    }
  }, [allBlogs, draftBlogs, trashBlogs, currentPage, perPage]);

  useEffect(() => {
    if (token) {
      (async () => {
        setIsLoader(true);
        try {
          const response = await axios.get(`${process.env.REACT_APP_BASE_URL}/blogs/get-blogs-count`, config);
          setAllBlogCount(response.data);
        }
        catch (err) {
          console.error("ERROR", err);
        }
        setIsLoader(false);
      })();
    }
    else {
      navigate('/login');
    }
  }, [boool]);

  return (
    <div className="dashboards product-admin">
      {/* <Header /> */}
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side equal-height
">
            <div className="d-flex justify-content-between align-items-center">
              <h1 className="mean-admin-title" style={{ fontWeight: "600" }}>
                All Blogs
              </h1>
              {/* <select aria-label="Default select example" onChange={handleLimitChange}>
                <option value={5} selected>
                  5
                </option>
                <option value={10}>10</option>
                <option value={15}>15</option>
                <option value={20}>20</option>
              </select> */}
            </div>

            <div className="blogs-tab-specific mt-4">
              <Tabs defaultActiveKey={defaultTab} id="uncontrolled-tab-example" onSelect={handleTabChange}>
                <Tab eventKey={0} title={<span>Published ({allBlogCount?.publishedBlogPostCount || 0})</span>}>
                  <div className="practionar-request Blogstable">
                    <div className="latest-order-box-parent">
                      <div className="fi-order-box blog-order-box">
                        <ul className="order-list ">
                          <li style={{ opacity: "0" }}>
                            <a href="#"> </a>
                          </li>
                          <li style={{ textAlign: "left" }}>
                            <a href="#">Title </a>
                          </li>
                          <li>
                            <a href="#">Date Modified</a>
                          </li>
                          <li>
                            <a href="#">Action</a>
                          </li>
                        </ul>
                      </div>
                      {allBlogsDisplay && allBlogsDisplay.length > 0
                        ?
                        allBlogsDisplay.map((item, index) => (
                          <div key={index} className="sec-order-box blog-second-order-box">
                            <ul className="sec-order-list">
                              <li className="underline">

                                <Link
                                  to=''
                                  style={{ textDecoration: "underline !important" }}
                                >
                                  <img className="blogs-overview-img" src={`${process.env.REACT_APP_BASE_URL}/user-images/${item?.featuredImagePath}`} alt="" />
                                </Link>
                              </li>

                              <li style={{ textAlign: "left" }}>
                                <Link to=''>{item?.title || ''}</Link>
                              </li>
                              <li className="set-color-icn">
                                <Link to=''>{item?.updatedAt ? formatDate(item?.updatedAt) : ''}</Link>
                              </li>
                              <li className="set-color-icn">
                                <Link to={`/blog-details/${encryptId(item?.id)}`} style={{ marginRight: "10px" }}>
                                  <i className="fa-solid fa-eye"></i>{" "}
                                </Link>

                                <Link to="/AddBlogs" state={{ isEdit: item }} style={{ marginRight: "10px" }}>
                                  <i className="fa-solid fa-pencil"></i>{" "}
                                </Link>
                                 
                                    
                                   <button onClick={() => handleShowDelete(item?.id)}>
                                   {" "}
                                   <i className="fa-solid fa-trash"></i>{" "}
                                 </button> 
                                
                             
                              </li>
                            </ul>
                          </div>
                        ))
                        :
                        <div className="sec-order-box blog-second-order-box text-center">
                          No Blogs
                        </div>
                      }
                    </div>
                  </div>
                </Tab>
                <Tab eventKey={1} title={<span>Draft ({allBlogCount?.draftBlogPostCount || 0})</span>}>
                  <div className="practionar-request Blogstable">
                    <div className="latest-order-box-parent">
                      <div className="fi-order-box blog-order-box">
                        <ul className="order-list">
                          <li style={{ opacity: "0" }}>
                            <a href="#"> </a>
                          </li>
                          <li style={{ textAlign: "left" }}>
                            <a href="#">Title </a>
                          </li>
                          <li>
                            <a href="#">Date Modified</a>
                          </li>
                          <li>
                            <a href="#">Action</a>
                          </li>
                        </ul>
                      </div>
                      {draftBlogsDisplay && draftBlogsDisplay.length > 0
                        ?
                        draftBlogsDisplay.map((item, index) => (
                          <div key={index} className="sec-order-box blog-second-order-box">
                            <ul className="sec-order-list">
                              <li className="underline">

                                <Link
                                  to=""
                                  style={{ textDecoration: "underline !important" }}
                                >
                                  {item?.featuredImagePath ?
                                    <img  className="blogs-overview-img" src={`${process.env.REACT_APP_BASE_URL}/user-images/${item?.featuredImagePath}`} alt="" />
                                    :
                                    <img src={adminproductimg} alt="" />
                                  }
                                </Link>
                              </li>

                              <li style={{ textAlign: "left" }}>
                                <Link to="">{item?.title || ''}</Link>
                              </li>
                              <li className="set-color-icn">
                                <Link to="">{item?.updatedAt ? formatDate(item?.updatedAt) : ''}</Link>
                              </li>
                              <li className="set-color-icn">
                                <Link to={`/blog-details/${encryptId(item?.id)}`} style={{ marginRight: "10px" }}>
                                  <i className="fa-solid fa-eye"></i>{" "}
                                </Link>

                                <Link to="/AddBlogs" state={{ isEdit: item }} style={{ marginRight: "10px" }}>
                                  <i className="fa-solid fa-pencil"></i>{" "}
                                </Link>

                                <button onClick={() => handleShowDelete(item?.id)}>
                                  {" "}
                                  <i className="fa-solid fa-trash"></i>{" "}
                                </button>
                              </li>
                            </ul>
                          </div>
                        ))
                        :
                        <div className="sec-order-box blog-second-order-box text-center">
                          No Blogs
                        </div>
                      }
                    </div>
                  </div>
                </Tab>
                <Tab eventKey={2} title={<span>Trash ({allBlogCount?.deletedBlogPostCount || 0})</span>}>
                  <div className="practionar-request Blogstable">
                    <div className="latest-order-box-parent">
                      <div className="fi-order-box blog-order-box">
                        <ul className="order-list order-list-2">
                          <li style={{ opacity: "0" }}>
                            <a href="#"> </a>
                          </li>
                          <li style={{ textAlign: "left" }}>
                            <a href="#">Title </a>
                          </li>
                          <li>
                            <a href="#">Date Modified</a>
                          </li>
                          <li>
                            <a href="#">Action</a>
                          </li>
                          <li>
                            <a href="#">Restore</a>
                          </li>
                        </ul>
                      </div>
                      {trashBlogsDisplay && trashBlogsDisplay.length > 0
                        ?
                        trashBlogsDisplay.map((item, index) => (
                          <div key={index} className="sec-order-box blog-second-order-box">
                            <ul className="sec-order-list order-list-2">
                              <li className="underline">

                                <Link
                                  to=''
                                  style={{ textDecoration: "underline !important" }}
                                >
                                  <img  className="blogs-overview-img" src={`${process.env.REACT_APP_BASE_URL}/user-images/${item?.featuredImagePath}`} alt="" />
                                </Link>
                              </li>

                              <li style={{ textAlign: "left" }}>
                                <Link to=''>{item?.title || ''}</Link>
                              </li>
                              <li className="set-color-icn">
                                <Link to=''>{item?.updatedAt ? formatDate(item?.updatedAt) : ''}</Link>
                              </li>
                              <li className="set-color-icn-bt">
                                <Link to={`/blog-details/${encryptId(item?.id)}`} style={{ marginRight: "10px" }}>
                                  <i className="fa-solid fa-eye"></i>{" "}
                                </Link>
                                {getUsrRole?.role == 5 ? <> </> :
                                <button onClick={() => handleShowDelete(item?.id)}>
                                  {" "}
                                  <i className="fa-solid fa-trash"></i>{" "}
                                </button> }
                              </li>
                              <li className="set-color-icn-bt">
                              <button onClick={() => handleRestore(item?.id)} className="restore-btn-cust">Restore</button>

                              </li>
                            </ul>
                          </div>
                        ))
                        :
                        <div className="sec-order-box blog-second-order-box text-center">
                          No Blogs
                        </div>
                      }
                    </div>
                  </div>
                </Tab>
              </Tabs>
              {isLoader &&
                <div className="text-center">
                  <CircularProgress />
                </div>
              }

              <Pagination pageCount={pageCount} currentPage={currentPage} handlePageChange={handlePaginate} />
            </div>

          </section>
        </div>
      </div>
      {isModalShow &&
        <ErrorPopup className="error-pop-recom" handleShow={setIsModalShow} text={modalText} setText={setModalText} status={false} />
      }
      {show && <Deletepopup handleShow={setShow} text='blog' id={deleteId} handleDelete={handleConfirmDelete} />}
    </div>
  );
}

export default AllBlogs;
