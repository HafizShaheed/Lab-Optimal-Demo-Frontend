import React, { useState, useEffect } from 'react'
import healthhubimg from "../assets/images/healthhubimg.png";
import recentlyblog1 from "../assets/images/recentlyblog1.png";
import recentlyblog2 from "../assets/images/recentlyblog2.png";
import recentlyblog3 from "../assets/images/recentlyblog3.png";
import recentlyblog4 from "../assets/images/recentlyblog4.png";
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios'
import formatDate, { encryptId } from "../assets/helpers/Helpers"

function HealthHubContent() {
  const navigate = useNavigate()
  const [latestBlogs, setLatestBlogs] = useState([])
  const [leftSideBlog, setLeftSideBlog] = useState({})
  // console.log("latestBlogs>>", latestBlogs)

  const handleNavigation = (blogId) => {
    console.log("in handleNavigation", blogId)
    let state = { blogId: encryptId(blogId) }
    console.log("in state", state)
    navigate(`/blog-details/${encryptId(blogId)}`);
  }

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/blogs/get-latest`);
        // console.log("latest res>>>", res);
        if (res?.status === 200) {
          setLatestBlogs(res?.data?.data)
          setLeftSideBlog(res?.data?.data[0])
        }
      } catch (error) {
        console.error("ERROR", error);
      }
    })();
  }, []);

  return (
    <div>
      <section className="sechealthhub1">
        <div className="container-1600">
          {/* <div className="healthsearch">
            <i className="fa-solid fa-magnifying-glass"></i>
            <input type="text" placeholder="Search by name" />
            
          </div> */}
          <div className="row">
            <div className="col-lg-8">
              <div className="healthhubblogleft">
                <img src={`${process.env.REACT_APP_BASE_URL}/user-images/${leftSideBlog?.featuredImagePath}`} alt="" />
                <h3>{leftSideBlog?.title}</h3>
                <p>{leftSideBlog?.authorName}</p>
                {/* <span>{formatDate(leftSideBlog?.createdAt)}</span> */}
                <span> {leftSideBlog?.createdAt ? formatDate(leftSideBlog?.createdAt) : ""}</span>

                <div className="d-flex justify-content-end">
                  {/* <Link onClick={() => { handleNavigation(leftSideBlog?.id) }} className="viewdemo viewtest"> <span>   Read More</span></Link> */}
                  <Link to={`/blog-details/${encryptId(leftSideBlog?.id)}`} className="viewdemo viewtest"> <span>   Read More</span></Link>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              {
                (Array.isArray(latestBlogs) && latestBlogs.length > 0)
                  ? latestBlogs.slice(1, 5).map((item) => {
                    return <div className="recentlyblog" onClick={() => { handleNavigation(item?.id) }}>
                      <img src={`${process.env.REACT_APP_BASE_URL}/user-images/${item?.featuredImagePath}`} alt="" />
                      <div className="recentlyblogcontent">
                        <h6>{item?.categories[0] ? item?.categories[0].name : ''}</h6>
                        {/* <h6>{leftSideBlog?.categories[0]}</h6> */}
                        <h3>{item?.title}</h3>
                      </div>
                    </div>

                  })
                  : ""
              }

              {/* <div className="recentlyblog">
                <img src={recentlyblog4} alt="" />
                <div className="recentlyblogcontent">
                  <h6>Nutrition</h6>
                  <h3>Soy: How a Good Food Got a Bad Reputation</h3>
                </div>
              </div> */}

            </div>
          </div>
        </div>
      </section >
    </div >
  );
}

export default HealthHubContent;
