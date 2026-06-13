import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

import { Modal } from "react-bootstrap";
import ErrorPopup from "../../Components/Popups/ErrorPopup";

const TestInstructions = ({ addProduct, setAddProduct }) => {
  const [show, setShow] = useState(false);
  const [selectedInstruction, setSelectedInstruction] = useState(null);
  const [count, setCount] = useState(1);
  const [error, setError] = useState(false);
  const [text, setText] = useState("");

  const handleShow = (instruction) => {
    setShow(true);
    setSelectedInstruction(instruction);
  };

  const handleClose = () => {
    setShow(false);
    setSelectedInstruction("");
  };

  const instructionRef = useRef();
  const editInstructionRef = useRef();

  const addNewInstruction = () => {
    const newInstruction = instructionRef.current.value.trim();

    if (newInstruction.length > 90) {
      setText("Maximum Limit: Kindly add instruction within 90 characters.");
      setError(true);
      return;
    }

    if (newInstruction && addProduct.testInstructions.length < 4) {
      const instructionObject = {
        test_instruction_id: count,
        test_instruction: newInstruction,
      };

      setCount((prevCount) => prevCount + 1);

      setAddProduct({
        ...addProduct,
        testInstructions: [...addProduct.testInstructions, instructionObject],
      });

      instructionRef.current.value = "";
    }
  };

  const editInstruction = () => {
    const updatedInstruction = editInstructionRef.current.value.trim();

    if (updatedInstruction.length > 90) {
      setText("Maximum Limit: Kindly add instruction within 90 characters.");
      setError(true);
      return;
    }

    if (updatedInstruction && selectedInstruction) {
      const updatedInstructions = addProduct.testInstructions.map(
        (instruction) =>
          instruction.test_instruction_id ===
          selectedInstruction.test_instruction_id
            ? { ...instruction, test_instruction: updatedInstruction }
            : instruction
      );

      setAddProduct({
        ...addProduct,
        testInstructions: updatedInstructions,
      });

      handleClose();
    }
  };

  const deleteInstruction = (instructionId) => {
    const updatedInstructions = addProduct.testInstructions.filter(
      (instruction) => instruction.test_instruction_id !== instructionId
    );

    setAddProduct({
      ...addProduct,
      testInstructions: updatedInstructions,
    });
  };

  return (
    <div>
      <div className="row">
        <div className="col-lg-12" style={{ marginBottom: "30px" }}>
          <div className={`Add-new-test show`}>
            <div className="blood-test-row">
              <ul>
                <li>S.No</li>
                <li>Instruction</li>
                <li>Action</li>
              </ul>
            </div>
            <div className="blood-test-body">
              {addProduct?.testInstructions?.map((instruction, index) => (
                <div className="blood-test-row" key={index}>
                  <ul>
                    <li>{index + 1}</li>
                    <li>{instruction.test_instruction}</li>
                    <li>
                      <Link to="" onClick={() => handleShow(instruction)}>
                        <i className="fa-solid fa-pencil"></i>
                      </Link>
                      <Link
                        to=""
                        onClick={() =>
                          deleteInstruction(instruction.test_instruction_id)
                        }
                      >
                        <i className="fa-solid fa-trash"></i>
                      </Link>
                    </li>
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-10">
          {addProduct.testInstructions.length >= 4 ? (
            <></>
          ) : (
            <div className="productadminform">
              <div className="form-group">
                <div className="d-flex align-items-center gap-2">
                  <label>Instruction </label>
                  <p
                    className="m-0"
                    style={{ fontSize: "12px", color: "#797f82" }}
                  >
                    (Maximum Limit: 90 Characters)
                  </p>
                </div>
                <textarea
                  name=""
                  id=""
                  ref={instructionRef}
                  placeholder=""
                  style={{ height: "350px" }}
                ></textarea>
              </div>
              <div
                className="biomarkerbtn long-tx"
                style={{ paddingBottom: "0" }}
              >
                <button onClick={addNewInstruction}>
                  Add New Test Instruction
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      {error && (
        <ErrorPopup
          handleShow={setError}
          text={text}
          setText={setText}
          status={false}
        />
      )}

      {/* delete modal */}
      <Modal
        className="logoutmodal add-marker-modal"
        show={show}
        onHide={handleClose}
      >
        <Modal.Body>
          <form action="" className="productadminform">
            <div className="form-group">
              <label>Instruction</label>
              <textarea
                name=""
                id=""
                ref={editInstructionRef}
                defaultValue={selectedInstruction?.test_instruction}
                placeholder="Description"
              ></textarea>
            </div>
            <div className="biomarkerbtn">
              <Link to="" onClick={editInstruction}>
                Update
              </Link>
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default TestInstructions;
