// Create at 09-01-2024
// previous check icon
// https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/health-prof-circone.png
import React from "react";
import { CircularProgressbarWithChildren } from "react-circular-progressbar";
import checkIcon1 from '../../../assets/images/checkIcon1.png';

function CircularProgressBar({ value, completedValue }) {
  const barValue = !isNaN(value) ? parseFloat(value, 10) : 0;
  const isSolidNumber = Number.isInteger(barValue);
  let Percentage = (value / completedValue) * 100;

  return (
    <div
      style={{ width: 40, height: 40 }}
      className={`cirularprobar ${value >= completedValue ? "active" : ""}`}
    >
      <CircularProgressbarWithChildren value={Percentage || 0}>
        {value >= completedValue ? (
          <img
            src={checkIcon1}
            alt="check-icon"
          />
        ) : null}
        <div className="bar-per">{`${isSolidNumber ? barValue.toFixed(0) : barValue.toFixed(1)}%`}</div>
      </CircularProgressbarWithChildren>
    </div>
  );
}

export default CircularProgressBar;
