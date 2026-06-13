import React, {useState} from "react";
import ErrorPopup from "../../Components/Popups/ErrorPopup";

const SkuProduct = ({addProduct, setAddProduct}) => {
  const [status, setStatus] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const productRegularPirce = (values) => {
    if (values.length >= 9) {
      return;
    }

    if (parseFloat(addProduct?.salePrice) > parseFloat(values)) {
      setPopupMessage("Sorry, sale price cannot be greater than regular price.");
      setStatus(false);
      setLoading(true);
      return;
    }
 
    setAddProduct({ ...addProduct, regularPrice: values });
  };

  const productSalePrice = (values) => {
    if (values.length >= 9) {
      return;
    }
    if (parseFloat(addProduct?.regularPrice) < parseFloat(values)) {
      setPopupMessage("Sorry, sale price cannot be greater than regular price.");
      setStatus(false);
      setLoading(true);
      return;
    }
    setAddProduct({ ...addProduct, salePrice: values });
  };

  
  return (
    <div>
      <div className="row skurow">
        <div className="col-lg-10">
          <form action="" className="productadminform">
            <div className="form-group">
              <label>Regular Price:</label>
              <input type="number" className="form-control"
                value={addProduct?.regularPrice}
                onChange={(e) => productRegularPirce(e?.target.value)}
              placeholder="" />
            </div>

            <div className="form-group">
              <label>Sale Price:</label>
              <input type="number" className="form-control" 
                value={addProduct?.salePrice}
                onChange={(e) => productSalePrice(e?.target.value)}
              placeholder="" />
            </div>
          </form>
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
};

export default SkuProduct;
