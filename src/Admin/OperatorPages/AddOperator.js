import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../../Components/Header/Header";
import Sidebar from "../../Components/Sidebar";
import axios from "axios";
import useFetch from "../../APIs/Get";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import { getCookie } from "../../assets/helpers/Helpers";

function AddOperator() {
  const [operator, setOperator] = useState({
    UserName: "",
    Email: "",
    Fname: "",
    Lname: "",
    Role: "",
  });

  const [endpoint, setEndpoint] = useState("/add");

  const [mainHeading, setMainHeading] = useState("Add New");

  const [popupMessage, setPopupMessage] = useState("");

  const [status, setStatus] = useState(false);

  const [loading, setLoading] = useState(false);

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [confirmpassword, setconfirmPassword] = useState("");
  const [showconfirmPassword, setShowconfirmPassword] = useState(false);

  const navigate = useNavigate();

  const location = useLocation();

  const token = getCookie();

  let regex;

  const OperatorUserName = (values) => {
    regex = new RegExp("^[a-zA-Z0-9]+$");
    if (values.length >= 32) {
      return;
    } else if (values !== "" && !regex.test(values)) {
      return;
    }
    setOperator({ ...operator, UserName: values });
  };

  const OperatorEmail = (values) => {
    if (values.length >= 32) {
      return;
    }
    setOperator({ ...operator, Email: values });
  };

  const OperatorFname = (values) => {
    regex = new RegExp("^[a-zA-Z\\s]+$");
    if (values.length >= 32) {
      return;
    } else if (values !== "" && !regex.test(values)) {
      return;
    }
    setOperator({ ...operator, Fname: values });
  };

  const OperatorLname = (values) => {
    regex = new RegExp("^[a-zA-Z\\s]+$");
    if (values.length >= 32) {
      return;
    } else if (values !== "" && !regex.test(values)) {
      return;
    }
    setOperator({ ...operator, Lname: values });
  };

  const OperatorRole = (values) => {
    setOperator({ ...operator, Role: values });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const toggleconfirmPasswordVisibility = () => {
    setShowconfirmPassword(!showconfirmPassword);
  };

  const { data } = useFetch(
    `${process.env.REACT_APP_BASE_URL}/user/get-all-roles`
  );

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

  const validatePasswordMatch = () => {
    return password === confirmpassword;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (location.state) {
        if (password) {
          if (!validatePassword(password)) {
            setLoading(true);
            return setPopupMessage(
              "Password should be atleast 8 charecters long, 1 uppercase, 1 lowercase, 1 digit, and 1 special character"
            );
          } else if (!validatePasswordMatch()) {
            setLoading(true);
            return setPopupMessage("Passwords do not match.");
          }
        }
      } else if (!location.state) {
        if (password === "" || !validatePassword(password)) {
          setLoading(true);
          return setPopupMessage(
            "Password should be atleast 8 charecters long, 1 uppercase, 1 lowercase, 1 digit, and 1 special character"
          );
        } else if (!validatePasswordMatch()) {
          setLoading(true);
          return setPopupMessage("Passwords do not match.");
        }
      }

      if (!operator.UserName) {
        setLoading(true);
        return setPopupMessage("Please enter username.");
      } else if (!operator.Email || !validateEmail(operator.Email)) {
        setLoading(true);
        return setPopupMessage("Please enter a valid email address.");
      } else if (!operator.Lname) {
        setLoading(true);
        return setPopupMessage("Please enter your last name.");
      } else if (!operator.Role) {
        setLoading(true);
        return setPopupMessage("Please select a role.");
      }

      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/user${endpoint}`,
        {
          username: operator.UserName.trim(),
          firstName: operator.Fname.trim(),
          lastName: operator.Lname.trim(),
          email: operator.Email.trim(),
          password: password.trim(),
          roleId: operator.Role,
        },
        {
          headers: {
            Authorization: `${token}`,
          },
        }
      );

      setPopupMessage("Form submitted successfully!");
      setLoading(false);
      setStatus(true);

      setTimeout(() => {
        setOperator({
          UserName: "",
          Email: "",
          Fname: "",
          Lname: "",
          Role: "",
        });
        setPassword("");
        setconfirmPassword("");
        navigate("/operator");
      }, 1000);
    } catch (error) {

      console.log(error);
      if (
        error?.response?.data?.err?.email ||
        error?.response?.status === 402
      ) {
        setPopupMessage("Email already exists!");
        setLoading(true);
      } else if (
        error?.response?.data?.err?.username ||
        error?.response?.status === 403
      ) {
        setPopupMessage("Username already exists");
        setLoading(true);

      } else if (error?.response) {
        return setPopupMessage("An error occurred while making the request");
      } else if (error?.request) {
        return setPopupMessage("No response from the server");
      } else {
        return setPopupMessage("An error occurred while processing the request");
      }
    }
  };

  useEffect(() => {
    if (location.state && location.pathname === "/EditOperator") {
      const value = location.state;

      setOperator({
        Fname: value.firstName,
        Lname: value.lastName,
        Role: value.role.id,
        UserName: value.username,
        Email: value.email,
      });

      setEndpoint(`/edit/${value.id}`);
      setMainHeading("Update");
    }
    else {
      setOperator({
        UserName: "",
        Email: "",
        Fname: "",
        Lname: "",
        Role: "",
      });
    }
  }, [location]);

  return (
    <div className="dashboards " style={{ overflowX: "initial" }}>

      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side operatosadmin equal-height
">
            <h1 className="mean-admin-title" style={{ fontWeight: "600" }}>
              {location.pathname === "/EditOperator" ? "UPDATE" : "ADD NEW"}
            </h1>
            <form onSubmit={handleSubmit}>
              <div className="operators-edit">
                <div className="form-group">
                  <label>
                    Username <span>(required)</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder=""
                    value={operator.UserName}
                    onChange={(e) => OperatorUserName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    Email <span>(required)</span>
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder=""
                    value={operator.Email}
                    onChange={(e) => OperatorEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder=""
                    value={operator.Fname}
                    onChange={(e) => OperatorFname(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder=""
                    value={operator.Lname}
                    onChange={(e) => OperatorLname(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Password</label>

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="form-control"
                    placeholder=""

                  />
                  <span
                    className="password-toggle"
                    onClick={togglePasswordVisibility}
                  >
                    <i
                      className={`fa ${showPassword ? "fa-eye " : " fa-eye-slash"
                        }`}
                      aria-hidden="true"
                    ></i>
                  </span>
                </div>

                <div className="form-group">
                  <label>Confirm Password</label>
                  <input
                    type={showconfirmPassword ? "text" : "password"}
                    value={confirmpassword}
                    onChange={(e) => setconfirmPassword(e.target.value)}
                    className="form-control"
                    placeholder=""

                  />
                  <span
                    className="password-toggle"
                    onClick={toggleconfirmPasswordVisibility}
                  >
                    <i
                      className={`fa ${showconfirmPassword ? "fa-eye " : " fa-eye-slash"
                        }`}
                      aria-hidden="true"
                    ></i>
                  </span>
                </div>

                <div className="form-group">
                  <label>Role</label>
                  <select
                    className="mesurment"
                    value={operator.Role}
                    onChange={(e) => OperatorRole(e.target.value)}
                  >
                    <option value="" disabled selected>
                      Role
                    </option>

                    {data &&
                      data?.data.map((data) => (
                        <option key={data.id} value={data.id}>
                          {data.role.toUpperCase()}
                        </option>
                      ))}
                  </select>
                </div>
              </div>
              <div className="print-btn mt-5" style={{ textAlign: "end" }}>
                <button type="submit">Save </button>
              </div>
            </form>
          </section>
        </div>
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

export default AddOperator;
