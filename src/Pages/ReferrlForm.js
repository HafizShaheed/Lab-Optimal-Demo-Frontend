import React from "react";
import refferallogo from "../assets/images/refferallogo.png";
import ticktestrequired from "../assets/images/ticktestrequired.svg";
function ReferrlForm() {
  return (
    <div>
      <section className="Refferalsec">
        <div className="testName d-flex justify-content-between align-item-center">
          <p>Sport Hormone Check</p>
          <img src={refferallogo} alt="" />
        </div>
        <div className="refftitle  mt-4">
          <h1 className=" mb-4">Pathology Request Form</h1>
          <div className="row">
            <div className="col-lg-4 ">
              <div className="form-group d-flex align-item-center ">
                <label className="">UMRN</label>
                <input
                  type="number"
                  className="form-control "
                  placeholder=""
                  disabled
                />
              </div>
            </div>
            <div className="col-lg-4">
              <div className="form-group d-flex align-item-center ">
                <label className="">Test Number</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder=""
                  disabled
                />
              </div>
            </div>
            <div className="col-lg-4">
              <div className="form-group d-flex align-item-center ">
                <label className="">Valid Until</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder=""
                  disabled
                />
              </div>
            </div>
          </div>
        </div>

        <div className="refftitle  mt-5 mb-3">
          <h1 className="  mb-4">Patient Detail</h1>
          <div className="row">
            <div className="col-lg-6 ">
              <div className="form-group d-flex align-item-center ">
                <label className="">Name</label>
                <input
                  type="text"
                  className="form-control "
                  placeholder=""
                  disabled
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group d-flex align-item-center ">
                <label className="">Phone Number:</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder=""
                  disabled
                />
              </div>
            </div>
            <div className="col-lg-6 mt-3">
              <div className="form-group">
                <div className="genderfunction d-flex ">
                  <label htmlFor="">Gender:</label>
                  <div className="d-flex ">
                    {" "}
                    <span className="active-gender">Male</span>
                    <span>Female</span>
                    <span>Other</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 mt-3">
              <div className="form-group d-flex align-item-center ">
                <label className="">Date Of Birth:</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder=""
                  disabled
                />
              </div>
            </div>
            <div className="col-lg-12 mt-3">
              <div className="form-group d-flex align-item-center ">
                <label className="">Address:</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder=""
                  disabled
                />
              </div>
            </div>
          </div>
        </div>

        <div className="testName ">
          <p>Test Instructions</p>
          <div className="test-instruction d-flex mt-3">
            <div className="d-flex ">
              <span>01:</span>
              <p>
                Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
                eiusmod tempor incididunt ut labore.
              </p>
            </div>
            <div className="d-flex">
              <span>02:</span>
              <p>
                Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
                eiusmod tempor incididunt ut labore.
              </p>
            </div>
            <div className="d-flex">
              <span>03:</span>
              <p>
                Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
                eiusmod tempor incididunt ut labore.
              </p>
            </div>
            <div className="d-flex">
              <span>04:</span>
              <p>
                Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
                eiusmod tempor incididunt ut labore.
              </p>
            </div>
          </div>
        </div>

        <div className="refftitle  mt-5 mb-3">
          <h1 className="  mb-4">Patient Detail</h1>
          <div className="row">
            <div className="col-lg-3 ">
              <ul>
                <li className="mb-2">
                  {" "}
                  <img src={ticktestrequired} alt="" />
                  Free Testosterone
                </li>
                <li className="mb-2">
                  <img src={ticktestrequired} alt="" />
                  DHEA-S
                </li>
                <li className="mb-2">
                  <img src={ticktestrequired} alt="" />
                  Prolactine
                </li>
                <li className="mb-2">
                  <img src={ticktestrequired} alt="" />
                  FBE (EDTA)
                </li>
                <li>
                  <img src={ticktestrequired} alt="" />
                  Creatine Kinase
                </li>
              </ul>
            </div>
            <div className="col-lg-3 ">
              <ul>
                <li className="mb-2">
                  {" "}
                  <img src={ticktestrequired} alt="" />
                  Free Testosterone
                </li>
                <li className="mb-2">
                  <img src={ticktestrequired} alt="" />
                  DHEA-S
                </li>
                <li className="mb-2">
                  <img src={ticktestrequired} alt="" />
                  Prolactine
                </li>
                <li className="mb-2">
                  <img src={ticktestrequired} alt="" />
                  FBE (EDTA)
                </li>
                <li>
                  <img src={ticktestrequired} alt="" />
                  Creatine Kinase
                </li>
              </ul>
            </div>
            <div className="col-lg-3 ">
              <ul>
                <li className="mb-2">
                  {" "}
                  <img src={ticktestrequired} alt="" />
                  Free Testosterone
                </li>
                <li className="mb-2">
                  <img src={ticktestrequired} alt="" />
                  DHEA-S
                </li>
                <li className="mb-2">
                  <img src={ticktestrequired} alt="" />
                  Prolactine
                </li>
                <li className="mb-2">
                  <img src={ticktestrequired} alt="" />
                  FBE (EDTA)
                </li>
                <li>
                  <img src={ticktestrequired} alt="" />
                  Creatine Kinase
                </li>
              </ul>
            </div>
            <div className="col-lg-3 ">
              <ul>
                <li className="mb-2">
                  {" "}
                  <img src={ticktestrequired} alt="" />
                  Free Testosterone
                </li>
                <li className="mb-2">
                  <img src={ticktestrequired} alt="" />
                  DHEA-S
                </li>
                <li className="mb-2">
                  <img src={ticktestrequired} alt="" />
                  Prolactine
                </li>
                <li className="mb-2">
                  <img src={ticktestrequired} alt="" />
                  FBE (EDTA)
                </li>
                <li>
                  <img src={ticktestrequired} alt="" />
                  Creatine Kinase
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="refftitle  mt-5 mb-3">
          <h1 className="  mb-4">Bill to Requesting Practitioner</h1>
          <div className="row">
            <div className="col-lg-3">
              <div className="optimaStatis">
                <span>Optima Stasis Ptv Ltd</span>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
                  eiusmod tempor incididunt ut labore.
                </p>
              </div>
            </div>
            <div className="col-lg-9">
              <div className="container table-responsive ">
                <table className="table table-bordered table-hover">
                  <thead className="thead-dark">
                    <tr>
                      <th scope="col">Pathology Laboratory</th>
                      <th scope="col">Dr Code</th>
                      <th scope="col">Billing Code</th>
                   
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Lorem ipsum dolor</th>
                      <td>HD3BUJ</td>
                      <td>HD3BUJ</td>
                  
                    </tr>
                    <tr>
                      <th scope="row">Lorem ipsum dolor</th>
                      <td>HD3BUJ</td>
                      <td>HD3BUJ</td>
                  
                    </tr>
                    <tr>
                      <th scope="row">Lorem ipsum dolor</th>
                      <td>HD3BUJ</td>
                      <td>HD3BUJ</td>
                  
                    </tr>
                    <tr>
                      <th scope="row">Lorem ipsum dolor</th>
                      <td>HD3BUJ</td>
                      <td>HD3BUJ</td>
                  
                    </tr>
           
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="refftitle  mt-5 mb-3">
          <h1 className="  mb-4">Patient Consent</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore.</p>
        </div>

        <div className="refftitle Collection  mt-4">
          <h1 className=" mb-4">Collection</h1>
          <div className="row">
            <div className="col-lg-6 ">
              <div className="form-group d-flex align-item-center ">
                <label className="">Collected Date/Time:</label>
                <input
                  type="number"
                  className="form-control "
                  placeholder=""
                  disabled
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group d-flex align-item-center ">
                <label className="">Collection Site:</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder=""
                  disabled
                />
              </div>
            </div>
            <div className="col-lg-6 mt-3">
              <div className="form-group d-flex align-item-center ">
                <label className="">Received Date/Time:</label>
                <input
                  type="number"
                  className="form-control "
                  placeholder=""
                  disabled
                />
              </div>
            </div>
            <div className="col-lg-6 mt-3">
              <div className="form-group d-flex align-item-center ">
                <label className="">Collection by:</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder=""
                  disabled
                />
              </div>
            </div>
          </div>
        </div>

        <div className="testName d-flex justify-content-between align-item-center mt-5">
          <p>Sport Hormone Check</p>
          <img src={refferallogo} alt="" />
        </div>
        <div className="refftitle  Attention mt-5 mb-3">
          <h1 className="  mb-4">For The Attention of The PHLEBOTOMIST/COLLECTOR</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet
consectetur dipiscing elit sed do eiusmod tempor incididunt ut labore.</p>
<ul >
    <li>Lorem ipsum dolor sit amet</li>
    <li>Lorem ipsum dolor sit amet</li>
    <li>Lorem ipsum dolor sit amet</li>
    <li>Lorem ipsum dolor sit amet</li>
    <li>Lorem ipsum dolor sit amet</li>
    <li>Lorem ipsum dolor sit amet</li>
    <li>Lorem ipsum dolor sit amet</li>
</ul>
<p className="mt-4">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet
consectetur dipiscing elit sed do eiusmod tempor incididunt ut labore.</p>
<p>Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore.</p>
        </div>
      </section>
    </div>
  );
}

export default ReferrlForm;
