import React from "react";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import faqinnerplus from "../assets/images/faqinnerplus.png";
import bannerhomeleftimg from "../assets/images/bannerhomeleftimg.png";
import { Link } from "react-router-dom";
import Accordion from "react-bootstrap/Accordion";
function Faqs() {
  return (
    <div>
      <Header />
      <section className="secbanner FaqSec">
        <span className="left-ban-img">
          <img src={bannerhomeleftimg} alt="" />
        </span>
        <div className="container-1600">
          <div className="row ">
            <div className="col-lg-4 m-auto">
              <div className="bannercontent">
                <h1>
                  FAQs <br />
                  and Support
                </h1>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="banner-faq-form">
                <form action="">
                  <h2>Ask your question</h2>
                  <div>
                    <input type="text" placeholder="Name" />
                    <input type="text" placeholder="Email" />
                    <textarea name=" " placeholder="Type your query"></textarea>
                    <Link to="">Submit</Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="FaqSecone">
        <div className="container-1600">
          <div className="row">
            <div className="col-lg-4">
              <h2>FAQs</h2>
              <div className="faqtab">
                <h3>Frequently Asked Questions:</h3>
                <ul className="nav nav-tabs" id="myTab" role="tablist">
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link active"
                      id="home-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#home"
                      type="button"
                      role="tab"
                      aria-controls="home"
                      aria-selected="true"
                    >
                      <img src={faqinnerplus} alt="" />
                      Before You Buy
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="profile-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#profile"
                      type="button"
                      role="tab"
                      aria-controls="profile"
                      aria-selected="false"
                    >
                      {" "}
                      <img src={faqinnerplus} alt="" />
                      Choosing & Placing Orders
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="contact-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#contact"
                      type="button"
                      role="tab"
                      aria-controls="contact"
                      aria-selected="false"
                    >
                      {" "}
                      <img src={faqinnerplus} alt="" />
                      Preparing & Collecting 
                    </button>
                  </li>

                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="tab4-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#tab4"
                      type="button"
                      role="tab"
                      aria-controls="tab4"
                      aria-selected="false"
                    >
                      {" "}
                      <img src={faqinnerplus} alt="" />
                      Results
                    </button>
                  </li>

                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="tab5-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#tab5"
                      type="button"
                      role="tab"
                      aria-controls="tab5"
                      aria-selected="false"
                    >
                      {" "}
                      <img src={faqinnerplus} alt="" />
                      Using Optima Stasis
                    </button>
                  </li>

                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="tab6-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#tab6"
                      type="button"
                      role="tab"
                      aria-controls="tab6"
                      aria-selected="false"
                    >
                      {" "}
                      <img src={faqinnerplus} alt="" />
                      Account & Profile
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="tab7-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#tab7"
                      type="button"
                      role="tab"
                      aria-controls="tab7"
                      aria-selected="false"
                    >
                      {" "}
                      <img src={faqinnerplus} alt="" />
                      Science
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="tab8-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#tab8"
                      type="button"
                      role="tab"
                      aria-controls="tab8"
                      aria-selected="false"
                    >
                      {" "}
                      <img src={faqinnerplus} alt="" />
                      Business 
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-8">
              <div className="tab-content" id="myTabContent">
                <div
                  className="tab-pane fade show active"
                  id="home"
                  role="tabpanel"
                  aria-labelledby="home-tab"
                >
                  <div className="faqtabcontent">
                    <Accordion defaultActiveKey="0">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                        What is Optima Stasis?
                        </Accordion.Header>
                        <Accordion.Body>
                        Optima Stasis is an innovative online pathology health hub that offers a comprehensive range of health screening and blood testing services. It serves as a centralised platform where individuals can conveniently access various health tests to monitor their well-being and track their health over time. Optima Stasis is designed to empower users to take proactive steps towards optimising their health by providing accurate and reliable test results. Additionally, it offers personalised insights and recommendations based on the test outcomes, helping users make informed decisions about their health and well-being. With accredited doctors and adherence to Australian pathology standards, Optima Stasis ensures the highest quality of service and reliability in its offerings.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="1">
                        <Accordion.Header>
                        What makes Optima Stasis different from just a traditional blood test from a doctor?
                        </Accordion.Header>
                        <Accordion.Body>
                        Optima Stasis combines your lifestyle habits and markers to create a personalised plan for you to take charge of your life. Whether you are wanting to lower your risk of diseases or optimise your body for performance, we clear pictures of your health and use science backed data to give you insights for improvement. 
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="2">
                        <Accordion.Header>
                        What problem are you solving with Optima stasis?                         </Accordion.Header>
                        <Accordion.Body>
                        We are trying to give our customers the chance to understand what's going on inside their body. It’s always been difficult to see what is happening in your body. We help those that want to understand their body by tracking and giving access to health data. 
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="3">
                        <Accordion.Header>
                        Are the tests offered on your platform reliable and accurate?
                        </Accordion.Header>
                        <Accordion.Body>
                        Yes, the tests offered on our platform are highly reliable and accurate. Our online pathology platform is supported by accredited doctors and adheres to Australian pathology standards, ensuring the utmost accuracy and reliability of our test results.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="4">
                        <Accordion.Header>
                        Can I buy a test for someone else?                        </Accordion.Header>
                        <Accordion.Body>
                        We understand that there are occasions when you may wish to purchase a test for someone else. However, to ensure the utmost security and accuracy in personalising their profile and managing their health data, direct purchasing for another individual isn't feasible. Instead, we offer the simplest solution: acquiring one of our gift cards. These cards remain valid for 12 months and are conveniently available for purchase here. If you've accidentally procured a test for someone else through your account or need to place an order on behalf of another person, please contact us immediately. We can swiftly assign the test to the correct individual upon your notification.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="5">
                        <Accordion.Header>
                        How does the service work?                       </Accordion.Header>
                        <Accordion.Body>
                        Optimastasis simplifies health screening and monitoring by offering a wide range of tests tailored to individual health concerns. Users select tests online, provide samples at a variety of designated centres, and receive secure results with detailed interpretations via the platform. Personalised insights and recommendations guide users towards lifestyle adjustments or further medical consultations. With the option for continuous monitoring and reminders, Optimastasis empowers individuals to proactively manage their health conveniently and confidently.                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="6">
                        <Accordion.Header>
                        I don't live in Australia. Can I take an Optima Stasis test?                        </Accordion.Header>
                        <Accordion.Body>
                        Our services are exclusively available within Australia. Regrettably, at present, we do not extend our testing services beyond the borders of Australia.                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="7">
                        <Accordion.Header>
                        How old do I have to be?                        </Accordion.Header>
                        <Accordion.Body>
                        Optima Stasis is exclusively available for individuals aged 18 years and older.                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="8">
                        <Accordion.Header>
                        Can Optima Stasis replace a GP?                        </Accordion.Header>
                        <Accordion.Body>
                        Optima Stasis does not substitute advice from your regular healthcare providers. Our service is crafted to complement the care provided by your GP or other allied health professionals, rather than serving as a replacement                       </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="9">
                        <Accordion.Header>
                        I am not an Australian resident, can I buy a blood test?                        </Accordion.Header>
                        <Accordion.Body>
                        Absolutely! Our services cater to both residents and non-residents who can conveniently access one of our designated collection centres in Australia.                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="10">
                        <Accordion.Header>
                        Can I get a Medicare rebate from my blood test?                        </Accordion.Header>
                        <Accordion.Body>
                        Unfortunately, this is a private service and does not qualify for a Medicare rebate.                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="11">
                        <Accordion.Header>
                        Would my health insurance cover these tests?                        </Accordion.Header>
                        <Accordion.Body>
                        Unfortunately, functional pathology services in Australia do not qualify for private health insurance rebates.                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="12">
                        <Accordion.Header>
                        Why not just go to a GP for free tests?                        </Accordion.Header>
                        <Accordion.Body>
                        Optima Stasis offers an alternative option for health screenings, providing convenient access to a wide range of tests tailored to individual needs. While some tests may be available through GP visits, Medicare-funded blood tests typically require meeting specific health criteria. Optimastasis complements traditional healthcare services by offering personalised insights and recommendations, empowering individuals to proactively manage their health with ease. Additionally, Optima Stasis puts more autonomy in the hands of the patient, allowing them to access their data at any point, rather than solely relying on the data held in the archives of their GP                       </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="13">
                        <Accordion.Header>
                        Do the tests have a validity period?                        </Accordion.Header>
                        <Accordion.Body>
                        Pathology forms remain valid for six months from the date of purchase. Should you require an extension, feel free to reach out to us.</Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="14">
                        <Accordion.Header>
                        Will you divulge my information to third parties?                    </Accordion.Header>
                        <Accordion.Body>
                        We adhere to the Australian Privacy Principles (APP) and employ state-of-the-art encryption technologies to safeguard your information. Our utmost priority is protecting your personal data. Rest assured, we only share your data with our medical professionals who review your results within our secure platform. For further details, please refer to our privacy policy.                       </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="15">
                        <Accordion.Header>
                        Can I complete a test while breastfeeding?                        </Accordion.Header>
                        <Accordion.Body>
                        Absolutely! Feel free to disclose any relevant information in your health profile. For instance, if you are pregnant or breastfeeding, as this could influence the interpretation of your blood test results         </Accordion.Body>
                      </Accordion.Item>
                    </Accordion>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="profile"
                  role="tabpanel"
                  aria-labelledby="profile-tab"
                >
                  <div className="faqtabcontent">
                    <Accordion defaultActiveKey="0">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                        I need help choosing a test.
                        </Accordion.Header>
                        <Accordion.Body>
                          
If you need help choosing a test, you can either email us directly for assistance or take our quiz at this link to receive personalised recommendations.

                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="1">
                        <Accordion.Header>
                          Do I need to stop taking my medications or supplements
                          before my blood test?
                        </Accordion.Header>
                        <Accordion.Body>
                          For some of our blood tests you will need to fast.
                          Please follow the test instructions at the bottom of
                          the relevant health check page before visiting the
                          collection centre.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="2">
                        <Accordion.Header>
                        Still unsure after completing our find your test quiz on what test to choose?
                        </Accordion.Header>
                        <Accordion.Body>
                        Absolutely! Reach out to us with details regarding your health concerns or goals, and our team of qualified medical professionals will provide personalised advice on the most suitable tests for you.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="3">
                        <Accordion.Header>
                        I need a custom test. Can I design my own?
                        </Accordion.Header>
                        <Accordion.Body>
                           Of course! Feel free to get in touch with us, specifying the tests you're interested in, and we'll furnish you with a personalised quote. Alternatively, you can use our custom test builder link here.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="4">
                        <Accordion.Header>
                        I want to add more biomarkers to an existing product.
                        </Accordion.Header>
                        <Accordion.Body>
                        Absolutely! Get in touch with us, providing information about the tests you wish to include, and we'll promptly respond with a tailored quote for you.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="5">
                        <Accordion.Header>
                        Are there any additional costs when purchasing a test?
                        </Accordion.Header>
                        <Accordion.Body>
                        No hidden costs here! The price listed on our website is all-inclusive, covering the total cost of our tests. Additionally, there are no GST charges applicable for our services.                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="6">
                        <Accordion.Header>
                        Can I modify or cancel my order after it has been placed?
                        </Accordion.Header>
                        <Accordion.Body>
                        You can cancel or modify your orders within 30 days of placing an order. If you would like to modify your order please email us at <a href="mailto:info@optimastasis.com.au"> info@optimastasis.com.au </a> and we will try our best to accommodate your needs. If you would like to cancel your order please read through our terms & conditions <u>(LINK)</u> to see if you have not voided our refund policy. Then email <a href="mailto:info@optimastasis.com.au"> info@optimastasis.com.au </a> to get your refund. 
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="7">
                        <Accordion.Header>
                        Do you offer any discounts or promotions for bulk orders or specific tests? 
                        </Accordion.Header>
                        <Accordion.Body>
                        We regularly have specials on offer which can be seen online, specific to each test. We also do bulk order discounts for teams or corporate testing which requires a large purchase of tests.                         </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="8">
                        <Accordion.Header>
                        What is the ordering process like, and how do I pay for the tests?
                        </Accordion.Header>
                        <Accordion.Body>
                        The ordering process is quite simple. Once you’ve found a test you would like to try you simply create an account and purchase a test. The referral forms or test kit will then be sent to you with instructions to complete. Tests are paid for online via credit or debit cards.                         </Accordion.Body>
                      </Accordion.Item>
                      
                    </Accordion>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="contact"
                  role="tabpanel"
                  aria-labelledby="contact-tab"
                >
                  <div className="faqtabcontent">
                    <Accordion defaultActiveKey="0">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                        Are there specific instructions for collecting samples?
                        </Accordion.Header>
                        <Accordion.Body>
                        Instructions are specific for each product as they will vary depending on what test you have purchased. Instructions will be included with each product, giving you advice on when and how to collect your sample for the best results. 
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="1">
                        <Accordion.Header>
                        Should I take a test if I'm feeling unwell?
                        </Accordion.Header>
                        <Accordion.Body>
                        If you're feeling unwell, it's advisable to postpone your test until you're in better health. Illnesses like colds and flu can influence your blood test outcomes, potentially causing temporary fluctuations that might cause unnecessary anxiety. Moreover, these results may not accurately reflect your typical health status. If you're experiencing any illnesses or symptoms that could impact your test results, please inform our doctors. You'll have the chance to do so when you log into your portal.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="2">
                        <Accordion.Header>
                        Do I need to fast before my test?
                        </Accordion.Header>
                        <Accordion.Body>
                        For certain blood tests, fasting may be required. Prior to visiting the collection centre, please adhere to the test instructions provided at the bottom of the relevant health check page.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="3">
                        <Accordion.Header>
                        Where can I go to get my blood collected?
                        </Accordion.Header>
                        <Accordion.Body>
                        You can locate the nearest collection centre on our website. However, if you encounter any difficulties finding a collection centre near you, please don't hesitate to contact us.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="4">
                        <Accordion.Header>
                        Which collection centres can I go to?
                        </Accordion.Header>
                        <Accordion.Body>
                        It's crucial to present your pathology request form exclusively at one of our designated collection centres as listed on our website. While a non-designated collection centre might accept your form, they will bill you separately for the test. If you cannot find one of our listed collection centres nearby, please contact us as we may be able to arrange a visit.                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="4">
                        <Accordion.Header>
                        Do I need to take my Medicare card?                        </Accordion.Header>
                        <Accordion.Body>
                        No, as this is a private service, a Medicare card is not required.                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="5">
                        <Accordion.Header>
                        What is the best time of day to collect my sample?
                        </Accordion.Header>
                        <Accordion.Body>
                        Typically, collecting your sample in the morning is advisable. Since our service primarily relies on postal delivery, this allows ample time for mailing the sample on the same day. If a fasting sample is necessary, it's usually most convenient to collect it after fasting overnight. Additionally, certain tests may require samples to be taken at specific times throughout the day. If this applies to your test, detailed instructions will be provided in the dispatching email regarding when to collect your sample.                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="6">
                        <Accordion.Header>
                        Why do I need to complete a lifestyle questionnaire?
                        </Accordion.Header>
                        <Accordion.Body>
                        The lifestyle questionnaire serves to assist our doctors in identifying any lifestyle factors that may influence your test results. Additionally, they can offer advice on potential changes to help mitigate any health risks you may face. You have the flexibility to modify your lifestyle responses each time you take a test, allowing you to track correlations between lifestyle adjustments and improvements in blood markers such as cholesterol, diabetes, and liver function.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="7">
                        <Accordion.Header>
                        Are there any specific actions I need to take after my sample has been submitted?
                        </Accordion.Header>
                        <Accordion.Body>
                        </Accordion.Body>
                      </Accordion.Item>
                    </Accordion>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="tab4"
                  role="tabpanel"
                  aria-labelledby="tab4"
                >
                  <div className="faqtabcontent">
                    <Accordion defaultActiveKey="0">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                        How accurate are your results?
                        </Accordion.Header>
                        <Accordion.Body>
                        Your samples undergo analysis at our accredited partner pathology laboratories, which are licensed and recognized by the National Association Testing Authority (NATA) in Australia and New Zealand. This accreditation ensures that you can have confidence in the reliability of your results.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="1">
                        <Accordion.Header>
                        What is the wait time for my results?
                        </Accordion.Header>
                        <Accordion.Body>
                        The availability of results varies depending on your location and the specific blood tests you've undergone. Results may be accessible as soon as the following day after your visit to the collection centre, depending on these factors. However, for more specialised tests like reverse T3, the processing time at the pathology lab may be longer. If you haven't received your results within two days of visiting a collection centre, please reach out to us for assistance.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="2">
                        <Accordion.Header>
                        Can I see my previous results?
                        </Accordion.Header>
                        <Accordion.Body>
                        If you've purchased a standard check from our website, you can conveniently access your previous test results online. If you have test results from a test you didn't acquire through i-screen, we can upload them to your personal dashboard for you. Learn more about how to upload test results.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="3">
                        <Accordion.Header>
                        What do I do if I have questions or concerns about my test results?
                        </Accordion.Header>
                        <Accordion.Body>
                        If you have questions or concerns about your test results, please email us, and we will have a medical professional walk you through the interpretation and address any concerns you may have.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="4">
                        <Accordion.Header>
                        Can I share my test results with my healthcare provider through your platform?
                        </Accordion.Header>
                        <Accordion.Body>
                        You can download the printable PDF at the bottom of your test results page. This will be the same format that your healthcare provider receives their results in.                         </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="5">
                        <Accordion.Header>
                        How will I know when my results are ready?                        </Accordion.Header>
                        <Accordion.Body>
                        You will get an email notification letting you know your results have been posted in your account.                          </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="6">
                        <Accordion.Header>
                        Do I get an explanation for my results?                        </Accordion.Header>
                        <Accordion.Body>
                        Absolutely, your test results undergo thorough review by qualified medical professionals. They offer interpretation to help you comprehend the implications and provide recommendations for next steps.                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="7">
                        <Accordion.Header>
                        I need further assistance to comprehend my results, can you help?                        </Accordion.Header>
                        <Accordion.Body>
                        Certainly! Reach out to us with your order number and inquiries, and a qualified medical professional will promptly respond.                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="8">
                        <Accordion.Header>
                        Which reference ranges do you use?                        </Accordion.Header>
                        <Accordion.Body>
                        Reference ranges are established sets of values utilised in interpreting your test results. These ranges represent the spectrum within which 95% of the normal population falls and are determined through extensive data collection from numerous laboratory tests. It's important to note that reference ranges may differ from one laboratory to another and are influenced by the specific equipment employed in analysing your sample. Thus, the reference ranges provided in your report are tailored to the laboratory and equipment used for your specific sample assessment.                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="9">
                        <Accordion.Header>
                        Do you prescribe medication or diagnoses based on my results?                       </Accordion.Header>
                        <Accordion.Body>
                        No, the diagnosis and treatment of any potential condition should be conducted by your GP or regular healthcare provider.           </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="10">
                        <Accordion.Header>
                        Is it possible to share my results with my GP?                        </Accordion.Header>
                        <Accordion.Body>
                        Absolutely. We strongly recommend sharing your blood test results with your GP, and you can print a copy of your health report for this purpose. Should you prefer to receive a copy of your laboratory report via email, please don't hesitate to reach out to us.           </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="11">
                        <Accordion.Header>
                        Which reference ranges do you use?                        </Accordion.Header>
                        <Accordion.Body>
                        Reference ranges are established sets of values utilised in interpreting your test results. These ranges represent the spectrum within which 95% of the normal population falls and are determined through extensive data collection from numerous laboratory tests. It's important to note that reference ranges may differ from one laboratory to another and are influenced by the specific equipment employed in analysing your sample. Thus, the reference ranges provided in your report are tailored to the laboratory and equipment used for your specific sample assessment.                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="12">
                        <Accordion.Header>
                        Will my doctor make me retest?                       </Accordion.Header>
                        <Accordion.Body>
                        Potentially. Your samples undergo assessment at the same laboratories utilised by your GP. However, your GP may opt to conduct supplementary blood tests to confirm that your results were not influenced by factors such as dehydration or other anomalies.              </Accordion.Body>
                      </Accordion.Item>
                    </Accordion>
                  </div>
                </div>

                <div
                  className="tab-pane fade"
                  id="tab5"
                  role="tabpanel"
                  aria-labelledby="tab5"
                >
                  <div className="faqtabcontent">
                    <Accordion defaultActiveKey="0">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                        How can I integrate Optima Stasis with my existing health tracking tools or apps?
                        </Accordion.Header>
                        <Accordion.Body>
                          
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="1">
                        <Accordion.Header>
                        Is there a tutorial or guide on how to maximise the benefits of Optima Stasis?
                        </Accordion.Header>
                        <Accordion.Body>
                       
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="2">
                        <Accordion.Header>
                        Do I need any special devices or software to use Optima Stasis?
                        </Accordion.Header>
                        <Accordion.Body>
                        You don’t require any extra devices or software to use Optima Stasis. Just a computer or mobile device with internet access. 
                        </Accordion.Body>
                      </Accordion.Item>
                     
                    </Accordion>
                  </div>
                </div>

                <div
                  className="tab-pane fade"
                  id="tab6"
                  role="tabpanel"
                  aria-labelledby="tab6"
                >
                  <div className="faqtabcontent">
                    <Accordion defaultActiveKey="0">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                        How can I update my personal information?
                        </Accordion.Header>
                        <Accordion.Body>
                        You can update your personal information by login into your account and clicking the cog beneath your profile picture this will allow you to update personal information. To update health data please go to health profile and change the answers to the questions provided. 
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="1">
                        <Accordion.Header>
                        What do I do if I forget my password or cannot access my account?
                        </Accordion.Header>
                        <Accordion.Body>
                        You can reset your password at the login screen. If this does not work please contact <a href="mailto:infor@optimastasis.com.au">infor@optimastasis.com.au</a>.
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="2">
                        <Accordion.Header>
                        Is my account information kept confidential and secure?
                        </Accordion.Header>
                        <Accordion.Body>
                         
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="3">
                        <Accordion.Header>
                        How can I close or delete my account if needed?
                        </Accordion.Header>
                        <Accordion.Body>
                        You can delete your account by login into your account and clicking the cog beneath your profile picture will take you to your account settings. Please follow the prompts to delete your account. 
                        </Accordion.Body>
                      </Accordion.Item>
                    </Accordion>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="tab7"
                  role="tabpanel"
                  aria-labelledby="tab7"
                >
                  <div className="faqtabcontent">
                    <Accordion defaultActiveKey="0">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                        Who are the professionals involved in the testing and analysis process?
                        </Accordion.Header>
                        <Accordion.Body>
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="1">
                        <Accordion.Header>
                        Can you explain the significance of specific biomarkers tested in your panels?                        </Accordion.Header>
                        <Accordion.Body>
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="2">
                        <Accordion.Header>
                        Are your testing methods in line with industry standards and guidelines?                        </Accordion.Header>
                        <Accordion.Body>
                         
                        </Accordion.Body>
                      </Accordion.Item>
                      
                    </Accordion>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="tab8"
                  role="tabpanel"
                  aria-labelledby="tab8"
                >
                  <div className="faqtabcontent">
                    <Accordion defaultActiveKey="0">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                        Does Optima Stasis have an Affiliate program?
                        </Accordion.Header>
                        <Accordion.Body>
                        Yes, we have a few options: If you're a content creator passionate about sharing how you're living healthier longer by using Optima Stasis, apply for our ambassador program <u>[here]</u>. If you're a coach, trainer, dietitian, or other health/wellness professional looking to use Optimastasis with your clients, join Optima Stasis Pro <u> [here] </u>                       </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="1">
                        <Accordion.Header>
                        I am a coach, can I offer this to my athletes?
                        </Accordion.Header>
                        <Accordion.Body>
                        Yes! We offer a Coach Dashboard where you can conveniently track all your athletes at once. Additionally, we provide materials to assist you in sharing with your athletes. If you're interested in signing up as an Optima Stasis Pro, click here to learn more about our program. For coaches, dietitians, and other health and wellness practitioners, Optimastasis Pro provides access to a truly personalised nutrition and performance system, empowering you to guide your clients on a clear path towards their optimal selves                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="2">
                        <Accordion.Header>
                        I am a director, can I offer this to my workforce?
                        </Accordion.Header>
                        <Accordion.Body>
                        Yes, we provide corporate health screening services throughout Australia and Asia. Reach out to us to explore how you can utilise Optima Stasis to safeguard your most valuable asset
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="3">
                        <Accordion.Header>
                        I am a personal trainer, can I offer this to my clients?
                        </Accordion.Header>
                        <Accordion.Body>
                        Absolutely. Integrating health screening into your fitness program is crucial for effective preparation and progress monitoring. Feel free to reach out to us to explore how you can utilise Optima Stasis for your clients.                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="4">
                        <Accordion.Header>
                        I am a health professional, can I offer this to my clients?                        </Accordion.Header>
                        <Accordion.Body>
                        Absolutely, we provide health screening and blood testing services to various allied health professionals, including nutritionists, physiotherapists, naturopaths, and fitness centres. Reach out to us to explore how you can incorporate Optima Stasis for your clients' benefit.        </Accordion.Body>
                      </Accordion.Item>
                    </Accordion>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Faqs;
