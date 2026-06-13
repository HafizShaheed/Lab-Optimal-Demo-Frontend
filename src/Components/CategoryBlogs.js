import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios'
import { encryptId } from "../assets/helpers/Helpers"


const CategoryBlogs = ({ blogsToDisplay, currentPage }) => {
    console.log("blogsToDisplay>>>", blogsToDisplay)
    const navigate = useNavigate()
    const [blogsPerPage, setBlogsPerPage] = useState(9);


    const handleNavigation = (blogId) => {
        console.log("in handleNavigation", blogId)
        // navigate('/BlogsDetail', {
        //   // state: { blogDetails: blog }
        //   state: { blogId: encryptId((blog as { id: string }).id) }
        // });
        navigate(`/blog-details/${encryptId(blogId)}`)
    }

    const handleViewMore = () => {
        setBlogsPerPage(blogsPerPage + 3)
    }

    return (
        <div>
            <section className="fourth-sect">
                <h1>{currentPage}</h1>
                <div className="container-1600">
                    {
                        (Array.isArray(blogsToDisplay) && blogsToDisplay.length > 0)
                            ? <>
                                <div className="fourth-grid">
                                    {blogsToDisplay.slice(0, blogsPerPage).map((item) => {
                                        return <div className="fourth-box" key={item.id}>
                                            <div className="fourth-img">
                                                <img src={`${process.env.REACT_APP_BASE_URL}/user-images/${item.featuredImagePath}`} alt="" />
                                                <h5>{item?.title}</h5>
                                            </div>
                                            <div className="fourth-box-txt-inner-grid">
                                                <div className="left-inner-grid">
                                                    <h6>{item?.authorName} </h6>
                                                </div>

                                                <div className="right-inner-grid">
                                                    <button onClick={() => handleNavigation(item.id)} >Read More</button>
                                                </div>
                                            </div>
                                        </div>

                                    })}
                                </div>
                                {blogsToDisplay.length > blogsPerPage && <div class="d-flex justify-content-center viewmore-btn-healthhub">
                                    <button class="viewdemo viewtest" onClick={handleViewMore}>
                                        <span> View More
                                        </span>
                                    </button>
                                </div>}

                            </>

                            : <p className='text-center'> There are currently no blogs in this category. Please try visiting other categories.</p>
                    }


                </div>
            </section >

        </div >
    )
}

export default CategoryBlogs
