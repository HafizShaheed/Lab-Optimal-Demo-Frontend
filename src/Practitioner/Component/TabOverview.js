import React from 'react'
import { Link } from "react-router-dom";
import vitalgreen from "../../assets/images/greenvital.png";
import vitalorange from "../../assets/images/orangevital.png";
function TabOverview() {
    return (
        <div>


            <h1 className="Biomarker">Biomarker</h1>
            <div className="search-product">
                <select className="All-Time1" name="" id="">
                    <option value="">All Time1</option>
                    <option value="">All Time2</option>
                    <option value="">All Time3</option>
                    <option value="">All Time4</option>
                </select>
                <div className='position-relative' >
                    <input type="text" placeholder="Search" />

                    <i className="Search-Client fa-solid fa-magnifying-glass"></i>
                </div>
            </div>
            <p className="From-Jun">From Jun 01 2023</p>
            <div className="Need-improvement">
                <div className="recent-glace glace-2 ">
                    <div className=" gap-2">
                        <p>Need improvement:</p>
                        <span ></span>
                        <p>Need improvement:</p>
                    </div>
                </div>
            </div>
            <h1 className='TaboverviewsOrder'>Vitals</h1>
            <div className="serum-steve-order">
                <div className="ordertable">
                    <div className="custumer-ordertablerow">
                        <ul>
                            <li>
                                <img src={vitalgreen} alt="" />
                            </li>
                            <li>Body Mass Index, Averaged</li>
                            <li>23.9 kg/m2</li>
                            <li>Jun 2023</li>
                            <li>20</li>
                        </ul>
                    </div>
                    <div className="custumer-ordertablerow">
                        <ul>
                            <li>
                                <img src={vitalgreen} alt="" />
                            </li>
                            <li>Height</li>
                            <li>165.00 cm</li>
                            <li>Jun 2023</li>
                        </ul>
                    </div>
                    <div className="custumer-ordertablerow">
                        <ul>
                            <li>
                                <img src={vitalgreen} alt="" />
                            </li>
                            <li>Weight</li>
                            <li>65.00 kg</li>
                            <li>Jun 2023</li>
                        </ul>
                    </div>
                    <div className="custumer-ordertablerow">
                        <ul>
                            <li>
                                <img src={vitalorange} alt="" />
                            </li>
                            <li>RHR</li>
                            <li>80 BPM</li>
                            <li>Jun 2023</li>
                        </ul>
                    </div>
                    <div className="custumer-ordertablerow">
                        <ul>
                            <li>
                                <img src={vitalgreen} alt="" />
                            </li>
                            <li>Sleep</li>
                            <li>6:30 hrs</li>
                            <li>Jun 2023</li>
                        </ul>
                    </div>
                    <div className="custumer-ordertablerow">
                        <ul>
                            <li>
                                <img src={vitalorange} alt="" />
                            </li>
                            <li>Blood Pressure</li>
                            <li>120/80 mmHg</li>
                            <li>Jun 2023</li>
                        </ul>
                    </div>
                    <div className="custumer-ordertablerow">
                        <ul>
                            <li>
                                <img src={vitalgreen} alt="" />
                            </li>
                            <li>Temperature</li>
                            <li>98 F</li>
                            <li>Jun 2023</li>
                        </ul>
                    </div>
                    <div className="custumer-ordertablerow">
                        <ul>
                            <li>
                                <img src={vitalorange} alt="" />
                            </li>
                            <li>Blood Oxygen </li>
                            <li>95%</li>
                            <li>Jun 2023</li>
                        </ul>
                    </div>
                </div>
            </div>
            <h3 className="Biochemistry">Biochemistry tests (blood)</h3>
            <div className="serum-steve-order">
                <div className="ordertable">
                    <div className="custumer-ordertablerow">
                        <ul>
                            <li>
                                <img src={vitalgreen} alt="" />
                            </li>
                            <li>Cholesterol</li>
                            <li>250.0 mg/dL</li>
                            <li>06 Jul 2023</li>
                        </ul>
                    </div>
                    <div className="custumer-ordertablerow">
                        <ul>
                            <li>
                                <img src={vitalorange} alt="" />
                            </li>
                            <li>Free Testosterone </li>
                            <li>35 - 155 pg/mL</li>
                            <li>06 Jul 2023</li>
                        </ul>
                    </div>
                    <div className="custumer-ordertablerow">
                        <ul>
                            <li>
                                <img src={vitalgreen} alt="" />
                            </li>
                            <li>Ferritin</li>
                            <li>210 ng/mL</li>
                            <li>06 Jul 2023</li>
                        </ul>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default TabOverview
