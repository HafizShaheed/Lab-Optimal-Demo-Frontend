import { Link, useLocation } from "react-router-dom";
import HealthRangeSlider from "../Admin/Components/HealthRangeSlider";
import { useState } from "react";
import LineGraph from "../Components/LineGraph";

export default function RenderTestReport({ resultDetails, toggleHistory }) {
  // console.log("resultDetails>>>", resultDetails)
  const [showLineGraph, setShowLineGraph] = useState({
    tpIndex: "",
    bmIndex: "",
  });

  const handleLineGraphChange = (recBmIndex, recTpIndex) => {
    if (recTpIndex !== undefined) {
      if (
        showLineGraph.bmIndex === recBmIndex &&
        showLineGraph.tpIndex === recTpIndex
      ) {
        setShowLineGraph({
          ...showLineGraph,
          bmIndex: "",
          tpIndex: "",
        });
      } else {
        setShowLineGraph({
          ...showLineGraph,
          bmIndex: recBmIndex,
          tpIndex: recTpIndex,
        });
      }
    } else {
      if (showLineGraph.bmIndex === recBmIndex) {
        setShowLineGraph({
          ...showLineGraph,
          bmIndex: "",
        });
      } else {
        setShowLineGraph({
          ...showLineGraph,
          bmIndex: recBmIndex,
        });
      }
    }
  };

  return (
    <>
      {resultDetails?.testPanels.length > 0 ? (
        resultDetails?.testPanels.map((testPanelItem, testPanelIndex) => {
          return (
            <div className="test-nameone" key={testPanelItem?.testPanelId}>
              <div className="iron-stove">
                <h1>{testPanelItem?.testPanelName}</h1>
                <p>{testPanelItem?.testPaneDescription}</p>
              </div>
              {testPanelItem?.testPanelBiomarkers.map(
                (biomarkerItem, index) => {
                  return (
                    <div
                      className="fertin"
                      key={`${testPanelItem?.testPanelName.slice(
                        0,
                        2
                      )}_${index}`}
                    >
                      <div className="row">
                        <div className="col-lg-6 summary ">
                          <h3>{biomarkerItem?.biomarkerName}</h3>
                          <p>{biomarkerItem?.biomarkerDescription}</p>
                          <div className="result-history-btn">
                            {" "}
                            <Link

                              onClick={() =>
                                handleLineGraphChange(index, testPanelIndex)
                              }
                            >
                              Results history{" "}
                              <i className="fa-solid fa-chevron-down"></i>
                            </Link>
                          </div>
                        </div>

                        <div className="col-lg-6 range-sld">
                          <div className="title-test">

                            {biomarkerItem?.biomarkerResult}{biomarkerItem?.biomarkerUnit}{" "}
                          </div>

                          {/* <Box sx={{ width: 400 }}>
                                <Slider
                                  aria-label="Always visible"
                                  defaultValue={40}
                                  getAriaValueText={valuetext}
                                  step={10}
                                  marks={marks}
                                  valueLabelDisplay="on"
                                />
                                <div className="red-res1"></div>
                                <div className="red-res2"></div>
                                <div className="red-res3"></div>
                              </Box> */}

                          {/* <div
                          style={{
                            background: `linear-gradient(90deg, rgba(238,24,24,1) 0%, rgba(31,194,0,1) ${30}%, rgba(31,194,0,1) ${80}%, rgba(238,24,24,1) 100%)`,
                          }}
                          className="rangslidetest"
                        >
                          <span style={{ left: `${40}%` }}></span>
                        </div> */}

                          <HealthRangeSlider
                            finalResult={biomarkerItem.biomarkerResultPerc}
                            opt_Min={biomarkerItem.biomarkerOptimalMinPerc}
                            opt_Max={biomarkerItem.biomarkerOptimalMaxPerc}
                          />
                        </div>
                      </div>
                      {showLineGraph.bmIndex === index &&
                        showLineGraph.tpIndex === testPanelIndex && (
                          <LineGraph
                            customerID={resultDetails?.customerId}
                            biomarkerID={biomarkerItem.biomarkerId}
                          />
                        )}
                    </div>
                  );
                }
              )}
            </div>
          );
        })
      ) : (
        <div className="test-nameone">
          {" "}
          {resultDetails?.buildProductBiomarkers.map(
            (buildProductItem, index) => {
              return (
                <div className="fertin" key={index}>
                  <div className="row">
                    <div className="col-lg-6 summary ">
                      <h3>{buildProductItem?.biomarkerName}</h3>
                      <p>{buildProductItem?.biomarkerDescription}</p>
                      <div className="result-history-btn">
                        {" "}
                        <Link

                          onClick={() => handleLineGraphChange(index)}
                        >
                          Results history{" "}
                          <i className="fa-solid fa-chevron-down"></i>
                        </Link>
                      </div>
                    </div>

                    <div className="col-lg-6 range-sld">
                      <div className="title-test">

                        {buildProductItem?.biomarkerResult}{" "}{buildProductItem?.biomarkerUnit}{" "}
                      </div>
                      <HealthRangeSlider
                        finalResult={buildProductItem?.biomarkerResultPerc}
                        opt_Min={buildProductItem?.biomarkerOptimalMinPerc}
                        opt_Max={buildProductItem?.biomarkerOptimalMaxPerc}
                      />
                    </div>
                  </div>
                  {showLineGraph.bmIndex === index && (
                    <LineGraph
                      customerID={resultDetails?.customerId}
                      biomarkerID={buildProductItem.biomarkerId}
                    />
                  )}
                </div>
              );
            }
          )}
        </div>
      )}
    </>
  );
}

// export default function RenderTestReport({ resultDetails, toggleHistory }) {
//   return (
//     <>
//       {resultDetails?.testPanels.length > 0
//         ? resultDetails?.testPanels.map((testPanelItem, index) => {
//             return (
//               <div className="test-nameone" key={testPanelItem?.testPanelId}>
//                 <div className="iron-stove">
//                   <h1>{testPanelItem?.testPanelName}</h1>
//                   <p>{testPanelItem?.testPaneDescription}</p>
//                 </div>
//                 {testPanelItem?.testPanelBiomarkers.map(
//                   (biomarkerItem, index) => {
//                     return (
//                       <div
//                         className="fertin"
//                         key={`${testPanelItem?.testPanelName.slice(
//                           0,
//                           2
//                         )}_${index}`}
//                       >
//                         <div className="row">
//                           <div className="col-lg-6 summary ">
//                             <h3>{biomarkerItem?.biomarkerName}</h3>
//                             <p>{biomarkerItem?.biomarkerDescription}</p>
//                             <div className="result-history-btn">
//                               {" "}
//                               <Link to="" onClick={toggleHistory}>
//                                 Results history{" "}
//                                 <i className="fa-solid fa-chevron-down"></i>
//                               </Link>
//                             </div>
//                           </div>

//                           <div className="col-lg-6 range-sld">
//                             <div className="title-test">
//                               {biomarkerItem?.biomarkerUnit}{" "}
//                             </div>

//                             {/* <Box sx={{ width: 400 }}>
//                               <Slider
//                                 aria-label="Always visible"
//                                 defaultValue={40}
//                                 getAriaValueText={valuetext}
//                                 step={10}
//                                 marks={marks}
//                                 valueLabelDisplay="on"
//                               />
//                               <div className="red-res1"></div>
//                               <div className="red-res2"></div>
//                               <div className="red-res3"></div>
//                             </Box> */}

//                             {/* <div
//                         style={{
//                           background: `linear-gradient(90deg, rgba(238,24,24,1) 0%, rgba(31,194,0,1) ${30}%, rgba(31,194,0,1) ${80}%, rgba(238,24,24,1) 100%)`,
//                         }}
//                         className="rangslidetest"
//                       >
//                         <span style={{ left: `${40}%` }}></span>
//                       </div> */}

//                             <HealthRangeSlider
//                               finalResult={biomarkerItem.biomarkerResultPerc}
//                               opt_Min={biomarkerItem.biomarkerOptimalMinPerc}
//                               opt_Max={biomarkerItem.biomarkerOptimalMaxPerc}
//                             />
//                           </div>
//                         </div>
//                       </div>
//                     );
//                   }
//                 )}
//               </div>
//             );
//           })
//         : resultDetails?.buildProductBiomarkers.map(
//             (buildProductItem, index) => {
//               return (
//                 <div className="fertin" key={index}>
//                   <div className="row">
//                     <div className="col-lg-6 summary ">
//                       <h3>{buildProductItem?.biomarkerName}</h3>
//                       <p>{buildProductItem?.biomarkerDescription}</p>
//                       <div className="result-history-btn">
//                         {" "}
//                         <Link to="" onClick={toggleHistory}>
//                           Results history{" "}
//                           <i className="fa-solid fa-chevron-down"></i>
//                         </Link>
//                       </div>
//                     </div>

//                     <div className="col-lg-6 range-sld">
//                       <div className="title-test">
//                         {buildProductItem?.biomarkerUnit}{" "}
//                       </div>
//                       <HealthRangeSlider
//                         finalResult={buildProductItem?.biomarkerResultPerc}
//                         opt_Min={buildProductItem?.biomarkerOptimalMinPerc}
//                         opt_Max={buildProductItem?.biomarkerOptimalMaxPerc}
//                       />
//                     </div>
//                   </div>
//                 </div>
//               );
//             }
//           )}
//     </>
//   );
// }
