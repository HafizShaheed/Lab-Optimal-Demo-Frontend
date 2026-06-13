import React, { useEffect, useState } from 'react';
import Sidebar from '../Components/Sidebar';

import axios from 'axios';
import formatDate, { getCookie, flattenObject } from '../assets/helpers/Helpers';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import healthicon from "../assets/images/healthicon.png";
import Modal from "react-bootstrap/Modal";
import deletimg from "../assets/images/delet-img-icon.png";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import { CircularProgress } from '@mui/material';

function PractitionerCustomerList() {
    const navigate = useNavigate();
    const location = useLocation();
    const pId = location.state?.pId;

    let token = getCookie();
    let config = {
        headers: {
            Authorization: `${token}`,
            "Content-Type": "application/json",
        },
    };
    const [show, setShow] = useState(false);
    const [deltedId, setDeletedId] = useState(null);

    const handleClose = () => {
        setDeletedId(null);
        setShow(false);
    }
    const handleShow = (id) => {
        setDeletedId(id);
        setShow(true);
    }

    const [clients, setClients] = useState([]);
    const [displayClients, setDisplayClients] = useState([]);
    const [isLoader, setIsLoader] = useState(false);

    let perPage = 5;
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    // error states
    const [errText, setErrText] = useState('');
    const [errExist, setErrExist] = useState(false);
    const [errStatus, setErrStatus] = useState(false);

    // after the succesfull connection remove api agail fetch
    const [myBool, setMyBool] = useState(false);

    const nameTrim = (name) => {
        if (name.length > 10) {
            return name.slice(0, 10) + '...';
        } else {
            return name;
        }
    }

    const handleNavigateHealthProfile = (item) => {
        let obj = {
            firstName: item?.firstName,
            lastName: item?.lastName,
            gender: item?.gender,
            id: item?.customerId
        };
        navigate("/HealthProfile", {
            state: obj,
        });
    };

    const handleNavigateCustomerTest = (item) => {
        let customer = {
            firstName: item?.firstName,
            lastName: item?.lastName,
            gender: item?.gender,
            id: item?.customerId
        };
        navigate("/CustomerTest", {
            state: { customer },
        });
    };

    const deleteConnection = async () => {
        try {
            const res = await axios.post(`${process.env.REACT_APP_BASE_URL}/user/remove-connection`,
                {
                    practitionerId: pId,
                    customerId: deltedId
                },
                config);
            handleClose();
            setErrExist(true);
            setErrText(res?.data?.message);
            setErrStatus(false);
            setMyBool(!myBool);
        }
        catch (err) {
            setErrExist(true);
            setErrText(err?.response?.data?.error);
            setErrStatus(false);
        }
    }

    useEffect(() => {
        const startIndex = (currentPage - 1) * perPage;
        const endIndex = startIndex + perPage;
        setDisplayClients(clients.slice(startIndex, endIndex));
    }, [clients, currentPage]);

    useEffect(() => {
        if (pId) {
            (async () => {
                setIsLoader(true);
                try {
                    const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/practitioner/get-connected/${pId}`, config);
                    let data = await res?.data?.acceptedCustomers.map(cust => flattenObject(cust));
                    setClients(data);
                    setDisplayClients(data);
                    setTotalPages(Math.ceil(data.length / perPage));
                } catch (error) {
                    console.error("ERROR", error);
                }
                setIsLoader(false);
            })();
        }
        else {
            navigate(-1);
        }
    }, [pId, myBool]);
    return (
        <div className="">
            {errExist &&
                <ErrorPopup handleShow={setErrExist} text={errText} setText={setErrText} status={errStatus} />
            }
            <div className="container-1600">
                <div className="left-right-bar">
                    <Sidebar />
                    <section className="admin-side-side table-boxes equal-height
">
                        <h1
                            className="mean-admin-title"
                            style={{ color: "var(--Slate)", fontWeight: "600" }}
                        >
                            {" "}
                            <button onClick={() => navigate(-1)}>
                                <i className="fa-solid fa-chevron-left"></i>
                            </button>{" "}
                            Customer List
                        </h1>
                        <div className="practionar-request customerlist">
                            <div className="latest-order-box-parent">
                                <div className="fi-order-box">
                                    <ul className="order-list">
                                        <li>
                                            Patient Name
                                        </li>
                                        <li>
                                            DOB
                                        </li>
                                        <li>
                                            Email
                                        </li>
                                        <li>
                                            Height
                                        </li>
                                        <li>
                                            Weight
                                        </li>
                                        <li>
                                            Health Profile
                                        </li>
                                        <li>
                                            Test
                                        </li>
                                        <li>
                                            Action
                                        </li>
                                    </ul>
                                </div>
                                {isLoader ?
                                    <div className='text-center'>
                                        <CircularProgress style={{ color: '#4f6367' }} />
                                    </div>
                                    : null}
                                {displayClients.length > 0 ?
                                    displayClients.map((item, index) => (
                                        <div key={index} className="sec-order-box">
                                            <ul className="sec-order-list">
                                                <li className="underline text-truncate">
                                                    {`${item?.firstName ? nameTrim(item?.firstName) : ''}`}
                                                </li>
                                                <li className="text-truncate">
                                                    {item?.dob ? formatDate(item?.dob) : ''}
                                                </li>
                                                <li className="set-color-icn text-truncate">
                                                    {item?.email || ''}
                                                </li>
                                                <li className="set-color-icn">
                                                    {item?.height ? item?.height + " feets" : '-'}
                                                </li>

                                                <li className="set-color-icn">
                                                    {item?.weight ? item?.weight + " KG" : '-'}
                                                </li>

                                                <li>
                                                    <button onClick={() => handleNavigateHealthProfile(item)}>
                                                        <img className="health-icon-list" src={healthicon} alt="" />
                                                    </button>
                                                </li>

                                                <li>
                                                    <div className="admin-logout">
                                                        <button onClick={() => handleNavigateCustomerTest(item)}>View Test</button>
                                                    </div>
                                                </li>

                                                <li className="set-color-icn">
                                                    <button onClick={() => handleShow(item?.customerId)}>
                                                        <i className="fa-solid fa-trash"></i>
                                                    </button>
                                                </li>
                                            </ul>
                                        </div>
                                    ))
                                    :
                                    <p>No Client</p>
                                }
                            </div>
                            {/* Pagination start */}
                            <div className="d-flex justify-content-between align-items-end">
                                <div className="Pagination mt-4 ">
                                    <div className="nmbering d-flex gap-3">
                                        {Array.from({
                                            length: totalPages,
                                        }).map((_, index) => (
                                            <span
                                                key={index}
                                                className={
                                                    currentPage === index + 1
                                                        ? "active-pagination"
                                                        : "pginte-curser"
                                                }
                                                onClick={() => setCurrentPage(index + 1)}
                                            >
                                                {index + 1}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="linepag">
                                        <span></span>
                                    </div>
                                </div>
                                <div className="left-right-arrow-pag">
                                    <span
                                        className="p-3"
                                        onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
                                    >
                                        <i
                                            className="fa-solid fa-angle-left"
                                            style={{ cursor: "pointer" }}
                                        ></i>
                                    </span>
                                    <span
                                        onClick={() =>
                                            currentPage <
                                            totalPages &&
                                            setCurrentPage(currentPage + 1)
                                        }
                                    >
                                        <i
                                            className="fa-solid fa-angle-right"
                                            style={{ cursor: "pointer" }}
                                        ></i>
                                    </span>
                                </div>
                            </div>
                            {/* Pagination end */}
                        </div>
                    </section>
                </div>
            </div >
            {/* delete modal */}
            < Modal
                className="logoutmodal delet-modale"
                show={show}
                onHide={handleClose}
            >
                <Modal.Body>
                    <img src={deletimg} alt="" />
                    <h1>Are you sure you want to remove this customer's connection with the practitioner?</h1>
                </Modal.Body>
                <Modal.Footer>
                    <button onClick={handleClose}>
                        <span className='text-dark'>No</span>
                    </button>
                    <button onClick={deleteConnection}>
                        <span className='text-danger'>Yes</span>
                    </button>
                </Modal.Footer>
            </Modal >
            {/* delete modal */}
        </div >
    );
};

export default PractitionerCustomerList;