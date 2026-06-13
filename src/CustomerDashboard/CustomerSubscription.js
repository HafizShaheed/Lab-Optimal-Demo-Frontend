import React from 'react';
import Header from "../Components/Header/Header";
import Sidebarcustomer from "./Components/Sidebarcustomer";
import { Link } from "react-router-dom"

const CustomerSubscription = () => {
    return (
        <div className="dashboards customer-dashboard ">
            <Header />
            <div className="container-1600">
                <div className="left-right-bar">
                    <Sidebarcustomer />

                    <section className="admin-side-side report-custom custom-section-gap">
                        <h1 className="mean-admin-title" style={{ fontWeight: "600" }}>My Subcription</h1>
                        <div className='d-flex flex-column gap-2'>
                            <div className='box-parent-customer-subs'>
                                <div className="box-innerparent-customer-subs">
                                    <div className="d-flex items-center justify-between">
                                        <span className="customer-subs-text">Optima Stasis <em style={{color: "#4F6367", fontWeight: "600"}}>Monthly Plan</em></span>
                                        <Link></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}

export default CustomerSubscription