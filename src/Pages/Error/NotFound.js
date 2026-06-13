import React from 'react'
import { Link, useNavigate } from "react-router-dom";
function NotFound() {
  return (
    <div>
       <div className="notfound">
      <h1>404 Error: Page Not Found</h1>
      <p>Oops! It seems like you've stumbled upon a missing page. Don't worry, it happens to the best of us. </p>
      <div class="my-3"><Link className="viewdemo viewtest" to="/"> <span>Go To Homepage</span></Link></div>
      </div>
    </div>
  )
}

export default NotFound
