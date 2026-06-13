import React, { useEffect, useState } from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { CircularProgress } from '@mui/material';
import { encryptId, getCookie } from '../../assets/helpers/Helpers';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import axios from 'axios';

function RelatedArticle() {
    const location = useLocation();
    let { bioId } = location.state || { bioId: null };
    const token = getCookie();
    const navigate = useNavigate();
    let settings1 = {
        dots: true,
        infinite: false,
        autoplay: false,
        autoplaySpeed: 2500,
        Speed: 2500,
        slidesToShow: 3,
        slidesToScroll: 1,
        initialSlide: 0,

        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: false,
                    dots: true,
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    initialSlide: 2,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
    };
    let config = {
        headers: {
            Authorization: `${token}`,
            "Content-Type": "application/json",
        },
    };

    const [isLoader, setIsLoader] = useState(false);
    const [relatedBlogs, setRelatedBlogs] = useState([]);

    useEffect(() => {
        if (token) {
            if (bioId) {
                (async () => {
                    setIsLoader(true);
                    try {
                        const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/blogs/get-blog-by-biomarker/${bioId}`, config);
                        setRelatedBlogs(res?.data);
                    } catch (error) {
                        console.error("ERROR", error);
                    }
                    setIsLoader(false);
                })();
            }
        }
        else {
            navigate('/login');
        }
    }, [bioId]);
    return (
        <div className="result-graph-mean ">
            <div className="result-graph-cust">
                <h3 className="my-4">Related Articles</h3>
            </div>
            {isLoader &&
                <div className='text-center'>
                    <CircularProgress style={{ color: '#4f6367' }} />
                </div>
            }
            <div className="under-graph">
                <div className="">
                    <Slider {...settings1}>
                        {relatedBlogs && relatedBlogs.length > 0 ?
                            relatedBlogs.map((item, index) => (
                                <div key={index} className="fourth-box">
                                    <div className="fourth-img">
                                        <img
                                            src={`${process.env.REACT_APP_BASE_URL}/user-images/${item?.blog?.featuredImagePath}`}
                                            alt=""
                                            style={{ width: "90%" }}
                                        />
                                        <h5>{item?.blog?.title}</h5>
                                    </div>
                                    <div className="fourth-box-txt-inner-grid">
                                        <div className="left-inner-grid">
                                            <h6>{item?.blog?.authorName}</h6>
                                        </div>
                                    </div>
                                    <div className="right-inner-grid mt-2">
                                        <Link
                                            to={`/blog-details/${encryptId(item?.blogId)}`}
                                            class="biomarkeraddbtn blue text-white"
                                            style={{ marginLeft: "32px" }}
                                        >
                                            Read More
                                        </Link>
                                    </div>
                                </div>
                            ))
                            :
                            <p>No Related Article</p>
                        }
                    </Slider>
                </div>
            </div>
        </div>
    );
};

export default RelatedArticle;