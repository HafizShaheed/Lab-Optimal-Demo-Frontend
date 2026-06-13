import React, { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar";
import Header from "../Components/Header/Header";
import { Link } from "react-router-dom";
import { Modal } from "react-bootstrap";
import forwardicon from "../assets/images/forwardicon.png";
import printicon from "../assets/images/printicon.png";
import Deletepopup from "../Components/Popups/Deletepopup";
import axios from "axios";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import { getCookie, getRole } from "../assets/helpers/Helpers";

function TestType() {
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [status, setStatus] = useState(false);
  const [id, setID] = useState(0);

  const [data, setData] = useState([]);

  const [test, setTest] = useState({
    name: "",
    descri: "",
  });
  const [editTest, setEditTest] = useState({
    id: 0,
    name: "",
    descri: "",
  });

  const role = getRole()

  const token = getCookie();

  const handleClose1 = () => setShow1(false);
  const handleShow1 = () => setShow1(true);

  const handleShow = () => setShow(true);

  const testName = (values) => {
    if (values.length > 50) return;
    setTest({ ...test, name: values });
  };

  const testDescri = (values) => {
    if (values.length > 300) return;
    setTest({ ...test, descri: values });
  };

  const editTestName = (values) => {
    if (values.length > 20) return;

    setEditTest({ ...editTest, name: values });
  };
  const editTestDescri = (values) => {
    if (values.length > 100) return;
    setEditTest({ ...editTest, descri: values });
  };

  const fetchData = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/testType/get`,
        {
          headers: {
            Authorization: `${token}`,
          },
        }
      );

      if (res.status === 200) {
        setData(res.data);
      }
    } catch (err) {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!test.name) {
        setPopupMessage("Please enter a Name.");
        setLoading(true);
        setStatus(false);
      } else if (!test.descri) {
        setPopupMessage("Please enter Description.");
        setLoading(true);
        setStatus(false);
      } else {
        try {
          const response = await axios.post(
            `${process.env.REACT_APP_BASE_URL}/testType/add`,
            {
              name: test.name.trim(),
              description: test.descri.trim(),
            },
            {
              headers: {
                Authorization: `${token}`,
              },
            }
          );

         
            setPopupMessage("Form submitted successfully!");
          setLoading(true);
          setStatus(true);

          setTest({
            name: "",
            descri: "",
          });

          fetchData();
 

          
        } catch (error) {
          if (error?.response?.status === 405) {
            setPopupMessage(`Test type with the same name already exists`);
            setLoading(true);
            setStatus(false);
          } else if (error?.response?.status === 406) {
            setPopupMessage(`Description too long`);
            setLoading(true);
            setStatus(false);
          } else if (error?.response?.status === 500) {
            setPopupMessage(`Server error: ${error?.response?.data?.message}`);
            setLoading(true);
            setStatus(false);
          } else {
            setPopupMessage("An error occurred while making the request");
            setLoading(true);
            setStatus(false);
          }
        }
      }
    } catch (err) {}
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!editTest.name) {
        setPopupMessage("Please enter a Name.");
        setLoading(true);
        setStatus(false);
      } else if (!editTest.descri) {
        setPopupMessage("Please enter Description.");
        setLoading(true);
        setStatus(false);
      } else {
        try {
          const response = await axios.patch(
            `${process.env.REACT_APP_BASE_URL}/testType/edit/${editTest.id}`,
            {
              name: editTest.name.trim(),
              description: editTest.descri.trim(),
            },
            {
              headers: {
                Authorization: `${token}`,
              },
            }
          );

          if (response.status === 200) {
            setPopupMessage("Test Type Updated Successfully");
            setLoading(true);
            setStatus(true);

            setEditTest({
              id: 0,
              name: "",
              descri: "",
            });

            fetchData();

            handleClose1();
          }
        } catch (error) {
          if (error?.response?.status === 405) {
            setPopupMessage(`Test type with the same name already exists`);
            setLoading(true);
            setStatus(false);
          } else if (error?.response?.status === 406) {
            setPopupMessage(`Description too long`);
            setLoading(true);
            setStatus(false);
          } else if (error?.response?.status === 500) {
            setPopupMessage(`Server error: ${error?.response?.data?.message}`);
            setLoading(true);
            setStatus(false);
          } else {
            setPopupMessage("An error occurred while making the request");
            setLoading(true);
            setStatus(false);
          }
        }
      }
    } catch (err) {}
  };

  const handleEditPopUp = async (item) => {
    setEditTest({ id: item.id, name: item.testType, descri: item.description });

    handleShow1();
  };

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(
        `${process.env.REACT_APP_BASE_URL}/testType/delete/${id}`,
        {
          headers: {
            Authorization: `${token}`,
          },
        }
      );

      if (res?.status === 200) {
        setShow(false);

        setPopupMessage(`Test Type Deleted Successfully`);
        setLoading(true);
        setStatus(true);

        fetchData();
      }
    } catch (error) {
      setShow(false)

      if (error?.response?.status === 405) {
        setPopupMessage(`Test type with the same name already exists`);
        setLoading(true);
        setStatus(false);
      } else if (error?.response?.status === 406) {
        setPopupMessage(`Description too long`);
        setLoading(true);
        setStatus(false);
      } else if (error?.response?.status === 500) {
        setPopupMessage(`Server error: ${error?.response?.data?.message}`);
        setLoading(true);
        setStatus(false);
      } else if (error?.response?.status === 402) {
        setPopupMessage(`Cannot delete because it has been included in a product`);
        setLoading(true);
        setStatus(false);
      } else {
        setPopupMessage("An error occurred while making the request");
        setLoading(true);
        setStatus(false);
      }
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="dashboards product-admin">

      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side   equal-height
">
            <div className="test-print mb-3">
              <h1
                className="mean-admin-title mb-0"
                style={{ color: "var(--Slate)", fontWeight: "600" }}
              >
                Test Type
              </h1>
              <span>
                <Link to="/adminProduct">
                  <img src={forwardicon} alt="" />
                </Link>
              </span>
            </div>
      
            {data?.data?.length > 0 ? (
              <div className={`Add-new-test show`}>
                <div className="blood-test-row">
                  <ul>
                    <li>Test Types</li>
                    <li>Description</li>
                    <li>Action</li>
                  </ul>
                </div>

                <div className="blood-test-body">
                  <div className="blood-test-row">
                    {data?.data.map((item) => (
                      <ul key={item?.id}>
                        <li className="text-truncate">{item?.testType}</li>
                        <li>{item?.description}</li>
                        <li>
                          <Link to="" onClick={() => handleEditPopUp(item)}>
                            <i className="fa-solid fa-pencil"></i>
                          </Link>

                          {role?.role=="1" || role?.role == "4" ? <Link
                            to=""
                            onClick={() => {
                              handleShow();
                              setID(item?.id);
                            }}
                          >
                            <i className="fa-solid fa-trash"></i>
                          </Link> : <></>}
                        </li>
                      </ul>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <></>
            )}
            <form onSubmit={handleSubmit}>
              <div className="blood-test-field">
                <div className="row">
                  <div className="col-lg-5">
                    <div className="form-group">
                      <label>Add New Test Type</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder=""
                        value={test.name}
                        onChange={(e) => testName(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-lg-7">
                    <div className="form-group">
                      <label>Description</label>
                      <textarea
                        placeholder=""
                        value={test.descri}
                        onChange={(e) => testDescri(e.target.value)}
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>

              <div className="biomarkerbtn mb-3">
                <button type="submit">Add</button>
              </div>
            </form>
          </section>
        </div>

        {show && (
          <Deletepopup
            handleShow={setShow}
            text={"Test Type"}
            id={id}
            handleDelete={handleDelete}
          />
        )}

        <Modal
          className="logoutmodal add-marker-modal"
          show={show1}
          onHide={handleClose1}
        >
          <Modal.Body>
            <form action="" className="productadminform">
              <i
                className="fa-solid fa-xmark close-mod"
                onClick={handleClose1}
              ></i>
              <div className="form-group">
                <label>Edit Test Type</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Name"
                  value={editTest.name}
                  onChange={(e) => editTestName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={editTest.descri}
                  onChange={(e) => editTestDescri(e.target.value)}
                  name=""
                  id=""
                  placeholder="Description"
                ></textarea>
              </div>
              <div className="biomarkerbtn">
                <button onClick={handleEditSubmit}>Update</button>
              </div>
            </form>
          </Modal.Body>
        </Modal>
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
  );
}

export default TestType;
