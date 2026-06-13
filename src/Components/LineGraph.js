import React, { useState, useEffect } from "react";
import CanvasJSReact from "@canvasjs/react-charts";
import { CircularProgress } from "@mui/material";
import axios from "axios";

const CanvasJS = CanvasJSReact.CanvasJS;
const CanvasJSChart = CanvasJSReact.CanvasJSChart;

const LineGraph = ({ biomarkerID, customerID }) => {
  const [loader, setLoader] = useState(true);

  const [options, setOptions] = useState({
    animationEnabled: true,
    exportEnabled: true,
    theme: "light2",
    // title: {
    //   text: "Biomarker Results",
    // },
    axisY: {
      title: "Biomarker Results",
      // suffix: "%",
      lineColor: "#4f6367"
    },
    axisX: {
      title: "Test Dates",
      // prefix: "W",
      interval: 1,
      // lineColor: "green",
    },
    data: [
      {
        type: "line",
        toolTipContent: "{label}: {y}",
      
        markerColor: "#b8d9d9",

        dataPoints: [
          { x: 1, y: 64 },
          { x: 2, y: 61 },
          { x: 3, y: 64 },
          { x: 4, y: 62 },
          { x: 5, y: 64 },
          { x: 6, y: 60 },
          { x: 7, y: 58 },
          { x: 8, y: 59 },
          { x: 9, y: 53 },
          { x: 10, y: 54 },
        ],
      },
    ],
  });

  // const options = {
  //   animationEnabled: true,
  //   exportEnabled: true,
  //   theme: "light2",
  //   title: {
  //     text: "Bounce Rate by Week of Year",
  //   },
  //   axisY: {
  //     title: "Bounce Rate",
  //     suffix: "%",
  //   },
  //   axisX: {
  //     title: "Week of Year",
  //     prefix: "W",
  //     interval: 2,
  //   },
  //   data: [
  //     {
  //       type: "line",
  //       toolTipContent: "Week {x}: {y}%",
  //       dataPoints: [
  //         { x: 1, y: 64, color: "blue" },
  //         { x: 2, y: 61, color: "black" },
  //         { x: 3, y: 64, color: "yellow" },
  //         { x: 4, y: 62 },
  //         { x: 5, y: 64 },
  //         { x: 6, y: 60 },
  //         { x: 7, y: 58 },
  //         { x: 8, y: 59 },
  //         { x: 9, y: 53 },
  //         { x: 10, y: 54 },
  //         { x: 11, y: 61 },
  //         { x: 12, y: 60 },
  //         { x: 13, y: 55 },
  //         { x: 14, y: 60 },
  //         { x: 15, y: 56 },
  //         { x: 16, y: 60 },
  //         { x: 17, y: 59.5 },
  //         { x: 18, y: 63 },
  //         { x: 19, y: 58 },
  //         { x: 20, y: 54 },
  //         { x: 21, y: 59 },
  //         { x: 22, y: 64 },
  //         { x: 23, y: 59 },
  //       ],
  //     },
  //   ],
  // };


  const getReults = async () => {
    try {
      const res = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/order/getResult`,
        { biomarkerID, customerID }
      );
      console.log("Linegraph res>>", res)
      let history = res?.data?.history;

      const combinedArray = Object.values(history).flat();

      // let ARR = data.map((item)=>{
      //   return item
      // })

      // setOptions({...options, data[0]: [...options.data] })

      // const newDataPoints = combinedArray.map((item, index) => ({ x: item.createdAt, y: item.result,  }));
      const newDataPoints = combinedArray.map((item, index) => ({
        x: index + 1,
        y: item.result,
        lineColor: "#4f6367",
        label: item.createdAt,
      }));

      setOptions((prevOptions) => ({
        ...prevOptions,
        data: [
          {
            ...prevOptions.data[0], // Keep other properties of the data object
            dataPoints: newDataPoints,
            lineColor: "yellow",

          },
        ],
      }));
      setLoader(false);
    } catch (err) {
    }
  };

  useEffect(() => {
    getReults();
  }, []);

  return loader ? (
    <CircularProgress style={{ color: "#4f6367" }} />
  ) : (
    <div className="mt-4 mob-chart-adjust">
      <CanvasJSChart options={options} />
    </div>
  );
};

export default LineGraph;
