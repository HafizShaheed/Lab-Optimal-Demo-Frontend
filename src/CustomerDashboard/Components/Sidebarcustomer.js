import React, { useState, useEffect, useRef } from "react";
import { FilePond, registerPlugin } from "react-filepond";

import "filepond/dist/filepond.min.css";
import FilePondPluginImageExifOrientation from "filepond-plugin-image-exif-orientation";
import FilePondPluginImagePreview from "filepond-plugin-image-preview";
import "filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css";
import FilePondPluginImageCrop from "filepond-plugin-image-crop";
import FilePondPluginImageResize from "filepond-plugin-image-resize";
import FilePondPluginImageEdit from "filepond-plugin-image-edit";
import "filepond-plugin-image-edit/dist/filepond-plugin-image-edit.css";
import FilePondPluginImageTransform from "filepond-plugin-image-transform";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import Modal from "react-bootstrap/Modal";
import customerdashboradicon from "../../assets/images/customerdashboradicon.png";
import helathicon from "../../assets/images/helathicon.png";
import adminicon3 from "../../assets/images/adminicon3.svg";
import recomiconcust from "../../assets/images/recomiconcust.png";
import adminicon5 from "../../assets/images/adminicon5.svg";
import adminicon6 from "../../assets/images/adminicon6.svg";
import tubeicon from "../../assets/images/tubeicon.png";
import overviewicon1 from "../../assets/images/overviewicon1.png";
import checkupicon from "../../assets/images/checkupicon.png";
import adminicon10 from "../../assets/images/adminicon10.svg";
import popuplogout from "../../assets/images/logout-popup-img.png";
import iconvicon from "../../assets/images/iconvicon.png";
import { useSelector, useDispatch } from "react-redux";
import { removeCookie, getCookie, getRole } from "../../assets/helpers/Helpers";
import axios from "axios";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import profileImage from "../../assets/images/profile.png";

import { customerProfileUpdated } from "../../assets/Store/reducers/CurrentUser";

function Sidebarcustomer() {
  const profileImage = "http://i.pravatar.cc/500?img=7";
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser } = useSelector((state) => state.currentUser);
  const [path, setPath] = useState("");
  const token = getCookie();
  const role = getRole();
  const location = useLocation();
  const [shows, setShows] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  useEffect(() => {
    setPath(location.pathname);
  }, [location]);

  // logout function
  const handleLogout = () => {
    removeCookie();
    navigate("/login");
  };

  const [imagePreviewUrl, setImagePreviewUrl] = useState("");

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
      setShows(true);
      setPopupMessage(
        "Please submit profile picture in JPEG, JPG or PNG format",
      );
      return;
    }

    if (file) {
      const reader = new FileReader();

      reader.onloadend = (e) => {
        setImagePreviewUrl(e.target.result);
      };

      reader.readAsDataURL(file);
    }

    try {
      const formData = new FormData();

      formData.append("display_picture", file);
      formData.append("email", role?.email);

      const res = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/customer/update-profile`,
        formData,
        {
          headers: {
            Authorization: token,
          },
        },
      );

      dispatch(customerProfileUpdated());
      console.log(res);
    } catch (err) {
      console.log(err);
      setShows(true);
      setPopupMessage("Unable to update the profile picture");
    }
  };
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  return (
    <>
          
      <nav className="nav-ham" role="navigation">

        <div className={`sidebaradmin Customersidebar ${isOpen ? 'open' : ''}`}>
        <div id="menuToggle" onClick={toggleMenu}>
            <input type="checkbox" checked={isOpen} readOnly />

            <span></span>
            <span></span>
            <span></span>
          </div>
          <div className="my-file-upload">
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
                  style={{
                    backgroundImage: currentUser?.imagePath
                      ? `url(${process.env.REACT_APP_BASE_URL}/user-images/${currentUser?.imagePath})`
                      : imagePreviewUrl === ""
                        ? `${profileImage}`
                        : `url("${imagePreviewUrl}")`,
                  }}
                  className="image-preview"
                ></div>
              </div>
            </div>

            <p className="mb-0">
              {currentUser?.firstName || currentUser?.lastName ? (
                <b>{`${currentUser?.firstName} ${currentUser?.lastName}`}</b>
              ) : (
                <b>User</b>
              )}
            </p>
            <p>
              <span className={path === "/CustomerSetting" ? "active" : " "}>
                <Link to="/CustomerSetting">
                  <i className="fa-solid fa-gear"></i> Settings
                </Link>
              </span>
            </p>
          </div>
          <div className="admin-menus">
            <ul>
              <li className={path === "/CustomerDashboard" ? "active" : " "}>
                <img src={customerdashboradicon} />{" "}
                <Link to="/CustomerDashboard"> Dashboard</Link>
              </li>

              <li className={path === "/HealthprofileCustomer" ? "active" : ""}>
                <img src={helathicon} />{" "}
                <Link to="/HealthprofileCustomer">Health Profile</Link>
              </li>
              <li className={path === "/CustomerOverview" ? "active" : ""}>
                <img src={overviewicon1} />{" "}
                <Link to="/CustomerOverview">Overview</Link>
              </li>

              <li className={path === "" ? "active" : ""}>
                <img src={checkupicon} /> <Link to="">Check Ups</Link>
              </li>

              <li className={path === "/CustomerRecommendation" ? "active" : ""}>
                <img src={recomiconcust} />{" "}
                <Link to="/CustomerRecommendation">Recommendation</Link>
              </li>

              <li className={path === "/CustomerAllTest" ? "active" : ""}>
                <img src={tubeicon} />{" "}
                <Link to="/CustomerAllTest">All Tests</Link>
              </li>
              <li className={path === "/CustomerSubscription" ? "active" : ""}>
                <img src={iconvicon} />{" "}
                <Link to="/CustomerSubscription">My Subscription</Link>
              </li>
            </ul>
          </div>

          <div className="admin-logout">
            <Link to="" onClick={handleShow}>
              Logout
            </Link>
          </div>
        </div>
      </nav>
      {shows && (
        <ErrorPopup
          text={popupMessage}
          setText={setPopupMessage}
          status={true}
          handleShow={setShows}
        />
      )}

      {/* logout modal */}
      <Modal className="logoutmodal" show={show} onHide={handleClose}>
        <Modal.Body>
          <div className="logoutimg">
            <img src={popuplogout} alt="" />
          </div>
          <h1 className="text-center py-3" style={{ color: "var(--Slate)" }}>
            Log out of your <span>account?</span>
          </h1>
        </Modal.Body>
        <Modal.Footer>
          <Link className="cancel-btn" to="" onClick={handleClose}>
            Cancel
          </Link>
          <button className="logut-modal-btn" onClick={handleLogout}>
            Log out
          </button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default Sidebarcustomer;
