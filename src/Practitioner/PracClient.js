import React, { useState, useEffect, useCallback } from "react";
import PractitionerSIdebar from "./Component/PractitionerSIdebar";
import { Link } from "react-router-dom";
import axios from 'axios'
import formatDate, { getCookie, flattenObject } from "../assets/helpers/Helpers";
import { useSelector } from "react-redux";
import debounce from "lodash.debounce";

const PracClient = () => {
  const store = useSelector(state => state); // Access the entire Redux store

  const { currentUser } = useSelector(store => store.currentUser);

  let { id } = currentUser;
  let token = getCookie();
  let config = {
    headers: {
      Authorization: `${token}`,
      "Content-Type": "application/json",
    },
  };

  const [allClients, setAllClients] = useState([]);
  const [displayClients, setDisplayClients] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const handleInputChange = (event) => {
    // console.log("handleInputChange")

    setSearchQuery(event.target.value);
    debouncedSearch(event.target.value);
  };

  const handleSearchChange = useCallback((value) => {
    // console.log("handleSearchChange", value, typeof (value))
    let filteredClients = allClients.filter((item) => {
      // item.id.toString()
      // console.log("id", item)
      return (
        item.firstName.toLowerCase().includes(value.toLowerCase()) ||
        item.lastName.toLowerCase().includes(value.toLowerCase()) ||
        item.customerId.toString().includes(value) ||
        item.email.toLowerCase().includes(value.toLowerCase())
      )
    })
    setDisplayClients(filteredClients)
  }, [allClients])

  const debouncedSearch = useCallback(debounce(handleSearchChange, 500), [handleSearchChange])

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/practitioner/get-connected/${id}`, config);
        console.log("res>>>", res);

        let flattenedData = res?.data?.acceptedCustomers.map(cust => flattenObject(cust))
        setDisplayClients(flattenedData);
        // setAllClients(res?.data?.acceptedCustomers.map(cust => flattenObject(cust)));
        setAllClients(flattenedData);
      } catch (error) {
        console.error("ERROR", error);
      }
    })();

  }, [id]);

  return (
    <div>
      {" "}
      <div className="dashboards">
        <div className="container-1600">
          <div className="left-right-bar">
            <PractitionerSIdebar />

            <section className="admin-side-side mt-4">
              <div className="namecart">
                <div>
                  <h1 className="text-white mb-0">
                    Hi <b> {currentUser?.firstName || ''}!</b>
                  </h1>
                  <h4 className="text-white">
                    Welcome to Practitioner Dashboard
                  </h4>
                </div>
                <div className="practitioner-dash-top-search-parent position-relative">
                  <span className="position-absolute">
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </span>
                  <input
                    className="ps-5 w-75 py-3 pe-3 mob-search-pracClient"
                    type="text"
                    placeholder="Name, ID, Email"
                    onChange={handleInputChange}
                    value={searchQuery}
                  />
                </div>
              </div>

              <div className="serum-steve-order">
                <div className="d-flex Align-items-center">
                  <h1 style={{ color: "var(--Slate)" }} className="text-uppercase semibold mt-2 mb-4 ">CLIENTS</h1>
                  <Link
                    className="biomarkeraddbtn blue text-white"
                    to="/AddClient"
                    style={{ marginInlineStart: "auto" }}
                  >
                    Add Client
                  </Link>

                </div>
                <div className="mob-overtableboy-client-2">
                  <div className="ordertable">
                    {displayClients.length > 0
                      ? displayClients.map((client, index) => {
                        return <div className="ordertablebody-Client" key={index}>
                          <ul>
                            <li className="font-weight-medium">Client Name</li>
                            <li className="font-weight-medium">Client ID</li>
                            <li className="font-weight-medium">DOB</li>
                            <li className="font-weight-medium">Emailed To</li>
                            <li className="font-weight-medium">Height</li>
                            <li className="font-weight-medium">Weight</li>
                            <li  style={{ marginTop: "20px" }}>
                              <Link
                                style={{
                                  color: "white",
                                  border: "1px solid var(--Slate)",
                                  padding: "5px 20px",
                                  borderRadius: "20px",
                                  backgroundColor: "var(--Slate)",
                                }}
                                to="/CustomerTabs"
                                state={
                                  {
                                    id: client.customerId,
                                    firstName: client.firstName,
                                    lastName: client.lastName,
                                    email: client.email,
                                    gender: client.gender,

                                  }
                                }
                              >
                                {`${client.firstName} ${client.lastName}`}
                              </Link>
                            </li>
                            <li style={{ marginTop: "20px" }}>{client.customerId}</li>
                            <li style={{ marginTop: "20px" }}>{formatDate(client.dob)}</li>
                            <li style={{ marginTop: "20px" }}>
                              {client.email}
                            </li>
                            <li style={{ marginTop: "20px" }}>{client.height} feets</li>
                            <li style={{ marginTop: "20px" }}>{client.weight} KG</li>
                          </ul>
                        </div>
                      })
                      : <p>No clients found</p>
                    }
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PracClient;
