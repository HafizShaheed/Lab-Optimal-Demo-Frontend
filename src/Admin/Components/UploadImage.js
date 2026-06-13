import React, { useState, useEffect } from "react";
import {useLocation, useNavigate} from "react-router-dom"
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import {getCookie} from "../../assets/helpers/Helpers"
import axios from "axios"

function UploadImage({ setPrimaryImage, setSecondaryImage, primary, secondary, addProduct}) {
  const [status, setStatus] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedsecondaryImage, setSelectedSecondaryImage] = useState(null);
  

  const [pri, setPri] = useState()
  const [sec, setSec] = useState()

  const token = getCookie()

  const location = useLocation()

  const navigate = useNavigate()

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    if (file.size > 5000000) {
      setPopupMessage("Please select an image with a size of at most 5MB");
      setStatus(false);
      setLoading(true);
      return;
    }

    const allowedTypes = ["image/png", "image/jpg", "image/jpeg"];
    if (!allowedTypes.includes(file.type)) {
      setPopupMessage("Please select only PNG, JPG and JPEG images");
      setStatus(false);
      setLoading(true);
      return;
    }

    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {


      if (
        img.width !== 720 ||
        img.height !== 530
      ) {
        setPopupMessage("Primary Image Resolution Should Be 720x530");
        setStatus(false);
        setLoading(true);
        return;
      }
    
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
        setPrimaryImage(file);
        setPri(file)
      };
      reader.readAsDataURL(file);
    };
  };

  const handleSecondarytImageChange = (event) => {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    if (file.size > 5000000) {
      setPopupMessage("Please select an image with a size of at most 5MB");
      setStatus(false);
      setLoading(true);
      return;
    }

    const allowedTypes = ["image/png", "image/jpg", "image/jpeg"];
    if (!allowedTypes.includes(file.type)) {
      setPopupMessage("Please select only PNG, JPG and JPEG images");
      setStatus(false);
      setLoading(true);
      return;
    }

    const img = new Image();
    
    img.src = URL.createObjectURL(file);
    img.onload = () => {

      
      if (
        img.width !== 720 ||
        img.height !== 530
      ) {
        setPopupMessage("Secondary Image Resolution Should Be 720x530");
        setStatus(false);
        setLoading(true);
        return;
      }
    
     
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedSecondaryImage(reader.result);
        setSecondaryImage(file);
        setSec(file)
      };
      reader.readAsDataURL(file);
    };

  };

  const handleSave = async () => {
    try{
      const formData = new FormData();
      if(!pri)
      {
        formData.append("primary_image", addProduct.primaryImagePath)
      }
      else{
        formData.append("primary_image", pri)
      }
      if(!sec)
      {
        setSec(addProduct.secondaryImagePath)
      }
      else{
        formData.append("secondary_image", sec)
      }

      const res = await axios.patch(`${process.env.REACT_APP_BASE_URL}/product/main/editImage/${addProduct.id}`, formData ,{
        headers: {
          Authorization: token
        }
      })

      setPopupMessage("Images have been updated");
        setStatus(true);
        setLoading(true);
        return;



    }
    catch(err)
    {
    }
  }

  
  useEffect(() => {
    if (location.pathname === "/editProducts") {
      setSelectedImage(primary);
      setSelectedSecondaryImage(secondary);
    }
  }, [location.pathname, primary, secondary]);
  
  return (
    <div>
      <div className="row">
        <div className="col-lg-8">
          <div className="productadminform">
            <div className="form-group uploadimg uploadimg2">
              <label>Product Image</label>
              <div>
                <label htmlFor="imageInput">
                  <div className="img-adminproduct"
                    style={{
                      width: "400px",
                      height: "400px",
                      border: "1px solid #707070",
                      backgroundColor: "#f1f0ef",
                      position: "relative",
                    }}
                  >
                    {selectedImage ? (
                      <img
                      className="form-group uploadimg"
                        src={selectedImage}
                        alt="Selected"
                        style={{
                          width: "400px",
                          height: "400px",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                        }}
                      >
                        <span className="plus-icon-img" style={{ fontSize: "60px", cursor: "pointer", backgroundColor: "#8b95a8", color: "#f1f0ef", padding: "4px 20px", borderRadius: "50%" }}>
                          +
                        </span>
                      </div>
                    )}
                  </div>
                </label>
                <input
                  type="file"
                  id="imageInput"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleImageChange}
                />
              </div>
            </div>

            <div className="form-group uploadimg">
              <label className="second-label-2">Secondary Image</label>
             <div>
                <label htmlFor="imageInputTwo">
                  <div className="img-adminproduct"
                    style={{
                      width: "400px",
                      height: "400px",
                      border: "1px solid #707070",
                      backgroundColor: "#f1f0ef",
                      position: "relative",
                    }}
                  >
                    {selectedsecondaryImage ? (
                      <img
                      className="form-group uploadimg"
                        src={selectedsecondaryImage}
                        alt="Selected"
                        style={{
                          width: "400px",
                          height: "400px",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                        }}
                      >
                        <span className="plus-icon-img" style={{ fontSize: "60px", cursor: "pointer", backgroundColor: "#8b95a8", color: "#f1f0ef", padding: "4px 20px", borderRadius: "50%" }}>
                          +
                        </span>
                      </div>
                    )}
                  </div>
                </label>
                <input
                  type="file"
                  id="imageInputTwo"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleSecondarytImageChange}
                />
              </div>
            </div>
            {location.pathname === "/editProducts" ? <button className="mb-5 biomarkeraddbtn" onClick={handleSave}>
              Save
            </button> : <></> }
          </div>
        </div>
      </div>
      {loading && (
        <ErrorPopup
          text={popupMessage}
          setText={setPopupMessage}
          status={status}
          handleShow={setLoading}
        />
      )}
    </div>
  );
}

export default UploadImage;
