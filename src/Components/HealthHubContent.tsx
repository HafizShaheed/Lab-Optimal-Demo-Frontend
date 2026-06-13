import React from "react";
import healthhubimg from "../assets/images/healthhubimg.png";
import recentlyblog1 from "../assets/images/recentlyblog1.png";
import recentlyblog2 from "../assets/images/recentlyblog2.png";
import recentlyblog3 from "../assets/images/recentlyblog3.png";
import recentlyblog4 from "../assets/images/recentlyblog4.png";
import { Link } from "react-router-dom";

function HealthHubContent() {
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
                <img src={healthhubimg} alt="" />
                <h3>Does Eating Oatmeal Lower Cholesterol?</h3>
                <p>Amelia Thornycroft (BMedSci)</p>
                <span>17 May 2017</span>
                <Link className="btn how-btn" to="/Products">
                  Read More
                </Link>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="recentlyblog">
                <img src={recentlyblog1} alt="" />
                <div className="recentlyblogcontent">
                  <h6>Nutrition</h6>
                  <h3>Soy: How a Good Food Got a Bad Reputation</h3>
                </div>
              </div>

              <div className="recentlyblog">
                <img src={recentlyblog2} alt="" />
                <div className="recentlyblogcontent">
                  <h6>Nutrition</h6>
                  <h3>Soy: How a Good Food Got a Bad Reputation</h3>
                </div>
              </div>

              <div className="recentlyblog">
                <img src={recentlyblog3} alt="" />
                <div className="recentlyblogcontent">
                  <h6>Nutrition</h6>
                  <h3>Soy: How a Good Food Got a Bad Reputation</h3>
                </div>
              </div>

              <div className="recentlyblog">
                <img src={recentlyblog4} alt="" />
                <div className="recentlyblogcontent">
                  <h6>Nutrition</h6>
                  <h3>Soy: How a Good Food Got a Bad Reputation</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HealthHubContent;
