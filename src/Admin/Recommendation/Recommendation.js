import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../../Components/Sidebar";
import Modal from "react-bootstrap/Modal";
import { CircularProgress } from "@mui/material";
import Select from 'react-select';
import formatDate, { getCookie } from "../../assets/helpers/Helpers";
import axios from "axios";
import Pagination from "../../Components/Pagination";
import Deletepopup from "../../Components/Popups/Deletepopup";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import adminproductimg from "../../assets/images/adminproductimg.png";

function Recommendation() {
  const customStyles = {
    control: (styles) => ({
      ...styles,
      backgroundColor: 'white',
       // Change background color of control
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected ? '#4f6367' : 'white', // Change background color of selected option
    }),
  };

  const navigate = useNavigate();
  let token = getCookie();

  const [show, setShow] = useState(false);

  const handleClose = () => {
    setShow(false);
    initialState();
    setRatings1([]);
    setRatings2([]);
    setRatings3([]);
    setImageUrl(dummyImg);
    setIsUpdate(false);
  }
  const handleShow = () => setShow(true);

  let dummyImg = 'https://solidificatiosolution.s3.ap-southeast-2.amazonaws.com/imgs/uploadim.png';
  const [imageURL, setImageUrl] = useState(dummyImg);

  const handleImageChange = async (e) => {
    e.preventDefault();
    const file = e.target.files[0];

    if (!file) {
      return;
    } else if (
      file?.type !== "image/jpeg" &&
      file?.type !== "image/jpg" &&
      file?.type !== "image/png"
    ) {
      setIsModalShow(true);
      setModalText(
        "Please submit profile picture in JPEG, JPG or PNG format"
      );
      return;
    }

    if (file) {
      const reader = new FileReader();

      reader.onloadend = (e) => {
        setAddRecomm({ ...addRecomm, display_picture: file });
        setImageUrl(e.target.result);
      };

      reader.readAsDataURL(file);
    }
  };

  // integration
  let config = {
    headers: {
      Authorization: `${token}`,
    },
  };

  const [isUpdated, setIsUpdate] = useState(false);
  const [boool, setIsBoool] = useState(false);
  const [isLoader, setIsLoader] = useState(false); // for loader
  const [searchVal, setSearchVal] = useState(''); // for filter
  const [allBioMarkers, setAllBioMarkers] = useState([]);
  const [filteredExist, setFilteredExist] = useState(false); // check filter exist or not
  const [addRecomm, setAddRecomm] = useState({
    display_picture: '',
    title: '',
    description: '',
    implementation: '',
    links: [
      { title: '', link: '' },
      { title: '', link: '' },
      { title: '', link: '' },
      { title: '', link: '' },
      { title: '', link: '' },
    ],
    tags: [],
  }); // for add recommendation
  const [currentPage, setCurrentPage] = useState(1); // for current page




// items per page depends on windows height ***********************************
useEffect(() => {
  const handleResize = () => {
    const windowWidth = window.innerWidth;
    if (windowWidth < 1400) {
      setPerPage(6);
    } else if (windowWidth < 1600) {
      setPerPage(8);
    } else {
      setPerPage(12);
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



  const [perPage, setPerPage] = useState(12); // for per page show
  const [pageCount, setPageCount] = useState(1); // for total page count
  const [allRecom, setAllRecom] = useState([]); // set all recommendation
  const [displayRecom, setDisplayRecom] = useState([]); // display recommendation depends on filter or pagination
  const [ratings1, setRatings1] = useState([]);
  const [ratings2, setRatings2] = useState([]);
  const [ratings3, setRatings3] = useState([]);

  // delete popup states
  const [isDeleteModalShow, setIsDeleteModalShow] = useState(false);
  const [deleteId, setDeleteId] = useState(false);
  // delete popup states

  // message popup states
  const [isModalShow, setIsModalShow] = useState(false);
  const [modalText, setModalText] = useState('');
  // message popup states

  // Filter options function
  const filterOptions = (selectedOption1, selectedOption2, allOptions) => {
    return allOptions.filter(option =>
      (!selectedOption1 || !selectedOption1.some(item => item.value === option.value)) &&
      (!selectedOption2 || !selectedOption2.some(item => item.value === option.value))
    );
  };

  const modifiedOptions = allBioMarkers.map(v => ({ label: v?.name, value: v?.id }));

  // search or filter
  const handleChangeSearch = text => {
    setSearchVal(text);
    setCurrentPage(1);
    if (text && text.length > 0) {
      const debounceTimer = setTimeout(() => {
        const filterRecom = allRecom.filter(item => (
          item.title.toLowerCase().includes(text.toLowerCase())
        ));
        setFilteredExist(filterRecom);
      }, 500);
      return () => clearTimeout(debounceTimer);
    }
    else {
      setFilteredExist(false);
      setDisplayRecom(allRecom);
    }
  };

  const handlePaginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handlePerPage = (e) => {
    setPerPage(e.target.value);
    setCurrentPage(1);
  };

  const handleDelete = (id) => { // confirm modal open and delete state update
    setIsDeleteModalShow(true);
    setDeleteId(id);
  }

  const handleDeleteById = async () => { // after confirm delete function
    if (deleteId) {
      try {
        const res = await axios.delete(`${process.env.REACT_APP_BASE_URL}/recommendation/delete/${deleteId}`, config);
        if (res.status) {
          let data = allRecom.filter(v => v.id !== deleteId);
          setAllRecom(data);
          setIsDeleteModalShow(false);
          setDeleteId(false);
          setIsModalShow(true);
          setModalText('Recommendation Deleted Successfully');
        }
      }
      catch (err) {
        setIsModalShow(true);
        setModalText(`ERROR ${err?.response?.data?.error}`);
      }
    }
  };

  const hadnleAddChange = (key, value) => {
    if (key === 'title' && value.length > 450) {
      return;
    }
    setAddRecomm({
      ...addRecomm,
      [key]: value,
    })
  };

  const initialState = () => {
    setAddRecomm({
      display_picture: '',
      title: '',
      description: '',
      implementation: '',
      links: [
        { title: '', link: '' },
        { title: '', link: '' },
        { title: '', link: '' },
        { title: '', link: '' },
        { title: '', link: '' },
      ],
      tags: [],
    })
  };

  const relatedArticles = item => {
    let { title1, title2, title3, title4, title5, link1, link2, link3, link4, link5 } = item;
    if (title1 !== '' && link1 !== '') {
      return <Link target="_blank" to={link1}>{title1}</Link>;
    } else if (title2 !== '' && link2 !== '') {
      return <Link target="_blank" to={link2}>{title2}</Link>;
    } else if (title3 !== '' && link3 !== '') {
      return <Link target="_blank" to={link3}>{title3}</Link>;
    } else if (title4 !== '' && link4 !== '') {
      return <Link target="_blank" to={link4}>{title4}</Link>;
    } else if (title5 !== '' && link5 !== '') {
      return <Link target="_blank" to={link5}>{title5}</Link>;
    } else {
      return '-';
    }
  };

  const handleUpdate = (item) => {
    setIsUpdate(item?.id);
    let { imgPath, title, description, implementation, title1, title2, title3, title4, title5, link1, link2, link3, link4, link5, recommendationBiomarkers } = item;
    setImageUrl(`${process.env.REACT_APP_BASE_URL}/recommendation-images/${imgPath}`);
    setAddRecomm({
      display_picture: imgPath,
      title: title,
      description: description,
      implementation: implementation,
      links: [
        { title: title1, link: link1 },
        { title: title2, link: link2 },
        { title: title3, link: link3 },
        { title: title4, link: link4 },
        { title: title5, link: link5 },
      ],
      tags: [],
    })
    let rat1 = recommendationBiomarkers
      .filter(v => v.status === "red")
      .map(v => ({ label: v?.biomarker?.name, value: v?.biomarkerId }));
    let rat2 = recommendationBiomarkers
      .filter(v => v.status === "yellow")
      .map(v => ({ label: v?.biomarker?.name, value: v?.biomarkerId }));
    let rat3 = recommendationBiomarkers
      .filter(v => v.status === "green")
      .map(v => ({ label: v?.biomarker?.name, value: v?.biomarkerId }));
    setRatings1(rat1);
    setRatings2(rat2);
    setRatings3(rat3);
    setShow(true);
  }

  const handleSubmit = async event => {
    event.preventDefault();
    console.log('addRecomm', addRecomm)
    const isAnyTitleOrLinkFilled = addRecomm.links.some(item => item.title.trim() !== '' && item.link.trim() !== '');
    if (!addRecomm.display_picture) {
      setIsModalShow(true);
      setModalText('Kindly select the image');
    }
    else if (!addRecomm.title) {
      setIsModalShow(true);
      setModalText('Kindly fill the title');
    }
    else if (!addRecomm.description) {
      setIsModalShow(true);
      setModalText('Kindly fill the description');
    }
    else if (!addRecomm.implementation) {
      setIsModalShow(true);
      setModalText('Kindly fill the implementation');
    }
    else if (!isAnyTitleOrLinkFilled) {
      setIsModalShow(true);
      setModalText('Kindly fill at least one title and its corresponding link');
    }
    else if (!addRecomm.tags || addRecomm.tags.length < 1) {
      setIsModalShow(true);
      setModalText('Kindly select atleast one biomarker');
    }
    else {
      setIsLoader(true);
      try {
        const formData = new FormData();
        formData.append('display_picture', addRecomm.display_picture);
        formData.append('title', addRecomm.title);
        formData.append('description', addRecomm.description);
        formData.append('implementation', addRecomm.implementation);
        addRecomm.links.forEach((v, i) => {
          formData.append(`links[${i}][title]`, v.title);
          formData.append(`links[${i}][link]`, v.link);
        });
        addRecomm.tags.forEach((v, i) => {
          formData.append(`tags[${i}][biomarkerId]`, v.biomarkerId);
          formData.append(`tags[${i}][status]`, v.status);
        });
        let response = await axios.post(`${process.env.REACT_APP_BASE_URL}/recommendation/${isUpdated ? `edit/${isUpdated}` : 'add'}`, formData, config);
        if (response?.status) {
          setIsBoool(!boool);
          initialState();
          setRatings1([]);
          setRatings2([]);
          setRatings3([]);
          handleClose();
          setImageUrl(dummyImg);
          setIsModalShow(true);
          setModalText(response?.data?.message);
        }
      }
      catch (err) {
        setIsModalShow(true);
        setModalText(`${err?.response?.data?.message}`);
      }
      setIsLoader(false);
    }
  };

  useEffect(() => {
    let data1 = ratings1.map(item => { return { biomarkerId: item?.value, status: "red" } });
    let data2 = ratings2.map(item => { return { biomarkerId: item?.value, status: "yellow" } });
    let data3 = ratings3.map(item => { return { biomarkerId: item?.value, status: "green" } });
    setAddRecomm({ ...addRecomm, tags: [...data1, ...data2, ...data3] })
  }, [ratings1, ratings2, ratings3]);

  useEffect(() => {
    let startIndex = (currentPage - 1) * perPage;
    let lastIndex = startIndex + perPage;
    if (filteredExist) {
      let data = filteredExist.slice(startIndex, lastIndex);
      setDisplayRecom(data);
      if (data.length === 0 && currentPage > 1) {
        setCurrentPage(prev => prev - 1);
      }
      setPageCount(Math.ceil(filteredExist.length / perPage));
    }
    else {
      let data = allRecom.slice(startIndex, lastIndex);
      setDisplayRecom(data);
      if (data.length === 0 && currentPage > 1) {
        setCurrentPage(prev => prev - 1);
      }
      setPageCount(Math.ceil(allRecom.length / perPage));
    }
  }, [filteredExist, allRecom, perPage, currentPage]);

  useEffect(() => {
    if (token) {
      (async () => {
        setCurrentPage(1);
        setIsLoader(true);
        try {
          const fetchBiomarkers = axios.get(`${process.env.REACT_APP_BASE_URL}/biomarker/get`, config);
          const fetchRecomm = axios.get(`${process.env.REACT_APP_BASE_URL}/recommendation/get`, config);
          const [biomarkerRes, recommRes] = await Promise.all([fetchBiomarkers, fetchRecomm]);
          setAllBioMarkers(biomarkerRes.data?.data);
          setAllRecom(recommRes.data?.recommendations);
        }
        catch (err) {
          setIsModalShow(true);
          setModalText(`ERROR ${err?.response?.data?.error}`);
        }
        setIsLoader(false);
      })();
    }
    else {
      navigate('/');
    }
  }, [boool]);

  return (
    <div className="dashboards product-admin recommendation-page">
      {isDeleteModalShow &&
        <Deletepopup handleShow={setIsDeleteModalShow} text="recommendation" id={deleteId} handleDelete={handleDeleteById} />
      }
      {isModalShow &&
        <ErrorPopup className="error-pop-recom" handleShow={setIsModalShow} text={modalText} setText={setModalText} status={false} />
      }
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side   equal-height
">
            <h1 className="mean-admin-title" style={{ fontWeight: "600" }}>
              Recommendation
            </h1>

       

            <div className="practionar-request ">
              <div className="showTable">
              <div className="categoriesFilter">
              <div className="search-product">
                <input
                  type="search"
                  placeholder="Search Recommendation"
                  value={searchVal}
                  onChange={(e) => handleChangeSearch(e.target.value)}
                />
                <i className="fa-solid fa-magnifying-glass"></i>
              </div>
            </div>
                <div className="pagin text-end  d-flex gap-3">
                  <Link className="login-btn" onClick={handleShow}>
                    Add
                  </Link>

                  {/* <select onChange={handlePerPage} aria-label="Default select example">
                    <option value={5} selected>5</option>
                    <option value={10}>10</option>
                    <option value={15}>15</option>
                    <option value={20}>20</option>
                  </select> */}
                </div>
              </div>

              <div className="mob-recommendation-scroll">
              <div className="latest-order-box-parent noscroll-mob">
                <div className="fi-order-box">
                  <ul className="order-list">
                    <li>
                      <Link to=""> Image</Link>
                    </li>
                    <li>
                      <Link to="">Recommendation  </Link>
                    </li>
                    <li>
                      <Link to="">How to apply the
                        recommendation</Link>
                    </li>
                    <li>
                      <Link to="">Related Article</Link>
                    </li>

                    <li>
                      <Link to="">Date Added</Link>
                    </li>
                    <li>
                      <Link to="">Action</Link>
                    </li>
                  </ul>
                </div>

                {isLoader ?
                  <div className="sec-order-box">
                    <div className="text-center">
                      <CircularProgress style={{ color: '#4f6367' }} />
                    </div>
                  </div> :
                  null}
              </div>
              {displayRecom && displayRecom.length > 0 ?
                displayRecom.map((item, index) => (
                  <div key={index} className="sec-order-box">
                    <ul className="sec-order-list">
                      <li className="underline">
                        <Link
                          to=""
                          style={{ textDecoration: "underline !important" }}
                        >
                          {item?.imgPath
                            ?
                            <img style={{ width: 40, height: 'auto' }} src={`${process.env.REACT_APP_BASE_URL}/recommendation-images/${item?.imgPath}`} />
                            :
                            <img style={{ width: 40, height: 'auto' }} src={adminproductimg} />
                          }
                        </Link>
                      </li>
                      <li>
                        <Link to="">{item?.title || '-'}</Link>
                      </li>
                      <li className="set-color-icn text-truncate">
                        <Link to="">{item?.implementation || '-'}</Link>
                      </li>
                      <li className="set-color-icn">
                        {relatedArticles(item)}
                      </li>

                      <li>
                        <Link to="">{item?.updatedAt ? formatDate(item?.updatedAt) : '-'}</Link>
                      </li>

                      <li className="set-color-icn">
                        <button onClick={() => handleUpdate(item)} style={{ marginRight: "10px", cursor: "pointer" }}>
                          <i className="fa-solid fa-pencil"></i>
                        </button>

                        <button onClick={() => handleDelete(item?.id)}>
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </li>
                    </ul>
                  </div>
                ))
                :
                <div className="sec-order-box">
                  <div className="text-center">No Recommendation</div>
                </div>
              }
</div>
            </div>
            <Pagination pageCount={pageCount} currentPage={currentPage} handlePageChange={handlePaginate} />
          </section>
        </div>
      </div>
      <Modal
        className="logoutmodal delet-modale recom-modal recom-modal-mob"
        show={show}
        onHide={handleClose}
      >
        <Modal.Body>
          <i className="fa-solid fa-xmark close-mod" onClick={handleClose}></i>

          <div className="">

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <div className="d-flex align-items-center gap-2">
                  <label>Upload Image</label>
                </div>
                <div className="avatar-upload">
                  <div className="avatar-edit">
                    <input
                      type="file"
                      id="imageUpload"
                      accept=".png, .jpg, .jpeg"
                      onChange={handleImageChange}
                    />
                    <label htmlFor="imageUpload"></label>
                  </div>
                  <div className="avatar-preview">
                    <div
                      id="imagePreview"
                      style={{ backgroundImage: `url(${imageURL})` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <div className="d-flex align-items-center gap-2">
                  <label>Title</label>
                </div>
                <input type="text" className="form-control" value={addRecomm.title} onChange={(e) => hadnleAddChange('title', e.target.value)} />
              </div>
              <div className="form-group">
                <div className="d-flex align-items-center gap-2">
                  <label>Descriptions:</label>
                </div>
                <input type="text" className="form-control" value={addRecomm.description} onChange={(e) => hadnleAddChange('description', e.target.value)} />
              </div>
              <div className="form-group">
                <div className="d-flex align-items-center gap-2">
                  <label>Implementation:</label>
                </div>
                <input type="text" className="form-control" value={addRecomm.implementation} onChange={(e) => hadnleAddChange('implementation', e.target.value)} />
              </div>
              <div className="history-form">
                <h4>Science</h4>
              </div>
              <div className="row">
                {addRecomm.links.map((item, index) => (
                  <>
                    <div key={index} className="col-lg-6">
                      <div className="form-group">
                        <div className="d-flex align-items-center gap-2">
                          <label>Title:</label>
                        </div>
                        <input type="text" className="form-control" value={item.title}
                          onChange={(e) => {
                            const updatedLinks = [...addRecomm.links];
                            updatedLinks[index].title = e.target.value;
                            setAddRecomm({ ...addRecomm, links: updatedLinks });
                          }}
                        />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="form-group">
                        <div className="d-flex align-items-center gap-2">
                          <label>Links:</label>
                        </div>
                        <input type="url" className="form-control" value={item.link}
                          onChange={(e) => {
                            const updatedLinks = [...addRecomm.links];
                            updatedLinks[index].link = e.target.value;
                            setAddRecomm({ ...addRecomm, links: updatedLinks });
                          }}
                        />
                      </div>
                    </div>
                  </>
                ))}
              </div>
              <div className="history-form">
                <h4>Markers Tag</h4>
              </div>
              <div className="form-group text-left">
                <div className="d-flex align-items-center gap-2">
                  <label> <span style={{ backgroundColor: "red" }}></span> Rating 01</label>
                </div>
                <Select
                  value={ratings1}
                  onChange={(e) => setRatings1(e)}
                  options={filterOptions(ratings2, ratings3, modifiedOptions)}
                  isClearable
                  isMulti
                  // menuPosition="fixed"
                  styles={customStyles}
                />
              </div>
              <div className="form-group text-left">
                <div className="d-flex align-items-center gap-2">
                  <label> <span style={{ backgroundColor: "#C9661A" }}></span> Rating 02</label>
                </div>
                <Select
                  value={ratings2}
                  onChange={(e) => setRatings2(e)}
                  options={filterOptions(ratings1, ratings3, modifiedOptions)}
                  isClearable
                  isMulti
                  // menuPosition="fixed"
                  styles={customStyles}
                />
              </div>
              <div className="form-group text-left">
                <div className="d-flex align-items-center gap-2">
                  <label> <span style={{ backgroundColor: "#75DB0A" }}></span> Rating 03</label>
                </div>
                <Select
                  value={ratings3}
                  onChange={(e) => setRatings3(e)}
                  options={filterOptions(ratings1, ratings2, modifiedOptions)}
                  isClearable
                  isMulti
                  // menuPosition="fixed"
                  styles={customStyles}
                />
              </div>
              <div className="test-btn">
                <button disabled={isLoader} className={isLoader ? 'cursor-not-allowed' : ''} type="submit">{isUpdated ? 'Update' : 'Save'}
                  {isLoader &&
                    <CircularProgress className="btn__loader" style={{ color: '#fff' }} />
                  }
                </button>
              </div>
            </form>

          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default Recommendation;
