import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate, } from 'react-router-dom';
import Sidebarcustomer from '../CustomerDashboard/Components/Sidebarcustomer';
import Header from "../Components/Header/Header";

import axios from 'axios';
import { getCookie } from '../assets/helpers/Helpers';
function PractitionerProfileDetail() {
  const navigate = useNavigate();
  const location = useLocation();
  let { pId } = location.state;
  let token = getCookie();

  const [practitioner, setPractitioner] = useState({});

  let config = {
    headers: {
      Authorization: `${token}`,
      "Content-Type": "application/json",
    },
  };

  const navigateBack = () => {
    let state = {}
    if (location.state.defaultTab) {
      state.defaultTab = location.state.defaultTab
    }
    if (location.state.secondaryTab) {
      state.secondaryTab = location.state.secondaryTab
    }
    console.log("navigateBack?>>", state)
    // navigate(-1, { state: { abc: 4 } })
    navigate('/CustomerSetting', { state })
  }

  useEffect(() => {
    if (pId) {
      (async () => {
        try {
          const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/practitioner/get/${pId}`, config);
          setPractitioner(res.data?.data);
        } catch (error) {
          console.error("ERROR", error);
        }
      })();
    }
    else {
      navigate(-1);
    }
  }, []);
  return (
    <div>
     
       <div className="dashboards customer-dashboard ">
       <Header />
        <div className="container-1600">
          <div className="left-right-bar newly-cust-sidebar">
            <Sidebarcustomer />

            <section className="admin-side-side  mb-5">
              {/* <h1 className="mean-admin-title"></h1> */}
              {/* <div className="namecart" style={{ display: "block" }}>
                <div>
                  <h1 className="text-white mb-0 text-center">
                    Profile
                  </h1>

                </div>

              </div> */}
              <div className="outer-profile-prac cust-pract-profile-detail">
              <i style={{ cursor: 'pointer' }} onClick={navigateBack} className="fa-solid fa-chevron-left back-arrow-icon"></i>

              <div className="pr-info-client mt-3" >
                <h1 className="mb-0 text-center " style={{ color: "#4F6367" }}>
                Profile
                </h1>

                <ul>
                  <li>Practitioner Name:</li>
                  <li>{`${practitioner?.firstName || ''} ${practitioner?.lastName || ''}`}</li>
                </ul>
                <ul>
                  <li>AHPRA Number:</li>
                  <li>{practitioner?.ahrpa || ''}</li>
                </ul>
                <ul>
                  <li>Clinical Name:</li>
                  <li>{practitioner?.clinicalName || ''}</li>
                </ul>
                <ul>
                  <li>Email Address</li>
                  <li>{practitioner?.email || ''}</li>
                </ul>
                <ul>
                  <li>Address Line 01</li>
                  <li>{practitioner?.postalAddress1 || ''}</li>
                </ul>
                <ul>
                  <li>City</li>
                  <li>{practitioner?.city || ''}</li>
                </ul>
                <ul>
                  <li>State</li>
                  <li>{practitioner?.state || ''}</li>
                </ul>
                <ul>
                  <li>Zip Postal Code</li>
                  <li>{practitioner?.zip || ''}</li>
                </ul>
              </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div >
  )
}

export default PractitionerProfileDetail
