import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from "react-router-dom";
import mask63 from "../assets/images/mask63.png";
import axios from 'axios'
import { encryptId } from "../assets/helpers/Helpers"

interface ProductDetailProp {
  newCurrentPage?: string;
}

const PopularBlogs: React.FC<ProductDetailProp> = ({ newCurrentPage }) => {

  const navigate = useNavigate()
  const [allPopularBlogs, setAllPopularBlogs] = useState<any[]>([])
  // console.log("allPopularBlogs>>", allPopularBlogs)

  const handleNavigation = (blog: object) => {
    console.log("in handleNavigation", blog)
    // navigate('/BlogsDetail', {
    //   // state: { blogDetails: blog }
    //   state: { blogId: encryptId((blog as { id: string }).id) }
    // });
    navigate(`/blog-details/${encryptId((blog as { id: string }).id)}`)
  }

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/blogs/get-popular`);
        // console.log("popular res>>>", res);
        if (res?.status === 200) {
          setAllPopularBlogs(res?.data?.popularBlogs)
        }
      } catch (error) {
        console.error("ERROR", error);
      }
    })();

  }, []);


  return (
    <div>
      <section className="fourth-sect">
        <h1>Popular Blogs</h1>
        <div className="container-1600">



          <div className="fourth-grid">
            {
              (Array.isArray(allPopularBlogs) && allPopularBlogs.length > 0)
                ? allPopularBlogs.slice(0, 6).map((item) => {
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
                        <button onClick={() => handleNavigation(item)} >Read More</button>
                      </div>
                    </div>
                  </div>

                })
                : ""
            }



            {/* <div className="fourth-box">
              <div className="fourth-img">
                <img src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/blogbox1.png" alt="" />
                <h5>Are Australians really getting <br />
                  healthier?</h5>
              </div>
              <div className="fourth-box-txt-inner-grid">
                <div className="left-inner-grid">
                  <h6>Amelia Thornycroft (BMedSci)</h6>
                </div>
                <div className="right-inner-grid">
                  <button onClick={() => handleNavigation("/BlogsDetail")} >Read More</button>
                </div>
              </div>
            </div> */}

          </div>
        </div>
      </section>

    </div>
  )
}

export default PopularBlogs
