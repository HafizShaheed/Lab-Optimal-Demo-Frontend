import React, { useState, useEffect } from "react";
import Header from "../Components/Header/Header";
import notioptima from "../assets/images/notioptima.png";
import Sidebarcustomer from "./Components/Sidebarcustomer";
import { getRole, notificationTimeFormatter } from "../assets/helpers/Helpers";
import socketIO from "socket.io-client";
import axios from "axios";
import { useNotificationContext } from "../assets/context/Notification";

function CustomerNotification() {
  const { notifications, updateNotificationCount, notificationCount } =
    useNotificationContext();
  console.log("notifications?>>>", notifications);
  useEffect(() => {
    const changeRead = async () => {
      const role = getRole();
      try {
        const data = await axios.post(
          `${process.env.REACT_APP_BASE_URL}/practitioner/notifications-read`,
          {
            email: role?.email,
          }
        );

        updateNotificationCount(0);
      } catch (err) {
        console.log(err);
      }
    };
    changeRead();
  }, []);

  useEffect(() => {
    updateNotificationCount(0);
  }, [notificationCount]);
  return (
    <div>
      <div className="dashboards customer-dashboard">
        <Header />
        <div className="container-1600">
          <div className="left-right-bar">
            <Sidebarcustomer />

            <section className="admin-side-side equal-height-cust-3">
              <div
                className="practitioner-notifications p-5"
                style={{
                  backgroundColor: "var(--Pale-Aqua)",
                  borderRadius: "20px",
                }}
              >
                <h2 className="mb-4">Notifications</h2>
                <div className="onscrolling">
                  {notifications?.map((notification, index) => (
                    <div
                      key={index}
                      className="pract-noti-inner single-line-time d-flex align-items-center mb-2"
                    >
                      <div className="d-flex align-items-center gap-2 ">
                        <span>
                          <img className="notification-img" src={notioptima} alt="" />
                        </span>
                        <div>
                          <h6>Optima Stasis</h6>
                          <p className="m-0">
                            {notification?.activity === "ACTIVE"
                              ? "Your account has been activated"
                              : notification?.activity === "INACTIVE"
                              ? "Your account has been deactivated"
                              : notification?.activity 
                              ? notification?.activity
                              : "New notification received"}
                          </p>
                        </div>
                      </div>
                      <div>
                        <span className="notitime">
                          {notificationTimeFormatter(notification?.createdAt)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerNotification;
