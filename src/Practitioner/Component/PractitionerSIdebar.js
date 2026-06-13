import React, { useState, useEffect } from "react";
import { FilePond, registerPlugin } from "react-filepond";

import "../../assets/css/Admin.css";
import "../../assets/css/Practitioner.css";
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
import Modal from "react-bootstrap/Modal";
import adminicon1 from "../../assets/images/adminicon1.svg";
import adminicon2 from "../../assets/images/adminicon2.svg";
import adminicon3 from "../../assets/images/adminicon3.svg";
import Serumorder from "../../assets/images/serum-steve-order.png";
import Serumresult from "../../assets/images/serum-steve-result.png";
import popuplogout from "../../assets/images/logout-popup-img.png";

import { removeCookie } from "../../assets/helpers/Helpers";
import { useSelector } from "react-redux";

function PractitionerSIdebar() {
  const { currentUser } = useSelector((store) => store.currentUser);
  let { status } = currentUser;
  const [path, setPath] = useState("");

  const location = useLocation();

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const navigate = useNavigate();

  const handleLogout = () => {
    removeCookie();
    navigate("/login");
  };

  useEffect(() => {
    setPath(location.pathname);
  }, [location]);

  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleItemClick = (path) => {
    navigate(path); // Use navigate for navigation
  };

  return (
    <>
      <nav className="nav-ham" role="navigation">
        <div
          className={`sidebaradmin sidebarpractitioner ${isOpen ? "open" : ""}`}
        >
          <div id="menuToggle" onClick={toggleMenu}>
            <input type="checkbox" checked={isOpen} readOnly />

            <span></span>
            <span></span>
            <span></span>
          </div>
          <div className="my-file-upload mt-5">
            <h4>Serum.</h4>
            <p>
              <span
                className={path === "/PractitionerSetting" ? "active" : " "}
              >
                <Link to="/PractitionerSetting">
                  <i className="fa-solid fa-gear"></i> Settings
                </Link>
              </span>
            </p>
          </div>

          <div className="admin-menus">
            <ul>
              <li
                className={path === "/PractitionerDashboard" ? "active" : " "}
              >
                <img src={adminicon1} />{" "}
                <Link to="/PractitionerDashboard"> Dashboard</Link>
              </li>
              {status === "ACTIVE" || status === "active" ? (
                <>
                  <li className={path === "/PracClient"   ? "active" : ""}>
                    {/* <img src={adminicon3} /> <Link to="/PracCustomer">Clients</Link> */}
                    <img src={adminicon3} />{" "}
                    <Link to="/PracClient">Clients</Link>
                  </li>
                  <li className={path === "/SendTest" ? "active" : ""}>
                    <img src={adminicon2} /> <Link to="/SendTest">Tests</Link>
                  </li>
                  <li className={path === "/PractitionerOrder" ? "active" : ""}>
                    <img src={Serumorder} />{" "}
                    <Link to="/PractitionerOrder">Orders</Link>
                  </li>
                  <li
                    className={path === "/PractitionerResult" ? "active" : ""}
                  >
                    <img src={Serumresult} />{" "}
                    <Link to="/PractitionerResult">Results</Link>
                  </li>
                </>
              ) : null}
            </ul>
          </div>

          <div className="admin-logout">
            <button onClick={handleShow}>Logout</button>
          </div>
        </div>
      </nav>

      {/* logout modal */}
      <Modal className="logoutmodal" show={show} onHide={handleClose}>
        <Modal.Body>
          <div className="logoutimg">
            <img src={popuplogout} alt="" />
          </div>
          <h1 className="text-center py-3" style={{ color: "#C5C5C5" }}>
            Log out of your{" "}
            <span style={{ color: "var(--Slate)" }}>account?</span>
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

export default PractitionerSIdebar;
