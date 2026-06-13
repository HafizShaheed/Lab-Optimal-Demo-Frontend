import React, {useState} from 'react'
import { Link } from 'react-router-dom';
import Accordion from "react-bootstrap/Accordion";

function FaQCom() {
  const [activeAccordionKey, setActiveAccordionKey] = useState(null);

  const handleAccordionToggle = (eventKey) => {
    setActiveAccordionKey(activeAccordionKey === eventKey ? null : eventKey);
  };
    return (
        <div>
            <section className="sechomefaq">
                <span className="circle-left">
                    <img src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/Faqleftimg.png" alt="" />
                </span>
                <span className="circle-right">
                    <img src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/Faqrightimg.png" alt="" />
                </span>
                <h1>FAQ’s</h1>
                <div className="container-1100 mb-cont-home">
                <Accordion activeKey={activeAccordionKey} onSelect={handleAccordionToggle} defaultActiveKey="0">
                    <div className="row">

                
                        <div className="col-lg-6 home-accord-sec">
                                          
                      <Accordion.Item eventKey="0">
                        <Accordion.Header className="home-faq-accord">
                        Why use Optima Stasis?
                        </Accordion.Header>
                        <Accordion.Body  className="accord-body">
                        Optima Stasis offers a comprehensive and convenient
                          solution for monitoring your health. By bringing the
                          lab to your doorstep, we make it effortless to track
                          your well-being through blood tests. Our cutting-edge
                          analysis compares your results to established
                          reference ranges, providing a clear understanding of
                          your levels. Whether it's for performance enhancement,
                          health maintenance, or a proactive lifestyle, Optima
                          Stasis is your partner in unlocking your full
                          potential.
                        </Accordion.Body>
                      </Accordion.Item>
                        </div>
                        <div className="col-lg-6 home-accord-sec">
                        <Accordion.Item eventKey="1">
                        <Accordion.Header className="home-faq-accord">
                        Is Optima Stasis safe to use?
                        </Accordion.Header>
                        <Accordion.Body className="accord-body">
                        Absolutely, safety is our priority at Optima Stasis.
                          We adhere to stringent guidelines and industry
                          standards to ensure the utmost safety and
                          confidentiality of your data and samples. Our
                          certified professionals handle the collection,
                          transportation, and analysis of your samples with the
                          highest level of care. Additionally, we utilise secure
                          technology and encryption protocols to safeguard your
                          information throughout the process. Rest assured, your
                          privacy and well-being are our top concerns.
                        </Accordion.Body>
                      </Accordion.Item>
                        </div>
                        {/* <div className="col-lg-6">
                            <Link to="/Faqs">
                                <div className="homefaq">
                                    <h2>Is Optima safe to use?</h2>
                                </div>
                            </Link>
                        </div> */}
                        <div className="col-lg-6 home-accord-sec">
                        <Accordion.Item eventKey="2">
                        <Accordion.Header className="home-faq-accord">
                        Why should I trust Optima?                        </Accordion.Header>
                        <Accordion.Body className="accord-body">
                        Our team's expertise guarantees accurate results,
                          meeting industry standards. Your data's privacy is
                          paramount, safeguarded from collection to analysis. We
                          maintain transparency in our processes and offer
                          understandable results. Your health is our focal
                          point, and our proven track record reflects our
                          commitment to your well-being.
                        </Accordion.Body>
                      </Accordion.Item>
                        </div>
                        <div className="col-lg-6 home-accord-sec">
                        <Accordion.Item eventKey="3">
                        <Accordion.Header className="home-faq-accord">
                        How secure is my data?
                              </Accordion.Header>
                        <Accordion.Body className="accord-body">
                        Your data's security aligns with the Australian Health
                          Government standards. We employ encryption, secure
                          data storage, and stringent access controls. Our
                          practices adhere to privacy regulations, including
                          GDPR, and we conduct regular security audits.
                          Additionally, our user authentication, data backup,
                          and payment processing follow industry best practices.
                          collection centre.
                        </Accordion.Body>
                      </Accordion.Item>
                        </div>
                    </div>
                    </Accordion>
                    {/* <div className="Faqbtn">
                        <Link to="/Faqs">
                            Go to FAQ&lsquo;s page<i className="fa-solid fa-arrow-right"></i>
                        </Link>
                    </div> */}
                               <div  className="d-flex justify-content-center mt-4">
                            <Link to="/Faqs" className="viewdemo viewtest">
                             
                                <span className="">  Go to FAQs page</span>
                            </Link>
                            </div>

                </div>
            </section>
        </div>
    )
}

export default FaQCom
