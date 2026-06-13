import React from 'react'
import CircularProgress from '@mui/material/CircularProgress';

const BackdropLoader = () => {
  return (
    <div className="backdrop-loader-parent">
      <CircularProgress disableShrink />
    </div>
  )
}

export default BackdropLoader
