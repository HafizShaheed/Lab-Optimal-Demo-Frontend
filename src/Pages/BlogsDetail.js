import React, { useEffect, useState } from "react";
import Footer from "../Components/Footer/Footer";
import Header from "../Components/Header/Header";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import healthhubimg from "../assets/images/healthhubimg.png";
import RelatedArticles from "../Components/RelatedArticles";
import mask63 from "../assets/images/mask63.png";
import authorimg from "../assets/images/authorimg.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import formatDate, { decryptId } from "../assets/helpers/Helpers"
import axios from 'axios'


const ProductDetail = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const params = useParams()
  const { blogId } = params
  const [blogDetails, setBlogDetails] = useState({});
  // console.log("params>>>", params)

  const getBlogDetails = async (id) => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/blogs/get-blog/${id}`);
      // console.log("get blog res>>>", res);
      if (res?.status === 200) {
        setBlogDetails(res?.data?.blogPost)
        getRelatedBlogs(res?.data?.blogPost?.categories)
      }
      else {
        navigate('/HealthHub')
      }
    } catch (error) {
      console.error("ERROR", error);
      navigate('/HealthHub')

    }
  }

  const getRelatedBlogs = async (categories) => {
    try {
      let categoryArray = categories.map(item => item.name)
      // console.log("categoryArray>>>", categoryArray);
      const res = await axios.post(`${process.env.REACT_APP_BASE_URL}/blogs/get-latest-by-categories`, { categoryArray });
      // console.log("getRelatedBlogs res>>>", res);

      // if (res?.status === 200) {
      //   setBlogDetails(res?.data?.blogPost)
      // }
      // else {
      //   navigate('/HealthHub')
      // }
    } catch (error) {
      console.error("ERROR", error);
      // navigate('/HealthHub')

    }
  }

  useEffect(() => {
    if (blogId) {
      const decryptedId = decryptId(blogId)
      getBlogDetails(decryptedId)
    } else {
      navigate('/HealthHub')
    }
  }, [params])


  return (
    <div className="about-innerpages Healthhb">
      <Header />

      {/* <section className="innerbanner ">
       
        <div className="container-1600">
          <div className="row ">
            <div className="col-lg-12">
              <div className="innerbannercontent">
                <h1 className="blue-white">Post About Performance</h1>

                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed{" "}
                  <br />
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  <br />
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  <br />
                  laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  <br />
                  irure dolor in reprehenderit in voluptate
                </p>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <section className="prodetialsec">
        <div className="container-1600">
          <div className="row blogdetailsrow">
            <div className="col-lg-12">
              <div className="blogdetailinner">
                <h2 className="text-center mb-4">
                  {blogDetails?.title}
                </h2>
                {/* <span>By April Dupee, MS, RDN, LDN, February 2, 2023</span> */}
                <img src={`${process.env.REACT_APP_BASE_URL}/user-images/${blogDetails?.featuredImagePath}`} alt="" />
                {/* <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                  cupidatat non proident, sunt in culpa qui officia deserunt
                  mollit anim id est laborum.
                </p> */}
              </div>
            </div>

            <div className="col-lg-12">
              <div dangerouslySetInnerHTML={{ __html: blogDetails?.content }} className="blogdetailinner">

              </div>


              {/* <div className="blogdetailinner">
                <h2 style={{ textAlign: "left" }} className="mt-4">
                  How much can you expect your <br />
                  cholesterol to lower from eating oats?
                </h2>

                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Turpis massa sed elementum tempus egestas. Enim diam vulputate
                  ut pharetra sit. Et leo duis ut diam quam nulla. Non tellus
                  orci ac auctor. Quisque sagittis purus sit amet volutpat
                  consequat mauris. Sapien nec sagittis aliquam malesuada
                  bibendum arcu. Ultrices neque ornare aenean euismod elementum
                  nisi quis eleifend quam. Volutpat maecenas volutpat blandit
                  aliquam etiam erat. Quisque non tellus orci ac auctor augue
                  mauris augue. At volutpat diam ut venenatis tellus in. Arcu
                  risus quis varius quam. Fermentum et sollicitudin ac orci
                  phasellus egestas tellus rutrum. Tortor aliquam nulla facilisi
                  cras fermentum odio. Diam volutpat commodo sed egestas
                  egestas. Donec ultrices tincidunt arcu non sodales neque
                  sodales ut. Lacus laoreet non curabitur gravida arcu ac tortor
                  dignissim. Vulputate odio ut enim blandit volutpat. Sed turpis
                  tincidunt id aliquet risus feugiat in ante metus.Lorem ipsum
                  dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                  tempor incididunt ut labore et dolore magna aliqua. Turpis
                  massa sed elementum tempus egestas. Enim diam vulputate ut
                  pharetra sit. Et leo duis ut diam quam nulla. Non tellus orci
                  ac auctor. Quisque sagittis purus sit amet volutpat consequat
                  mauris. Sapien nec sagittis aliquam malesuada bibendum arcu.
                  Ultrices neque ornare aenean euismod elementum nisi quis
                  eleifend quam. Volutpat maecenas volutpat blandit aliquam
                  etiam erat. Quisque non tellus orci ac auctor augue mauris
                  augue. At volutpat diam ut venenatis tellus in. Arcu risus
                  quis varius quam. Fermentum et sollicitudin ac orci phasellus
                  egestas tellus rutrum. Tortor aliquam nulla facilisi cras
                  fermentum odio. Diam volutpat commodo sed egestas egestas.
                  Donec ultrices tincidunt arcu non sodales neque sodales ut.
                  Lacus laoreet non curabitur gravida arcu ac tortor dignissim.
                  Vulputate odio ut enim blandit volutpat. Sed turpis tincidunt
                  id aliquet risus feugiat in ante metus.
                </p>
              </div> */}

              <div className="autho-info mt-4">
                <img src={`${process.env.REACT_APP_BASE_URL}/user-images/${blogDetails?.authorImagePath}`} alt="" />
                <span>
                  <h6 >  {blogDetails?.authorName}</h6>
                  <p>
                    {blogDetails?.authorDescription}
                    <br /> <br />
                    <span>Published on:  {blogDetails?.createdAt ? formatDate(blogDetails?.createdAt) : ""}</span>
                  </p>

                </span>

              </div>
            </div>
          </div>
        </div>
      </section>
      {blogDetails?.categories &&
        <RelatedArticles blogCategories={blogDetails?.categories} blogId={blogDetails?.id} />
      }
      <section className="five-sect">
        <span className="left-ban-img">
          <img src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/bannerhomeleftimg.png" alt="" />
        </span>
        <div className="container">
          <div className="five-grid">
            <div className="five-grid-txt five-text-grid-2">
              <h1>Schedule a Virtual or Presential appointment today</h1>

              <div className="d-flex mb-4 ">
                <Link to="/Products" className="viewdemo viewtest">
                  {" "}
                  <span>Book a Test</span>
                </Link>
              </div>
            </div>
            <div className="five-grid-img">
              <img src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/blogdetailimg.png" alt="" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductDetail;
