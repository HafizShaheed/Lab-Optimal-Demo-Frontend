import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import { encryptId, getCookie } from '../assets/helpers/Helpers';
import axios from 'axios';

const RelatedArticles = ({ blogCategories, blogId }) => {
  const navigate = useNavigate();
  const token = getCookie();
  let config = {
    headers: {
      Authorization: `${token}`,
      "Content-Type": "application/json",
    },
  };

  const [category, setCategory] = useState(false);
  const [relatedBlogs, setRelatedBlogs] = useState(false);

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    Responsive: [

    ]
  };

  if (window.innerWidth < 767) {
    settings.slidesToShow = 1; // Change the number of slides to show
  };

  const handleNavigate = (id) => {
    navigate(`/blog-details/${encryptId(id)}`);
  }

  useEffect(() => {
    let data = blogCategories.map(v => v.name);
    setCategory(data);
  }, [blogCategories]);

  useEffect(() => {
    if (token) {
      if (category) {
        (async () => {
          try {
            const response = await axios.post(`${process.env.REACT_APP_BASE_URL}/blogs/get-latest-by-categories`, {
              categoryArray: category
            },
              config);
            let data = response?.data?.latestBlogs;
            setRelatedBlogs(data.filter(v => v.id !== blogId));
          }
          catch (err) {
            console.error("ERROR", err)
          }
        }
        )();
      }
    }
    else {
      navigate('/login');
    }
  }, [category]);

  return (
    <div>
      <section className="fourth-sect">
        <h1>Related Articles</h1>
        <div className="container-1600">



          <div className="fourth-grid Relatedarticles">
            <Slider {...settings}>
              {relatedBlogs && relatedBlogs.length > 0
                ?
                relatedBlogs.slice(0, 5).map((item, index) => (
                  <div key={index} className="fourth-box">
                    <div className="fourth-img">
                      <img src={`${process.env.REACT_APP_BASE_URL}/user-images/${item?.featuredImagePath}`} alt={item?.title} />
                      <h5>{item?.title}</h5>
                    </div>
                    <div className="fourth-box-txt-inner-grid">
                      <div className="left-inner-grid">
                        <h6>{item?.authorName}</h6>
                      </div>
                      <div className="right-inner-grid">
                        <button onClick={() => handleNavigate(item?.id)}>Read More</button>
                      </div>
                    </div>
                  </div>
                ))
                :
                <p>No Related Article</p>
              }
            </Slider>
          </div>
        </div>
      </section>

    </div>
  )
}

export default RelatedArticles
