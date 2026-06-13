import React from "react";

function HealthRangeSlider({ finalResult, opt_Min, opt_Max }) {
  // console.log(opt_Max, opt_Min);
  return (
    <div
      style={{
        background: `linear-gradient(90deg, 
                    rgba(238,24,24,1) 0%, 
                    rgba(238,24,24,1) ${(opt_Min - 20 < 0) ? 0 : opt_Min - 20}%, 
                    rgba(255,165,0,1) ${opt_Min}%, 
                    rgba(255,165,0,1) ${opt_Min + 5}%, 
                    rgba(31,194,0,1) ${opt_Min + 10}%, 
                    rgba(31,194,0,1) ${opt_Max - 10}%, 
                    rgba(255,165,0,1) ${opt_Max - 5}%, 
                    rgba(255,165,0,1) ${opt_Max}%, 
                    rgba(238,24,24,1) ${opt_Max + 5}%, 
                    rgba(238,24,24,1) ${opt_Max + 20 > 100 ? 100 : opt_Max + 20}%, 
                    rgba(238,24,24,1) 100%)`,
      }}
      className="rangslidetest"
    >
      <span style={{ left: `${finalResult}%` }}></span>
    </div>
  );
}

export default HealthRangeSlider;
