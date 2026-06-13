import React from 'react';

const CustomOption = ({ data }) => (
  <div>
    <img src={data.image} alt={data.label} style={{ width: '30px', height: '30px', marginRight: '10px' }} />
    {data.label}
  </div>
);

export default CustomOption;