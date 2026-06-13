import React from "react";
import Header from "../Components/Header/Header";
import PractitionerSIdebar from "./Component/PractitionerSIdebar";
import resulticon from "../assets/images/resulticon.svg";
import resendicon from "../assets/images/resendicon.svg";
import { Link } from "react-router-dom";
function CustomerTestName() {
  return (
    <div>
      <div className="dashboards Pract-dashboards">
        <Header />
        <div className="container-1600">
          <div className="left-right-bar">
            <PractitionerSIdebar />

            <section className="admin-side-side  mt-5">
              <div className="search-product">
                <input type="text" placeholder="Search Product" />
                <i className="fa-solid fa-magnifying-glass"></i>
              </div>

              <div className="namecart" style={{ backgroundColor: "initial" }}>
                <p
                  style={{
                    color: "#BFBFBF",
                    fontWeight: "600",
                  }}
                >
                  View all peter parker
                </p>
              </div>
              <div className="customertable mb-4">
                <h6>Male Hormone</h6>
                <table className="table table-sm  table-responsive bluebg-color">
                  <thead>
                    <th>Status</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Emailed To</th>
                    <th>Date Sent</th>

                    <th>Result</th>
                    <th>Resend</th>
                    <th>Repeat</th>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div className="tbicons">
                          <i className="fa-solid fa-cart-shopping"></i>
                        </div>
                      </td>
                      <td>Peter</td>
                      <td>Parker</td>
                      <td>Peter@123@gmail.com</td>
                      <td>10.02.2023</td>

                      <td>
                        <div>
                          <Link to="/PractitionerTestResult">
                            <img src={resulticon} alt="" />
                          </Link>
                        </div>
                      </td>
                      <td>
                        <div>
                          <img src={resendicon} alt="" />
                        </div>
                      </td>
                      <td>
                        <div className="tbicons">
                          <i className="fa-solid fa-plus"></i>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="customertable mb-4">
                <h6>CBC</h6>
                <table className="table table-sm  table-responsive bluebg-color">
                  <thead>
                    <th>Status</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Emailed To</th>
                    <th>Date Sent</th>

                    <th>Result</th>
                    <th>Resend</th>
                    <th>Repeat</th>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div className="tbicons">
                          <i className="fa-solid fa-cart-shopping"></i>
                        </div>
                      </td>
                      <td>Peter</td>
                      <td>Parker</td>
                      <td>Peter@123@gmail.com</td>
                      <td>10.02.2023</td>

                      <td>
                        <div>
                          <Link to="/PractitionerTestResult">
                            <img src={resulticon} alt="" />
                          </Link>
                        </div>
                      </td>
                      <td>
                        <div>
                          <img src={resendicon} alt="" />
                        </div>
                      </td>
                      <td>
                        <div className="tbicons">
                          <i className="fa-solid fa-plus"></i>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="customertable mb-4">
                <h6>Thyroid</h6>
                <table className="table table-sm  table-responsive bluebg-color">
                  <thead>
                    <th>Status</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Emailed To</th>
                    <th>Date Sent</th>

                    <th>Result</th>
                    <th>Resend</th>
                    <th>Repeat</th>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div className="tbicons">
                          <i className="fa-solid fa-cart-shopping"></i>
                        </div>
                      </td>
                      <td>Peter</td>
                      <td>Parker</td>
                      <td>Peter@123@gmail.com</td>
                      <td>10.02.2023</td>

                      <td>
                        <div>
                          <Link to="/PractitionerTestResult">
                            <img src={resulticon} alt="" />
                          </Link>
                        </div>
                      </td>
                      <td>
                        <div>
                          <img src={resendicon} alt="" />
                        </div>
                      </td>
                      <td>
                        <div className="tbicons">
                          <i className="fa-solid fa-plus"></i>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="customertable mb-4">
                <h6>Male Hormones</h6>
                <table className="table table-sm  table-responsive bluebg-color">
                  <thead>
                    <th>Status</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Emailed To</th>
                    <th>Date Sent</th>

                    <th>Result</th>
                    <th>Resend</th>
                    <th>Repeat</th>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div className="tbicons">
                          <i className="fa-solid fa-cart-shopping"></i>
                        </div>
                      </td>
                      <td>Peter</td>
                      <td>Parker</td>
                      <td>Peter@123@gmail.com</td>
                      <td>10.02.2023</td>

                      <td>
                        <div>
                          <Link to="/PractitionerTestResult">
                            <img src={resulticon} alt="" />
                          </Link>
                        </div>
                      </td>
                      <td>
                        <div>
                          <img src={resendicon} alt="" />
                        </div>
                      </td>
                      <td>
                        <div className="tbicons">
                          <i className="fa-solid fa-plus"></i>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerTestName;
