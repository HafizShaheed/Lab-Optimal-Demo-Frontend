import { useEffect, useState } from "react";
import React from "react";
import Modal from "react-bootstrap/Modal";
import { Link, useNavigate } from "react-router-dom";
import logorobin from "../../assets/images/optimalogo.png";
import axios from "axios";
import { getCookie, removeCookie } from "../../assets/helpers/Helpers";
import ErrorPopup from "../../Components/Popups/ErrorPopup";

function AccountManagementCustomerTab() {
  const token = getCookie();
  const payload = token.split(".");
  const payloadValue = JSON.parse(atob(payload[1]));
  const userId = payloadValue?.id;
  const naivigate = useNavigate();

  const [receiveNotifications, setReceiveNotifications] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);
  const [updateEmail, setUpdateEmail] = useState({
    currentEmail: "",
    newEmail: "",
  });
  const [text, setText] = useState("");
  const [error, setError] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const [confirmpassword, setconfirmPassword] = useState("");
  const [showconfirmPassword, setShowconfirmPassword] = useState(false);

  const toggleconfirmPasswordVisibility = () => {
    setShowconfirmPassword(!showconfirmPassword);
  };

  // modal
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [passwordForDelete, setPasswordForDelete] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [currentPassword, setcurrentPassword] = useState("");
  const [showcurrentPassword, setShowcurrentPassword] = useState(false);

  const togglecurrentPasswordVisibility = () => {
    setShowcurrentPassword(!showcurrentPassword);
  };

  let regex;
  const handleEmail = (value) => {
    if (value === "") {
      setUpdateEmail({ ...updateEmail, newEmail: "" });
    } else if (value.length > 60) {
      return;
    } else {
      setUpdateEmail({ ...updateEmail, newEmail: value.toLowerCase() });
    }
  };
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    regex = new RegExp(
      "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$+!%*?&])[A-Za-z\\d@$+!%*?&]{8,32}$"
    );

    return regex.test(password);
  };

  const handleSubmitEmail = async (e) => {
    e.preventDefault();
    try {
      if (!updateEmail.currentEmail) {
        setPopupMessage("Please enter current email.");
        setLoading(true);
        setStatus(true);
      } else if (
        !updateEmail.newEmail ||
        !validateEmail(updateEmail.newEmail)
      ) {
        setPopupMessage("Please enter a valid email address.");
        setLoading(true);
        setStatus(true);
      } else if (
        updateEmail.newEmail.trim() === updateEmail.currentEmail.trim()
      ) {
        setPopupMessage("New Email & Current Email cannot be same");
        setLoading(true);
        setStatus(true);
      } else if (!password) {
        setPopupMessage("Please enter a current password.");
        setLoading(true);
        setStatus(true);
      } else {
        try {
          const response = await axios.post(
            `${process.env.REACT_APP_BASE_URL}/customer/update-email`,
            {
              id: `${userId}`,
              email: updateEmail.currentEmail.trim(),
              newEmail: updateEmail.newEmail.trim(),
              password: password.trim(),
            },
            {
              headers: {
                Authorization: `${token}`,
                "Content-Type": "application/json",
              },
            }
          );

          // Show success popup upon successful submission
          setPopupMessage("Email updated successfully!");
          setLoading(true);
          setStatus(true);

          // Reset the form and redirect after a delay
          setTimeout(() => {
            setUpdateEmail({
              currentEmail: "",
              newEmail: "",
            });

            setPassword("");
            removeCookie();
            naivigate("/login");
          }, 1000);
        } catch (error) {
          if (
            error?.response?.data?.err?.email ||
            error?.response?.status === 400
          ) {
            setPopupMessage(error?.response?.data?.message);
            setLoading(true);
            setStatus(true);

            return;
          } else if (
            error?.response?.data?.err ||
            error?.response?.status === 403
          )
            if (error?.request) {
              setPopupMessage("No response from the server");
              setLoading(true);
              setStatus(true);
            } else {
              setPopupMessage("An error occurred while making the request");
              setLoading(true);
              setStatus(true);
            }
        }
      }
    } catch (err) {
      setPopupMessage("Error processing this request");
      setLoading(true);
      setStatus(true);
    }
  };

  const handleSubmitPassword = async (e) => {
    e.preventDefault();
    try {
      if (!currentPassword) {
        setPopupMessage("Please enter current Password.");
        setLoading(true);
        setStatus(true);
      } else if (!newPassword || !validatePassword(newPassword)) {
        setPopupMessage(
          "Password should be at least 8 to 32 characterts, 1 uppercase, 1 lowercase, 1 digit, and 1 special character "
        );
        setLoading(true);
        setStatus(true);
      } else {
        try {
          const response = await axios.post(
            `${process.env.REACT_APP_BASE_URL}/customer/update-password`,
            {
              id: `${userId}`,
              currentPassword: currentPassword.trim(),
              newPassword: newPassword.trim(),
            },
            {
              headers: {
                Authorization: `${token}`,
                "Content-Type": "application/json",
              },
            }
          );

          // Show success popup upon successful submission
          setPopupMessage("Form submitted successfully!");
          setLoading(true);
          setStatus(true);

          // Reset the form and redirect after a delay
          setTimeout(() => {
            setNewPassword("");
            setcurrentPassword("");
            naivigate("/CustomerDashboard");
          }, 1000);
        } catch (error) {
          if (
            error?.response?.data?.err?.email ||
            error?.response?.status === 400
          ) {
            setPopupMessage(error?.response?.data?.message);
            setLoading(true);
            setStatus(true);
            return;
          } else if (
            error?.response?.data?.err ||
            error?.response?.status === 403
          )
            if (error?.request) {
              setPopupMessage("No response from the server");
              setLoading(true);
              setStatus(true);
            } else {
              setPopupMessage("An error occurred while making the request");
              setLoading(true);
              setStatus(true);
            }
        }
      }
    } catch (err) {
      setPopupMessage("Error processing this request");
      setLoading(true);
      setStatus(true);
    }
  };

  const handleToggleChange = async () => {
    try {
      // Toggle the state when the switch is clicked
      const newNotificationStatus = !receiveNotifications;
      setReceiveNotifications(newNotificationStatus);

      // Send the updated preference to the API
      await axios.post(
        `${process.env.REACT_APP_BASE_URL}/customer/change-notificaiton`,
        {
          id: `${userId}`,
          status: newNotificationStatus,
        },
        {
          headers: {
            Authorization: `${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      // API request successful
      setPopupMessage("Notification updated successfully!");
      setLoading(true);
      setStatus(true);
    } catch (error) {
      if (error?.response?.data?.err || error?.response?.status === 400) {
        setPopupMessage(error?.response?.data?.message);
        setLoading(true);
        setStatus(true);
        return;
      } else if (error?.response?.data?.err || error?.response?.status === 403)
        if (error?.request) {
          setPopupMessage("No response from the server");
          setLoading(true);
          setStatus(true);
        } else {
          setPopupMessage("An error occurred while making the request");
          setLoading(true);
          setStatus(true);
        }
    }
  };

  const handleDeleteAccount = async () => {
    try {
      // Make a DELETE request to the API endpoint with the user ID
      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/customer/delete`,
        {
          id: `${userId}`,
          password: passwordForDelete.trim(),
        },
        {
          headers: {
            Authorization: `${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setPopupMessage("Account deleted successfully!");
      setLoading(true);
      setStatus(true);

      // Reset the form and redirect after a delay
      setTimeout(() => {
        setPasswordForDelete("");
        removeCookie();
        handleClose();
        naivigate("/");
      }, 1000);

      // Close the modal or perform any other actions
    } catch (error) {
      if (
        error?.response?.data?.err ||
        error?.response?.status === 400 ||
        error?.response?.status === 401
      ) {
        setPopupMessage(error?.response?.data?.message);
        setLoading(true);
        setStatus(true);
        return;
      } else if (error?.response?.data?.err || error?.response?.status === 405)
        if (error?.request) {
          setText(
            "Sorry, you can't delete this at the moment. It's linked to other important data"
          );
          setError(true);
          setTimeout(() => {
            setText("");
            setError(false);
          }, 1000);
        } else if (
          error?.response?.data?.err ||
          error?.response?.status === 403
        )
          if (error?.request) {
            setPopupMessage("No response from the server");
            setLoading(true);
            setStatus(true);
          } else {
            setPopupMessage("An error occurred while making the request");
            setLoading(true);
            setStatus(true);
          }
    }
  };
  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BASE_URL}/customer/get/${userId}`, {
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        const res = response?.data?.customer;
        setReceiveNotifications(res?.receiveNotification);
      })
      .catch((error) => {
        console.error("There was a problem with the Axios request:", error);
      });
  }, []);

  return (
    <div>
      <form>
        <div className="detail-page-test mb-3  ">
          <h1 className="light-blue">Notification Management</h1>
          {/* <div className="swithtoggle d-flex align-item-center">
          <label className="switch">
            <input type="checkbox" />
            <span className="slider round"></span>
          </label>
          <p className="px-3">Receive email when patient grants access</p>
        </div> */}

          <div className="swithtoggle d-flex align-item-center">
            <label className="switch ">
              <input
                type="checkbox"
                checked={receiveNotifications}
                onChange={handleToggleChange}
              />
              <span className="slider round"></span>
            </label>
            <p className="px-3">Receive Notifications</p>
          </div>
        </div>
      </form>

      <form onSubmit={handleSubmitEmail}>
        <div className="detail-page-test mb-3  ">
          <h1 className="light-blue">Update Email</h1>

          <label htmlFor="" style={{ color: "#797F82" }} className="pb-2">
            Current Email
          </label>
          <div className="test-field">
            <input
              className=""
              placeholder=""
              type="email"
              value={updateEmail.currentEmail}
              onChange={(e) =>
                setUpdateEmail({ ...updateEmail, currentEmail: e.target.value })
              }
            />
          </div>
          <label htmlFor="" style={{ color: "#797F82" }} className="pb-2">
            New Email
          </label>
          <div className="test-field">
            <input
              className="pas"
              placeholder=""
              type="email"
              value={updateEmail.newEmail}
              onChange={(e) => handleEmail(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="" style={{ color: "#797F82" }} className="pb-2">
              Current Password
            </label>
            <div className="test-field" style={{ position: "relative" }}>
              <input
                className="pas"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="password-toggle mob-password-toggle"
                onClick={togglePasswordVisibility}
              >
                <i
                  className={`fa ${showPassword ? "fa-eye " : " fa-eye-slash"}`}
                  aria-hidden="true"
                ></i>
              </span>
            </div>
          </div>

          <div className="test-btn text-start">
            <button
              type="submit"
              style={{ borderRadius: "50px", fontWeight: "600" }}
            >
              Change
            </button>
          </div>
        </div>
      </form>
      <form onSubmit={handleSubmitPassword}>
        <div className="detail-page-test mb-3  ">
          <h1 className="light-blue">Change Password</h1>

          <label htmlFor="" style={{ color: "#797F82" }} className="pb-2">
            Current Password
          </label>
          <div className="test-field">
            <div className="password-input mb-4">
              <input
                className="pas"
                type={showcurrentPassword ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setcurrentPassword(e.target.value)}
                placeholder=""
              />
              <span
                className="password-toggle mob-password-toggle"
                onClick={togglecurrentPasswordVisibility}
              >
                <i
                  className={`fa ${
                    showcurrentPassword ? "fa-eye " : " fa-eye-slash"
                  }`}
                  aria-hidden="true"
                ></i>
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="" style={{ color: "#797F82" }} className="pb-2">
              New Password
            </label>
            <div className="test-field" style={{ position: "relative" }}>
              <input
                className="pas"
                type={showPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <span
                className="password-toggle mob-password-toggle"
                onClick={togglePasswordVisibility}
              >
                <i
                  className={`fa ${showPassword ? "fa-eye " : " fa-eye-slash"}`}
                  aria-hidden="true"
                ></i>
              </span>
            </div>
          </div>

          <div className="test-btn text-start">
            <button
              type="submit"
              style={{ borderRadius: "50px", fontWeight: "600" }}
            >
              Change
            </button>
          </div>
        </div>
      </form>

      {loading && (
        <ErrorPopup
          text={popupMessage}
          setText={setPopupMessage}
          status={status}
          handleShow={setLoading}
        />
      )}
      <hr className="w-75" />

      <div className="detail-page-test mt-3 mb-5">
        <h1 className="p-0" style={{ color: "#7A7A7A" }}>
          Delete Account
        </h1>
        <p style={{ color: "#7A7A7A", fontWeight: "500" }}>
          To initiate the process of permanently deleting your account, click
          the button below. To continue, you must finish a confirmation step.
        </p>
        <div className="test-btn text-start delt-acc">
          <Link
            to=""
            style={{
              borderRadius: "50px",
              fontWeight: "600",
              backgroundColor: "#E35252",
              border: "none",
            }}
            onClick={handleShow}
          >
            Delete My Optima Account
          </Link>
        </div>
      </div>

      {/* modal  */}

      <Modal
        className="deletedmodalpractit"
        show={show}
        onHide={handleClose}
        size="lg"
        aria-labelledby="contained-modal-title-vcenter"
        centered
      >
        <i
          onClick={handleClose}
          className="fa-solid fa-xmark closehandlebtndelet"
        ></i>

        <Modal.Body>
          <div className="account-deleted">
            <img src={logorobin} alt="" />
            <h2>CONFIRM OPTIMA ACCOUNT DELETION</h2>
            <p>
              We are sorry to see you go. Your data, including your test
              results, invoices, order history, saved payment methods, and
              health profile, will be permanently lost if your account is
              deactivated.
              <br />
              It is advised that you download your test results before
              continuing. To accomplish this, visit the results page, click the
              print button, and save the results as PDF files.
              <br />
              To confirm, enter your password here. This action cannot be
              reversed.
            </p>
            <div className="formgroup">
              <label htmlFor="">Password:</label>
              <div className="position-relative">
                <input
                  type={showconfirmPassword ? "text" : "password"}
                  value={passwordForDelete}
                  onChange={(e) => setPasswordForDelete(e.target.value)}
                  placeholder="confirm password"
                />

                <span
                  className="password-toggle mob-password-toggle"
                  onClick={toggleconfirmPasswordVisibility}
                >
                  <i
                    className={`fa ${
                      showconfirmPassword ? "fa-eye " : " fa-eye-slash"
                    }`}
                    aria-hidden="true"
                  ></i>
                </span>
              </div>
              <div
                className="prnt-error-txt py-2 m-0"
                style={{ fontSize: "12px" }}
              >
                {error && text}
              </div>
            </div>
            <div className="btnsubmodal d-flex mt-2">
              <button
                onClick={handleDeleteAccount}
                className="btndele"
                style={{ backgroundColor: "var(--Slate)", color: "white" }}
              >
                Submit
              </button>
              <button onClick={handleClose} className="btndele">
                Cancel
              </button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default AccountManagementCustomerTab;
