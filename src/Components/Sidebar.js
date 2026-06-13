import React, { useState, useEffect } from "react";
import { FilePond, registerPlugin } from "react-filepond";

import "../assets/css/Admin.css";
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
import adminicon1 from "../assets/images/adminicon1.svg";
import adminicon3 from "../assets/images/adminicon3.svg";
import adminicon4 from "../assets/images/adminicon4.svg";
import adminicon5 from "../assets/images/adminicon5.svg";
import adminicon6 from "../assets/images/adminicon6.svg";
import adminicon8 from "../assets/images/adminicon8.svg";
import adminicon9 from "../assets/images/adminicon9.svg";
import adminicon10 from "../assets/images/adminicon10.svg";
import popuplogout from "../assets/images/logout-popup-img.png";
import AdminAvatr from "../assets/images/admin-avatar-sidebar.png";
import { getRole, removeCookie } from "../assets/helpers/Helpers";
import { useSelector } from "react-redux";

// Register the plugins
registerPlugin(
  FilePondPluginImageExifOrientation,
  FilePondPluginImagePreview,
  FilePondPluginImageCrop,
  FilePondPluginImageResize,
  FilePondPluginImageTransform,
  FilePondPluginImageEdit,
);

function Sidebar() {
  const { unReadPrationarCount } = useSelector(
    (state) => state.PractitionerPending,
  );
  const [path, setPath] = useState("");

  const [show, setShow] = useState(false);

  const location = useLocation();

  const navigate = useNavigate();

  const value = getRole();

  const [productDropShow, setProductDropShow] = useState(false);
  const [blogDropShow, setBlogDropShow] = useState(false);
  const [operatorDropShow, setOperatorDropShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleLogout = () => {
    removeCookie();
    navigate("/login");
  };

  useEffect(() => {
    setPath(location.pathname);
  }, [location]);

  const handleProductDropShow = () => {
    setProductDropShow(!productDropShow);
  };
  const handleBlogDropShow = () => {
    setBlogDropShow(!blogDropShow); // Corrected from productDropShow to blogDropShow
  };

  const handleOperatorDropShow = () => {
    setOperatorDropShow(!operatorDropShow);
  };

  const handleItemClick = (path) => {
    navigate(path); // Use navigate for navigation
  };
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  return (
    <>
      <nav className="nav-ham" role="navigation">

        <div className={`sidebaradmin ${isOpen ? 'open' : ''}`}>
          <div id="menuToggle" onClick={toggleMenu}>
            <input type="checkbox" checked={isOpen} readOnly />

            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="my-file-upload">
            {/* <FilePond
     
            allowImagePreview={true}
            credits={false}
            forceRevert={true}
            name="file"
           
            imagePreviewHeight={170}
            imageCropAspectRatio="1:1"
            imageResizeTargetWidth={200}
            imageResizeTargetHeight={200}
            stylePanelLayout="compact circle"
            styleLoadIndicatorPosition="center bottom"
            styleProgressIndicatorPosition="right bottom"
            styleButtonRemoveItemPosition="left bottom"
            styleButtonProcessItemPosition="right bottom"
             /> */}
            <img className="py-3" src={AdminAvatr} />
            <p>
              <b>Admin </b>
            </p>
          </div>

          <div className="admin-menus">
            <ul>
              <li className={path === "/AdminPanel" ? "active" : " "}>
                <img src={adminicon1} />{" "}
                <Link to="/AdminPanel"> Dashboard</Link>
              </li>

              <li className={path === "/practitioneradmin" ? "active" : ""}>
                <img src={adminicon3} />{" "}
                <Link to="/practitioneradmin">
                  Practitioner
                  {unReadPrationarCount != 0 ? (
                    <span className="pract-count">
                      {unReadPrationarCount}
                    </span>
                  ) : (
                    ""
                  )}
                </Link>
              </li>
              <li className={path === "/CustomerRequest" ? "active" : ""}>
                <img src={adminicon4} />{" "}
                <Link to="/CustomerRequest">Customer</Link>
              </li>
              <li className={path === "/external-report" ? "active" : ""}>
                <img src={adminicon4} />{" "}
                <Link to="/external-report">External Reports</Link>
              </li>

              <li className={path === "/OrderList" ? "active" : ""}>
                <img src={adminicon5} /> <Link to="/OrderList">Orders</Link>
              </li>

              <li
                className={
                  path === "/Biomarkers" ||
                    path === "/AddBiomarker" ||
                    path === "/EditBiomarkers" ||
                    path === "/PreviewBiomarker"
                    ? "active"
                    : ""
                }
              >
                <img src={adminicon6} />{" "}
                <Link to="/Biomarkers">Biomarkers</Link>
              </li>

              <li
                className={
                  path === "/Recommendation" || path === "/PreviewBiomarker"
                    ? "active"
                    : ""
                }
              >
                <img src={adminicon3} />{" "}
                <Link to="/Recommendation">Recommendation</Link>
              </li>

              <li>
                <img src={adminicon8} />{" "}
                <DropdownButton
                  id="dropdown-basic-button"
                  title="Products"
                  onClick={handleProductDropShow}
                  show={
                    productDropShow ||
                    location.pathname === "/TestType" ||
                    location.pathname === "/Categories" ||
                    location.pathname === "/Buildown" ||
                    location.pathname === "/adminProduct" ||
                    location.pathname === "/addProducts" ||
                    location.pathname === "/BuildownAdd" ||
                    location.pathname === "/addProducts" ||
                    location.pathname === "/editProducts"
                  }
                >
                  <Dropdown.Item
                    className={
                      location.pathname === "/adminProduct" ||
                        location.pathname === "/addProducts" ||
                        location.pathname === "/editProducts"
                        ? "active"
                        : ""
                    }
                    onClick={() => handleItemClick("/adminProduct")}
                  >
                    All Product
                  </Dropdown.Item>
                  <Dropdown.Item
                    className={
                      location.pathname === "/TestType" ? "active" : ""
                    }
                    onClick={() => handleItemClick("/TestType")}
                  >
                    Test Type
                  </Dropdown.Item>
                  <Dropdown.Item
                    className={
                      location.pathname === "/Categories" ||
                        location.pathname === "/Categories"
                        ? "active"
                        : ""
                    }
                    onClick={() => handleItemClick("/Categories")}
                  >
                    Categories
                  </Dropdown.Item>
                  <Dropdown.Item
                    className={
                      location.pathname === "/Buildown" ||
                        location.pathname === "/BuildownAdd"
                        ? "active"
                        : ""
                    }
                    onClick={() => handleItemClick("/Buildown")}
                  >
                    Build Your Own
                  </Dropdown.Item>
                </DropdownButton>
              </li>

              <li>
                <img src={adminicon9} />

                <DropdownButton
                  onClick={handleBlogDropShow}
                  show={
                    blogDropShow ||
                    location.pathname === "/AllBlogs" ||
                    location.pathname === "/AddBlogs"
                  }
                  id="dropdown-basic-button"
                  title="Blog"
                >
                  <Dropdown.Item
                    className={
                      location.pathname === "/AllBlogs" ? "active" : ""
                    }
                    onClick={() => handleItemClick("/AllBlogs")}
                  >
                    All Blog  
                  </Dropdown.Item>
                  <Dropdown.Item
                    className={
                      location.pathname === "/AddBlogs" ? "active" : ""
                    }
                    onClick={() => handleItemClick("/AddBlogs")}
                  >
                    Add New
                  </Dropdown.Item>
                </DropdownButton>
              </li>

              {value?.role == "1" ? (
                <li>
                  <img src={adminicon10} alt="" />

                  <DropdownButton
                    id="dropdown-basic-button"
                    title="Operator"
                    onClick={handleOperatorDropShow}
                    show={
                      operatorDropShow ||
                      location.pathname === "/operator" ||
                      location.pathname === "/AddOperator" ||
                      location.pathname === "/EditOperator"
                    }
                  >
                    <Dropdown.Item
                      className={
                        location.pathname === "/operator" ||
                          location.pathname === "/EditOperator"
                          ? "active"
                          : ""
                      }
                      onClick={() => handleItemClick("/operator")}
                    >
                      All Operator
                    </Dropdown.Item>
                    <Dropdown.Item
                      className={
                        location.pathname === "/AddOperator" ? "active" : ""
                      }
                      onClick={() => handleItemClick("/AddOperator")}
                    >
                      Add New
                    </Dropdown.Item>
                  </DropdownButton>
                </li>
              ) : (
                <></>
              )}
            </ul>
          </div>

          <div className="admin-logout">
            <Link to="" onClick={handleShow}>
              Logout
            </Link>
          </div>
        </div>

      </nav>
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

export default Sidebar;
