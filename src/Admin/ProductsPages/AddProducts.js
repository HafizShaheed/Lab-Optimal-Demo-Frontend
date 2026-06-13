import React, { useState, useEffect } from "react";
import Sidebar from "../../Components/Sidebar";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Modal } from "react-bootstrap";
import Tabs from "react-bootstrap/Tabs";
import Tab from "react-bootstrap/Tab";
import EditProduct from "../Components/EditProduct";
import SkuProduct from "../Components/SkuProduct";
import TestPanel from "../Components/TestPanel";
import ProductLinks from "../Components/ProductLinks";
import ProductCategories from "../Components/ProductCategories";
import TestInstructions from "../Components/TestInstructions";
import UploadImage from "../Components/UploadImage";
import printicon from "../../assets/images/printicon.png";
import forwardicon from "../../assets/images/forwardicon.png";
import useFetch from "../../APIs/Get";
import axios from "axios";
import { getCookie } from "../../assets/helpers/Helpers";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import FaqsProducts from "../Components/FaqsProducts";
function AddProducts() {
  const [addProduct, setAddProduct] = useState({
    id: 0,
    name: "",
    shortDescription: "",
    longDescription: "",
    testKit: false,
    testType: "",
    estimatedDays: "",
    regularPrice: "",
    salePrice: "",
    sku: "",
    question1: "",
    question2: "",
    question3: "",
    answer1: "",
    answer2: "",
    answer3: "",
    testInstructions: [],
    questions: [],
    answers: [],
    categories: [],
    testPanel: [{ id: 0, name: "", description: "", biomarkers: [] }],
    links: [],
  });

  const [primaryImage, setPrimaryImage] = useState();
  const [secondaryImage, setSecondaryImage] = useState();
  const [show, setShow] = useState(false);
  const [error, setError] = useState(false);
  const [text, setText] = useState("");
  const [status, setStatus] = useState(false);
  const [primary, setPrimary] = useState();
  const [secondary, setSecondary] = useState();
  const [activeTab, setActiveTab] = useState(1);
  const [event, setEvent] = useState(1);

  const handleTabSelect = (key) => {
    setActiveTab(key);
    setEvent(key);
  };

  const handleBackButtonClick = () => {
    if (activeTab > 1) {
      setActiveTab(activeTab - 1);
    }
  };

  const token = getCookie();

  const navigate = useNavigate();

  const location = useLocation();

  const handleClose = () => setShow(false);

  const validateTestPanels = (testPanels) => {
    for (const panel of testPanels) {
      if (
        !panel?.name ||
        !panel?.description ||
        panel?.biomarkers?.length === 0
      ) {
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async () => {
    if (location.pathname === "/addProducts") {
      try {
        const instructionString = addProduct.testInstructions
          .map((item) => String(item.test_instruction))
          .join("^^^");

        const questionString = addProduct.questions
          .map((item) => String(item.question_text))
          .join("^^^");

        const answerString = addProduct.answers
          .map((item) => String(item.answer_text))
          .join("^^^");

        if (!validateTestPanels(addProduct.testPanel)) {
          setError(true);
          setText("Kindly add & save test panels");
          setStatus(false);
          return;
        }

        if (
          !addProduct.name ||
          !addProduct.estimatedDays ||
          !addProduct.regularPrice ||
          !addProduct.shortDescription ||
          !addProduct.longDescription ||
          !instructionString ||
          !questionString ||
          !answerString ||
          addProduct.links.length < 1 ||
          addProduct.categories.length < 1 ||
          !addProduct.testType ||
          !primaryImage ||
          !secondaryImage ||
          !addProduct.question1 ||
          !addProduct.question2 ||
          !addProduct.question3 ||
          !addProduct.answer1 ||
          !addProduct.answer2 ||
          !addProduct.answer3 ||
          addProduct?.testPanel?.length < 1
        ) {
          setError(true);
          setText("Kindly fill all the fields");
          setStatus(false);
          return;
        }

        if (addProduct.testInstructions.length <= 3) {
          setError(true);
          setText("Minimum Instruction 4 are required");
          setStatus(false);
          return;
        }

        if (addProduct.questions.length <= 4) {
          setError(true);
          setText("Minimum 5 FAQs are required");
          setStatus(false);
          return;
        }

        if (
          addProduct.shortDescription.length < 115 ||
          addProduct.shortDescription.length > 300
        ) {
          setError(true);
          setText(
            "Kindly enter short description value with a minimum of 115 characters and a maximum of 300 characters"
          );
          setStatus(false);
          return;
        }

        if (
          addProduct.longDescription.length < 500 ||
          addProduct.longDescription.length > 850
        ) {
          setError(true);
          setText(
            "Kindly enter long description value with a minimum of 500 characters and a maximum of 850 characters"
          );
          setStatus(false);
          return;
        }

        const formData = new FormData();
       
        formData.append("name", addProduct.name);
        formData.append("estimatedDays", addProduct.estimatedDays);
        formData.append("regularPrice", formatDecimal(addProduct.regularPrice));
        formData.append("salePrice", formatDecimal(addProduct.salePrice));
        formData.append("sku", addProduct.sku);
        formData.append("testKit", addProduct.testKit);
        formData.append("shortDescription", addProduct.shortDescription);
        formData.append("longDescription", addProduct.longDescription);
        formData.append("testInstructions", instructionString);
        formData.append("questions", questionString);
        formData.append("answers", answerString);
        formData.append("links", addProduct.links);
        formData.append("categories", addProduct.categories);
        formData.append("testType", addProduct.testType);
        formData.append("primary_image", primaryImage);
        formData.append("secondary_image", secondaryImage);
        formData.append("question1", addProduct?.question1);
        formData.append("question2", addProduct?.question2);
        formData.append("question3", addProduct?.question3);
        formData.append("answer1", addProduct?.answer1);
        formData.append("answer2", addProduct?.answer2);
        formData.append("answer3", addProduct?.answer3);

        addProduct.testPanel.forEach((panel, index) => {
          formData.append(`testPanel[${index}][id]`, panel.id);
          formData.append(`testPanel[${index}][name]`, panel.name);
          formData.append(
            `testPanel[${index}][description]`,
            panel.description
          );
          formData.append(`testPanel[${index}][biomarkers]`, panel.biomarkers);
        });

        const res = await axios.post(
          `${process.env.REACT_APP_BASE_URL}/product/main/add`,
          formData,
          {
            headers: {
              Authorization: token,
            },
          }
        );

        if (res.status === 201 || res.status === 200) {
        

          setError(true);
          setText("Form submitted succesfully");
          setStatus(false);

          setAddProduct({
            name: "",
            shortDescription: "",
            longDescription: "",
            testKit: false,
            testType: "",
            estimatedDays: "",
            regularPrice: "",
            salePrice: "",
            sku: "",
            question1: "",
            question2: "",
            question3: "",
            answer1: "",
            answer2: "",
            answer3: "",
            testInstructions: [],
            questions: [],
            answers: [],
            testPanel: [{ id: 0, name: "", description: "", biomarkers: [] }],
            links: [],
            categories: [],
          });

          setPrimaryImage();
          setSecondaryImage();
          setTimeout(() => {
            navigate("/adminProduct");
          }, 2000);
        }
      } catch (err) {
        if (err?.response?.data?.message === "This product already exists") {
          setError(true);
          setText("Product with this name already exists");
          setStatus(false);
        } else if (
          err?.response?.data?.message === "Test Panel Already exists"
        ) {
          setError(true);
          setText("Test Panel With The Same Name Already Exists");
          setStatus(false);
        } else if (err?.response?.status === 401) {
          setError(true);
          setText("Unauthorized");
          setStatus(false);

          navigate("/login");
        } else {
          setError(true);
          setText("Error Occured");
          setStatus(false);
        }
      }
    } else {
      try {
        const instructionString = addProduct.testInstructions
          .map((item) => String(item.test_instruction))
          .join("^^^");

        const questionString = addProduct.questions
          .map((item) => String(item.question_text))
          .join("^^^");

        const answerString = addProduct.answers
          .map((item) => String(item.answer_text))
          .join("^^^");

        if (!validateTestPanels(addProduct.testPanel)) {
          setError(true);
          setText("Kindly add & save test panels");
          setStatus(false);
          return;
        }

        if (
          !addProduct.name ||
          !addProduct.estimatedDays ||
          !addProduct.regularPrice ||
          !addProduct.shortDescription ||
          !addProduct.longDescription ||
          !instructionString ||
          !questionString ||
          !answerString ||
          addProduct.links.length < 1 ||
          addProduct.categories.length < 1 ||
          !addProduct.testType ||
          !addProduct.question1 ||
          !addProduct.question2 ||
          !addProduct.question3 ||
          !addProduct.answer1 ||
          !addProduct.answer2 ||
          !addProduct.answer3 ||
          addProduct?.testPanel?.length < 1
        ) {
          setError(true);
          setText("Kindly fill all the fields");
          setStatus(false);
          return;
        }
        if (addProduct.testInstructions.length <= 3) {
          setError(true);
          setText("Minimum Instruction 4 are required");
          setStatus(false);
          return;
        }
        if (addProduct.questions.length <= 4) {
          setError(true);
          setText("Minimum 5 FAQs are required");
          setStatus(false);
          return;
        }

        if (
          addProduct.shortDescription.length < 115 ||
          addProduct.shortDescription.length > 300
        ) {
          setError(true);
          setText(
            "Kindly enter short description value with a minimum of 115 characters and a maximum of 300 characters"
          );
          setStatus(false);
          return;
        }

        if (
          addProduct.longDescription.length < 500 ||
          addProduct.longDescription.length > 850
        ) {
          setError(true);
          setText(
            "Kindly enter long description value with a minimum of 500 characters and a maximum of 850 characters"
          );
          setStatus(false);
          return;
        }

        const productObject = {
          name: addProduct.name,
          estimatedDays: addProduct.estimatedDays,
          regularPrice: addProduct.regularPrice,
          salePrice: addProduct.salePrice,
          sku: addProduct.sku,
          testKit: addProduct.testKit,
          shortDescription: addProduct.shortDescription,
          longDescription: addProduct.longDescription,
          testInstructions: instructionString,
          questions: questionString,
          answers: answerString,
          links: addProduct.links,
          categories: addProduct.categories,
          testType: addProduct.testType,
          question1: addProduct?.question1,
          question2: addProduct?.question2,
          question3: addProduct?.question3,
          answer1: addProduct?.answer1,
          answer2: addProduct?.answer2,
          answer3: addProduct?.answer3,

          testPanel: addProduct.testPanel.map((panel) => ({
            id: panel.id,
            name: panel.name,
            description: panel.description,
            biomarkers: panel.biomarkers,
          })),
        };

        const res = await axios.post(
          `${process.env.REACT_APP_BASE_URL}/product/main/edit/${addProduct.id}`,
          productObject,
          {
            headers: {
              Authorization: token,
            },
          }
        );

        if (res.status === 200) {
          setError(true);
          setText("Form submitted succesfully");
          setStatus(false);

          setTimeout(() => {
            setAddProduct({
              name: "",
              shortDescription: "",
              longDescription: "",
              testKit: false,
              testType: "",
              estimatedDays: "",
              regularPrice: "",
              salePrice: "",
              sku: "",
              question1: "",
              question2: "",
              question3: "",
              answer1: "",
              answer2: "",
              answer3: "",
              testInstructions: [],
              questions: [],
              answers: [],
              testPanel: [{ id: 0, name: "", description: "", biomarkers: [] }],
              links: [],
              categories: [],
            });

            setPrimaryImage();
            setSecondaryImage();
            navigate("/adminProduct");
          }, 2000);
        }
      } catch (err) {
        console.error(err);
        if (err?.response?.data?.message === "This product already exists") {
          setError(true);
          setText("Product with this name already exists");
          setStatus(false);
        } else if (
          err?.response?.data?.message === "Test Panel Already exists"
        ) {
          setError(true);
          setText("Test Panel With The Same Name Already Exists");
          setStatus(false);
        } else if (err?.response?.status === 401) {
          setError(true);
          setText("Unauthorized");
          setStatus(false);

          navigate("/login");
        } else {
          setError(true);
          setText("Error Occured");
          setStatus(false);
        }
      }
    }
  };

  function formatDecimal(value) {
    // Check if the value is a valid number
    if (!isNaN(parseFloat(value))) {
      // Use toFixed to always have two decimal places
      return parseFloat(value).toFixed(2);
    } else {
      // Handle invalid values, you may choose to return 0.00 or handle it differently
      return "0.00";
    }
  }

  const handleEvent = () => {
    if (event === 1) {
      navigate("/adminProduct");
    } else {
      setEvent((prevEvent) => prevEvent - 1);
    }
  };

  useEffect(() => {
    if (location.state) {
      const value = location.state;

      const list = [];

      value?.links.map((item) => {
        list.push(item.id);
      });

      const list2 = [];
      value?.productCategories.map((item) => {
        list2.push(item.id);
      });

      const ins = value?.instructions.split("^^^");

      const obj = ins.map((item, index) => ({
        test_instruction: item,
        test_instruction_id: index + 10,
      }));

      const ques = value?.questions.split("^^^");

      const quesObj = ques.map((item, index) => ({
        question_text: item,
        question_id: index + 10,
      }));

      const ans = value?.answers.split("^^^");

      const ansObj = ans.map((item, index) => ({
        answer_text: item,
        answer_id: index + 10,
      }));

      setAddProduct({
        ...addProduct,
        id: value.id,
        name: value.name,
        shortDescription: value?.shortDescription,
        longDescription: value?.longDescription,
        testKit: value?.testKit,
        testType: value?.testType?.id,
        estimatedDays: value?.estimatedDays,
        regularPrice: value?.regularPrice,
        salePrice: value?.salePrice,
        sku: value?.sku,
        question1: value?.Question1,
        question2: value?.Question2,
        question3: value?.Question3,
        answer1: value?.Answer1,
        answer2: value?.Answer2,
        answer3: value?.Answer3,
        links: list,
        categories: list2,
        testInstructions: obj,
        questions: quesObj,
        answers: ansObj,
        testPanel: value?.testPanels,
      });

      setPrimary(
        `${process.env.REACT_APP_BASE_URL}/user-images/${value?.primaryImagePath}`
      );
      setSecondary(
        `${process.env.REACT_APP_BASE_URL}/user-images/${value?.secondaryImagePath}`
      );
    }
  }, []);

  return (
    <div className="dashboards product-admin">
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side   equal-height
">
            <div className="d-flex justify-content-between">
              <h1 className="mean-admin-title" style={{ fontWeight: "600" }}>
                {location.pathname === "/addProducts" ? "Add" : "Edit"} Product
              </h1>

              <div className="icon-pr-fr align-items-center">
                <button onClick={handleSubmit}>
                  {" "}
                  <img src={printicon} />
                </button>
                <Link to="/adminProduct" onClick={handleEvent}>
                  {" "}
                  <img
                    src={forwardicon}
                    onClick={handleBackButtonClick}
                    alt=""
                  />
                </Link>
              </div>
            </div>
            <div className="addproduct-tabs ">
              <Tabs
                defaultActiveKey={1}
                activeKey={activeTab}
                onSelect={handleTabSelect}
                id="uncontrolled-tab-example"
              >
                <Tab eventKey={1} title="General">
                  <EditProduct
                    addProduct={addProduct}
                    setAddProduct={setAddProduct}
                  />
                </Tab>
                <Tab eventKey={2} title="Data">
                  <SkuProduct
                    addProduct={addProduct}
                    setAddProduct={setAddProduct}
                  />
                </Tab>
                <Tab eventKey={3} title="Test Panel">
                  <TestPanel
                    addProduct={addProduct}
                    setAddProduct={setAddProduct}
                    testPanel={addProduct.testPanel}
                  />
                </Tab>
                <Tab eventKey={4} title="Categories">
                  <ProductCategories
                    addProduct={addProduct}
                    setAddProduct={setAddProduct}
                  />
                </Tab>
                <Tab eventKey={5} title="Tags">
                  <ProductLinks
                    addProduct={addProduct}
                    setAddProduct={setAddProduct}
                  />
                </Tab>
                <Tab eventKey={6} title="Test Instructions">
                  <TestInstructions
                    addProduct={addProduct}
                    setAddProduct={setAddProduct}
                  />
                </Tab>
                <Tab eventKey={7} title="FAQs">
                  <FaqsProducts
                    addProduct={addProduct}
                    setAddProduct={setAddProduct}
                  />
                </Tab>
                <Tab eventKey={8} title="Image">
                  <UploadImage
                    addProduct={addProduct}
                    setPrimaryImage={setPrimaryImage}
                    setSecondaryImage={setSecondaryImage}
                    primary={primary}
                    secondary={secondary}
                  />
                </Tab>
              </Tabs>
            </div>
          </section>
        </div>
        {error && (
          <ErrorPopup
            text={text}
            setText={setText}
            handleShow={setError}
            status={status}
          />
        )}
      </div>

      {/* delete modal */}
      <Modal
        className="logoutmodal delet-modale"
        show={show}
        onHide={handleClose}
      >
        <Modal.Body>
          <h1>Do you want to remove this practitioner?</h1>
        </Modal.Body>
        <Modal.Footer>
          <Link to="" onClick={handleClose}>
            No
          </Link>
          <Link to="" onClick={handleClose}>
            Yes
          </Link>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default AddProducts;
