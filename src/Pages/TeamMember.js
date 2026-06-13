import React, {useState} from "react";
import Header from "../Components/Header/Header";
import { Link } from "react-router-dom";
import Footer from "../Components/Footer/Footer";
import bannerhomeleftimg from "../assets/images/bannerhomeleftimg.png";
import team1 from "../assets/images/team1.png";
import team2 from "../assets/images/team2.png";
import team3 from "../assets/images/team3.png";
import team4 from "../assets/images/team4.png";
import team5 from "../assets/images/team5.png";
import team6 from "../assets/images/team6.png";
import HowWork from "../Components/HowWork";
function TeamMember() {

  const [faqOpen,SetFaqOpen] =useState(false)
  const handleOpen =()=>{
    SetFaqOpen(true)
        // document.getElementById('yourElementId').style.display = 'none';

  }
  const handleFaqClose =()=>{
    SetFaqOpen(false)
  }

  return (
    <div className="about-innerpages">
        <div className="askquestion">
        <button className="ask-question-btn" onClick={handleOpen}>
          <Link>Ask a Question</Link>
        </button>
        {faqOpen && (
          <div className="banner-faq-form banner-faq-form-2">
            <form action="">
              <div className="quest-main">
                <h2>Make Your Question</h2>
                <button onClick={handleFaqClose}>
                  {" "}
                  <i class="fa-solid fa-circle-xmark"></i>
                </button>
              </div>
              <div>
                <input type="text" placeholder="Name" />
                <input type="text" placeholder="Email" />
                <textarea name=" " placeholder="Type your query"></textarea>
                <Link to="">Submit</Link>
              </div>
            </form>
          </div>
        )}
      </div>
      <Header />

      <section className="innerbanner ">
        <span className="left-ban-img left-ban-img-ourteam">
          <img src={bannerhomeleftimg} alt="" />
        </span>
        <div className="container-1600 outeam-mob-cont">
          <div className="row ">
            <div className="col-lg-12">
              <div className="innerbannercontent">
                <h1>Work With Us</h1>
              </div>
              <div className="btns-optima">
                <div>
                  {/* <Link to="/TeamMember">Our Team</Link> */}
                  <div className="">
                <Link to="/TeamMember"  className="viewdemo viewtest"> <span>Our Team</span></Link>
              </div>
                </div>
                
                <div>
                  {/* <Link to="/Corporate" >
                    Corporate
                  </Link> */}
                     <div className="">
                <Link to="/Corporate"  className="viewdemo viewtest"> <span>Corporate</span></Link>
              </div>
                </div>
                <div>
                  {/* <Link to="/Affiliate">Affiliate </Link> */}
                  <div className="">
                <Link to="/Affiliate"  className="viewdemo viewtest"> <span>Affiliate</span></Link>
              </div>
                </div>

                <div>
                  {/* <Link to="/Affiliate" className="active">Practitioner </Link> */}
                  <div className="">
                <Link to="/Practitioner"  className="viewdemo viewtest"> <span>Practitioner</span></Link>
              </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="teamsec">
        <div className="container-1600">
          <div className="row cus-ourteam">
            <div className="col-lg-6">
              <div className="ourteam">
                <span>
                  {" "}
                  <img src={team1} alt="" />{" "}
                </span>
                <div className="teamname">
                  <span>
                    {" "}
                    <h5>
                    Dr Freda  <span> Steyn</span>
                    </h5>
                  </span>
                  <p>
                  MBCH, MMed FamMed, <br /> Mmed Diag Rad,  FRANZCR
                  </p>
                </div>
              </div>

              <div className="ourteam">
                <span>
                  {" "}
                  <img src={team3} alt="" />{" "}
                </span>
                <div className="teamname">
                  <span>
                    {" "}
                    <h5>
                    Joseph <span> Ford</span>
                    </h5>
                  </span>
                  <p>
                  BBSC
                  </p>
                </div>
              </div>

              <div className="ourteam ourteam-calvert">
                <span>
                  {" "}
                  <img src={team5} alt="" />{" "}
                </span>
                <div className="teamname">
                  <span>
                    {" "}
                    <h5>
                       Joaume  <span> Calvert Lane</span>
                    </h5>
                  </span>
                  <p>
                  BBSC
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="ourteam">
                <span>
                  {" "}
                  <img src={team2} alt="" />{" "}
                </span>
                <div className="teamname">
                  <span>
                    {" "}
                    <h5>
                      Bailey   <span> Ralston</span>
                    </h5>
                  </span>
                  <p>
                  BBSC
                  </p>
                </div>
              </div>

              <div className="ourteam">
                <span>
                  {" "}
                  <img src={team4} alt="" />{" "}
                </span>
                <div className="teamname">
                  <span>
                    {" "}
                    <h5>
                    Rocco  <span> Steyn</span>
                    </h5>
                  </span>
                  <p>
                  BBSC, MPH
                  </p>
                </div>
              </div>

              <div className="ourteam">
                <span>
                  {" "}
                  <img src={team6} alt="" />{" "}
                </span>
                <div className="teamname">
                  <span>
                    {" "}
                    <h5>
                      Dr. Hudson <span> Wood</span>
                    </h5>
                  </span>
                  <p>
                    Lorem ipsum dolor sit <br /> amet, consectetur
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HowWork />

      <Footer />
    </div>
  );
}

export default TeamMember;
