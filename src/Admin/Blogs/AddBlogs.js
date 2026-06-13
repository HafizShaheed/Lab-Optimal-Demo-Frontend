import React, { useState, useEffect } from "react";
import Sidebar from "../../Components/Sidebar";
import Select from "react-select";

import { useNavigate, useLocation } from "react-router-dom";
import { getCookie } from "../../assets/helpers/Helpers";
import axios from "axios";
import { CircularProgress } from "@mui/material";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import uploadicon from "../../assets/images/upload-icon.svg";

import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
function AddBlogs() {
  const location = useLocation();
  let { isEdit } = location.state || { isEdit: false };

  // integration
  let dropdownStyle = {
    control: (provided, state) => ({
      ...provided,
      border: "1px solid #D2D2D2",
      background: "#E1E1E1",
      boxShadow: "none",
      minHeight: "35px",
      height: "35px",
      fontSize: "15px",
      fontFamily: "Poppins Regular",
      "&:hover": {
        borderColor: "none",
      },
    }),
    option: (provided, state) => ({
      ...provided,
      fontSize: "15px",
      fontFamily: "Poppins Regular",
    }),
    multiValue: (provided, state) => ({
      ...provided,
      backgroundColor: "#4F6367",
      color: "white",
    }),
    multiValueLabel: (provided, state) => ({
      ...provided,
      color: "white",
    }),
    multiValueRemove: (provided, state) => ({
      ...provided,
      color: "white",
    }),
  }

  const navigate = useNavigate();
  let token = getCookie();
  let config = {
    headers: {
      Authorization: `${token}`,
    },
  };

  // form state
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [categoryIds, setCategoryIds] = useState([]);
  const [authorName, setAuthorName] = useState('');
  const [biomarkerIds, setBiomarkerIds] = useState([]);
  const [authorDescription, setAuthorDescription] = useState('');
  const [featuredImagePath, setFeaturedImagePath] = useState('');
  const [authorImagePath, setAuthorImagePath] = useState('');
  // form state

  // extra states
  const [prevDummyImg, setPrevDummyImg] = useState('https://via.placeholder.com/300');
  const [authorePrev, setAuthorPrev] = useState('');
  const [isPreview, setIsPreview] = useState(false);
  const [isLoader, setIsLoader] = useState(false); // for loader
  const [isModalShow, setIsModalShow] = useState(false); // for modal show
  const [modalText, setModalText] = useState(''); // for modal text
  const [allBiomarkers, setAllBiomarker] = useState([]);
  const [allCateg, setAllCateg] = useState([]);
  const [isAdded, setIsAdded] = useState(false);
  // extra states

  const handleImageChange = async (key, e) => {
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
        if (key === 'feature') {
          setFeaturedImagePath(file);
          setPrevDummyImg(e.target.result);
        }
        else {
          setAuthorImagePath(file);
          setAuthorPrev(e.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCategoryToggle = categoryId => {
    if (categoryIds.includes(categoryId)) {
      setCategoryIds(prevIds => prevIds.filter(id => id !== categoryId));
    } else {
      setCategoryIds(prevIds => [...prevIds, categoryId]);
    }
  };



  if (isAdded && !isModalShow) {
    navigate('/AllBlogs');
  };

  const handleSubmit = async (e, stat) => {
    e.preventDefault();
    if (stat === 'publish' && !title) {
      setIsModalShow(true);
      setModalText('Kindly fill the title');
    }
    else if (stat === 'publish' && !content) {
      setIsModalShow(true);
      setModalText('Kindly fill the content');
    }
    else if (stat === 'publish' && biomarkerIds.length === 0) {
      setIsModalShow(true);
      setModalText('Kindly select atleast one biomarker');
    }
    else if (stat === 'publish' && !featuredImagePath) {
      setIsModalShow(true);
      setModalText('Kindly select featured image');
    }
    else if (stat === 'publish' && categoryIds.length === 0) {
      setIsModalShow(true);
      setModalText('Kindly select atleast one category');
    }
    else if (stat === 'publish' && !authorImagePath) {
      setIsModalShow(true);
      setModalText('Kindly select author image');
    }
    else if (stat === 'publish' && !authorName) {
      setIsModalShow(true);
      setModalText('Kindly fill author name');
    }
    else if (stat === 'publish' && !authorDescription) {
      setIsModalShow(true);
      setModalText('Kindly fill author description');
    }
    else if (stat === 'draft' && !title && !content && biomarkerIds.length === 0 && !featuredImagePath && categoryIds.length === 0 && !authorImagePath && !authorName && !authorDescription) {
      setIsModalShow(true);
      setModalText('Please kindly ensure that at least one field is filled before saving the document as a draft.');
    }
    else {
      setIsLoader(true);
      try {
        const formData = new FormData();
        formData.append('title', title);
        formData.append('content', content);
        formData.append('categoryIds', categoryIds.join(','));
        formData.append('authorName', authorName);
        formData.append('status', stat);
        formData.append('biomarkerIds', biomarkerIds.map(v => v.value).join(','));
        formData.append('authorDescription', authorDescription);
        formData.append('featuredImagePath', featuredImagePath);
        formData.append('authorImagePath', authorImagePath);
        let response = await axios.post(`${process.env.REACT_APP_BASE_URL}/blogs/${isEdit ? `update/${isEdit?.id}` : 'add'}`, formData, config);
        if (response.status) {
          setIsModalShow(true);
          setModalText(response.data.message);
          setIsAdded(true);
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
    if (isEdit) {
      setTitle(isEdit?.title);
      setContent(isEdit?.content);

      setCategoryIds(isEdit?.categories?.map(v => v.id));
      setAuthorName(isEdit?.authorName);
      setAuthorDescription(isEdit?.authorDescription);
      setBiomarkerIds(isEdit?.biomarkers?.map(v => ({ label: v?.name, value: v?.id })));
      setPrevDummyImg(`${process.env.REACT_APP_BASE_URL}/user-images/${isEdit?.featuredImagePath}`);
      setFeaturedImagePath(isEdit?.featuredImagePath);
      setAuthorPrev(`${process.env.REACT_APP_BASE_URL}/user-images/${isEdit?.authorImagePath}`);
      setAuthorImagePath(isEdit?.authorImagePath);
    }
  }, [isEdit]);

  useEffect(() => {
    if (token) {
      (async () => {
        setIsLoader(true);
        try {
          const fetchBio = axios.get(`${process.env.REACT_APP_BASE_URL}/biomarker/get`, config);
          const fetchCateg = axios.get(`${process.env.REACT_APP_BASE_URL}/blogs/get-categories`, config);

          const [bioRes, categRes] = await Promise.all([fetchBio, fetchCateg]);
          setAllBiomarker(bioRes.data?.data);
          setAllCateg(categRes.data?.data);
        }
        catch (err) {
          console.error('ERROR', err);
        }
        setIsLoader(false);
      })();
    }
    else {
      navigate('/');
    }
  }, []);

  return (
    <div className="dashboards product-admin">
      {isModalShow &&
        <ErrorPopup className="error-pop-recom" handleShow={setIsModalShow} text={modalText} setText={setModalText} status={false} />
      }
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side   equal-height
">
            <div className="row">
              <div className="col-lg-6">
                <h1 className="mean-admin-title" style={{ fontWeight: "600" }}>
                  {isEdit ? "Edit Blog" : "Add Blog"}
                </h1>
              </div>
            </div>

            <div className="row">
              <div className="col-lg-8">
                <div className="mt-4">
                  <div className="titleAddBlogs mb-3">
                    <h4>Title</h4>
                    <input type="text" className="AddBlogsinput" value={title} onChange={(e) => setTitle(e.target.value)} />
                  </div>
                  <div className="ContentAddBlog">
                    <h4>Content</h4>
                    <div>
                      <ReactQuill theme="snow" value={content} onChange={(data) => setContent(data)} />
                    </div>
                  </div>
                  <div className="select-add-blog-biomarker  mt-3">
                    <h4>Tag Biomarkers</h4>
                    <Select
                      isMulti
                      value={biomarkerIds}
                      onChange={(e) => setBiomarkerIds(e)}
                      options={allBiomarkers.map(v => ({ label: v?.name, value: v?.id }))}
                      placeholder={"Select Biomarkers"}
                      styles={dropdownStyle}
                    />
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="previewCheckBox ms-auto">
                  <input type="checkbox" id="preveiwCheck" onChange={() => setIsPreview(!isPreview)} />{" "}
                  <label htmlFor="preveiwCheck"> Preview</label>
                </div>
                {!isPreview
                  ?
                  <div className="blog-user-pics-detail">
                    <div className="visibility-opts mt-3">
                      <div className="">
                        <button className="m-0">Visibility</button>
                      </div>
                      <div className="">
                        <button className="m-0">Public</button>
                      </div>
                    </div>
                    <div className="featured-img mt-3 mb-2">
                      <h6>Featured Image</h6>
                    </div>
                    <div
                      className="feature-img-main-outer"
                      onClick={() => document.getElementById("fileInput1").click()}
                    >
                      <div className="feature-img-main">
                        <input
                          type="file"
                          id="fileInput1"
                          accept="image/*"
                          style={{ display: "none" }}
                          onChange={(e) => handleImageChange('feature', e)}
                        />
                        {featuredImagePath ? (
                          <img
                            src={prevDummyImg}
                            alt="Preview Image"
                            style={{ maxWidth: "280px", width: "100%" }}
                          />
                        ) :
                          <div className="img-icon-uploader">
                            <img src={uploadicon} />
                            <p>Set Featured Image</p>
                          </div>
                        }
                      </div>
                    </div>
                    <div className="featured-img mt-4 mb-2">
                      <h6>Categories</h6>
                    </div>
                    <div className="blog-categories mb-3">
                      <form className="form-blog flex-center">
                        {isLoader &&
                          <div className="text-center w-100 pt-2">
                            <CircularProgress style={{ color: '#4f6367' }} />
                          </div>
                        }
                        {allCateg && allCateg.length > 0
                          ?
                          allCateg.map((item, index) => (
                            <div key={index} className="form-row flex-center">
                              <input
                                type="checkbox"
                                name="category"
                                id={item?.name}
                                className="form-input"
                                onChange={() => handleCategoryToggle(item?.id)}
                                checked={categoryIds.includes(item?.id)}
                              />
                              <label for={item?.name} className="form-label">
                                {item?.name}
                              </label>
                            </div>
                          ))
                          :
                          <p>No category</p>
                        }
                      </form>
                    </div>
                    <div className="featured-img mt-4 mb-2">
                      <h6>Author</h6>
                    </div>
                    <div
                      className="feature-img-main-outer"
                      onClick={() => document.getElementById("fileInput2").click()}
                    >
                      <div className="feature-img-main">
                        <input
                          type="file"
                          id="fileInput2"
                          accept="image/*"
                          style={{ display: "none" }}
                          onChange={(e) => handleImageChange('author', e)}
                        />
                        {authorImagePath ? (
                          <img
                            src={authorePrev}
                            alt="Preview Image"
                            style={{ maxWidth: "280px", width: "100%" }}
                          />
                        ) :
                          <div className="img-icon-uploader">
                            <img src={uploadicon} />
                            <p>Set Author Image</p>
                          </div>
                        }
                      </div>
                    </div>
                    <div className="blogger-name mt-3  mb-3">
                      <input value={authorName} onChange={(e) => setAuthorName(e.target.value)} placeholder="Author Name" type="text" />
                    </div>
                    <div className="blogger-description mb-2">
                      <textarea value={authorDescription} onChange={(e) => setAuthorDescription(e.target.value)} placeholder="Description" type="text" />
                    </div>
                  </div>
                  :
                  <div style={{ marginTop: 12 }} className="blog-preview-detail-main">
                    <div className="blog-preview-detail-inner">
                      <img className="preview-img-author w-100" src={prevDummyImg} alt="Placeholder Image" />
                      <span className="preview-para pt-2 pb-2">{title}</span>
                      <p className="pewview-para-detail" dangerouslySetInnerHTML={{ __html: content }}></p>
                    </div>
                  </div>
                }
                <div className="edit-blog-btns mt-4 mb-4">
                  <button onClick={(e) => handleSubmit(e, 'draft')} className="save-draft-btn">Save Draft</button>
                  <button onClick={(e) => handleSubmit(e, 'publish')} className="publish-btn">Publish</button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default AddBlogs;
