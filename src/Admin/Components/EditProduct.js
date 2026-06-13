import React from "react";

import useFetch from "../../APIs/Get";


const EditProduct = ({addProduct, setAddProduct}) => {


  const productName = (values) => {
    if (values.length >= 16) {
      return;
    }
    setAddProduct({ ...addProduct, name: values });
  };
  const productshortDescription= (values) => {
    if (values.length > 300) {
      return;
    }
    setAddProduct({ ...addProduct, shortDescription: values });
  };
  const productlongDescription= (values) => {
    if (values.length > 850) {
      return;
    }
    setAddProduct({ ...addProduct, longDescription: values });
  };

  const productQuestion1 = (values) => {
    if (values.length >= 36) {
      return;
    }
    setAddProduct({ ...addProduct, question1: values });
  };

  const productQuestion2 = (values) => {
    if (values.length >= 36) {
      return;
    }
    setAddProduct({ ...addProduct, question2: values });
  };
  const productQuestion3 = (values) => {
    if (values.length >= 36) {
      return;
    }
    setAddProduct({ ...addProduct, question3: values });
  };

  const productAnswer1 = (values) => {
    if (values.length >= 255) {
      return;
    }
    setAddProduct({ ...addProduct, answer1: values });
  };

  const productAnswer2 = (values) => {
    if (values.length >= 255) {
      return;
    }
    setAddProduct({ ...addProduct, answer2: values });
  };

  const productAnswer3 = (values) => {
    if (values.length >= 255) {
      return;
    }
    setAddProduct({ ...addProduct, answer3: values });
  };

  const productestimatedDays = (values) => {
 
    const isNonNegativeNumber = /^\d+$/.test(values) && parseInt(values, 10) >= 0;
  
    if ((isNonNegativeNumber && values.length < 4) || values === "") {
      setAddProduct({ ...addProduct, estimatedDays: values });
    }
  };
  
  const handleTestKitChange = (event) => {
    const isChecked = event.target.checked;

    setAddProduct((prevBuildPrice) => ({
      ...prevBuildPrice,
      testKit: isChecked,
    }));
  };

  const producttestType = (values) => {
    setAddProduct({ ...addProduct, testType: values });
  };

  const { data } = useFetch(
    `${process.env.REACT_APP_BASE_URL}/testType/get`
  );


  return (
    <div>
      <div className="row">
        <div className="col-lg-10">
          <div className="productadminform">
            <div className="form-group">
              <div className="d-flex align-items-center gap-2">
              <label>Product Name  </label> 
              <p className="m-0" style={{fontSize: "12px", color: "#797f82"}}>(Maximum Limit: 15 Characters)</p>
              </div>
              <input type="text" className="form-control"
              value={addProduct?.name}
              onChange={(e)=> productName(e.target.value)}
              placeholder="" />
            </div>
            <div className="form-group">
              <div className="d-flex align-items-center gap-2">
              <label>Product Short Description</label> 
              <p className="m-0" style={{fontSize: "12px",  color: "#797f82"}}>(Maximum Limit: 300 Characters)</p>
              </div>
              <textarea name="" id=""
                value={addProduct?.shortDescription}
                onChange={(e)=> productshortDescription(e.target.value)}
              ></textarea>
            </div>
            <div className="form-group">
              <div className="d-flex align-items-center gap-2">
              <label>Product Long Description</label> 
              <p className="m-0" style={{fontSize: "12px",  color: "#797f82"}}>(Maximum Limit: 850 Characters)</p>
              </div>
              <textarea name="" id=""
                  value={addProduct?.longDescription}
                  onChange={(e)=> productlongDescription(e.target.value)}
              ></textarea>
            </div>
            <div className="form-group">
              <div className="d-flex align-items-center gap-2">
              <label>Heading 1 </label>
              <p className="m-0" style={{fontSize: "12px",  color: "#797f82"}}>(Maximum Limit: 35 Characters)</p>
              </div>
              <input type="text" className="form-control"
              value={addProduct?.question1}
              onChange={(e)=> productQuestion1(e.target.value)}
              placeholder="" />
            </div>
            <div className="form-group">
               <div className="d-flex align-items-center gap-2">
              <label>Answer 1</label>
              <p className="m-0" style={{fontSize: "12px", color: "#797f82"}}>(Maximum Limit: 255 Characters)</p>
              </div>
              <textarea name="" id=""
                value={addProduct?.answer1}
                onChange={(e)=> productAnswer1(e.target.value)}
              ></textarea>
            </div>
            <div className="form-group">
                <div className="d-flex align-items-center gap-2">
              <label>Heading 2 </label>
              <p className="m-0" style={{fontSize: "12px", color: "#797f82"}}>(Maximum Limit: 35 Characters)</p>
              </div>
              <input type="text" className="form-control"
              value={addProduct?.question2}
              onChange={(e)=> productQuestion2(e.target.value)}
              placeholder="" />
            </div>
            <div className="form-group">
              <div className="d-flex align-items-center gap-2">
              <label>Answer 2</label>
              <p className="m-0" style={{fontSize: "12px", color: "#797f82"}}>(Maximum Limit: 255 Characters)</p>
              </div>
              <textarea name="" id=""
                   value={addProduct?.answer2}
                   onChange={(e)=> productAnswer2(e.target.value)}
              ></textarea>
            </div>
            <div className="form-group">
               <div className="d-flex align-items-center gap-2">
              <label>Heading 3 </label>
              <p className="m-0" style={{fontSize: "12px", color: "#797f82"}}>(Maximum Limit: 35 Characters)</p>
              </div>
              <input type="text" className="form-control"
           value={addProduct?.question3}
           onChange={(e)=> productQuestion3(e.target.value)}
              placeholder="" />
            </div>
            <div className="form-group">
               <div className="d-flex align-items-center gap-2">
              <label>Answer 3</label>
              <p className="m-0" style={{fontSize: "12px", color: "#797f82"}}>(Maximum Limit: 255 Characters)</p>
              </div>
              <textarea name="" id=""
                   value={addProduct?.answer3}
                   onChange={(e)=> productAnswer3(e.target.value)}
              ></textarea>
            </div>
            <div className="form-txt">
              <input type="checkbox" 
               checked={addProduct?.testKit}
               onChange={handleTestKitChange}
               />
              <p>Test Kit Included</p>
            </div>
          </div>

          <div className="productadminform">
            <div className="categoriesFilter">
              <div>
                <label htmlFor="">Test Type</label>
                <select
                  value={addProduct?.testType}
                  onChange={(e)=> producttestType(e.target.value)}
                >
                  <option value="">
                  Type of Test
                      </option>
                      {data &&
                        data?.data.map((data) => (
                          <option key={data.id} value={data.id}>
                            {data?.testType}
                          </option>
                        ))}
                </select>
              </div>
              <div className="search-product">
                <label htmlFor="">Estimated Results Days</label>
                <input
                  type="number"
                  inputMode="numeric"
                  placeholder="Results Estimated"
                  value={addProduct?.estimatedDays}
                  onChange={(e)=> productestimatedDays(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
   
    </div>
  );
};

export default EditProduct;
