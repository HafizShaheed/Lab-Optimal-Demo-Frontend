import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

import { Modal } from "react-bootstrap";
import ErrorPopup from "../../Components/Popups/ErrorPopup";

const FaqsProducts = ({ addProduct, setAddProduct }) => {
  const [show, setShow] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [count, setCount] = useState(1);
  const [error, setError] = useState(false);
  const [text, setText] = useState("");

  const questionRef = useRef();
  const answerRef = useRef();
  const editQuestionRef = useRef();
  const editAnswerRef = useRef();


  const handleShow = (question, answer) => {
    setShow(true);
    setSelectedQuestion(question);
    setSelectedAnswer(answer);
  };

  const handleClose = () => {
    setShow(false);
    setSelectedQuestion("");
    setSelectedAnswer("");
  };

  const addNewFaq = () => {
    const newQuestion = questionRef.current.value.trim();
    const newAnswer = answerRef.current.value.trim();

    if (newQuestion.length > 110) {
      setText("Maximum Limit: Kindly add question within 110 characters.");
      setError(true);
      return;
    }

    if (newAnswer.length > 480) {
      setText("Maximum Limit: Kindly add answer within 480 characters.");
      setError(true);
      return;
    }

    if (newQuestion && newAnswer && addProduct?.questions.length < 5) {
      const questionObject = {
        question_id: count,
        question_text: newQuestion,
      };
      const answerObject = {
        answer_id: count,
        answer_text: newAnswer,
      };

      setCount((prevCount) => prevCount + 1);

      setAddProduct({
        ...addProduct,
        questions: [...addProduct.questions, questionObject],
        answers: [...addProduct.answers, answerObject],
      });

      questionRef.current.value = "";
      answerRef.current.value = "";
    }
  };

  const editFaq = () => {
    const updatedQuestion = editQuestionRef.current.value.trim();
    const updatedAnswer = editAnswerRef.current.value.trim();

    if (updatedQuestion.length > 90) {
      setText("Maximum Limit: Kindly add Question within 90 characters.");
      setError(true);
      return;
    }

    if (updatedAnswer.length > 90) {
      setText("Maximum Limit: Kindly add Answer within 90 characters.");
      setError(true);
      return;
    }

    if (
      updatedQuestion &&
      selectedQuestion &&
      updatedAnswer &&
      selectedAnswer
    ) {
      const updatedQuestions = addProduct.questions.map((question) =>
        question.question_id === selectedQuestion.question_id
          ? { ...question, question_text: updatedQuestion }
          : question
      );

      const updatedAnswers = addProduct.answers.map((answer) =>
        answer.answer_id === selectedAnswer.answer_id
          ? { ...answer, answer_text: updatedAnswer }
          : answer
      );

      setAddProduct({
        ...addProduct,
        questions: updatedQuestions,
        answers: updatedAnswers,
      });

      handleClose();
    }
  };

  const deleteInstruction = (questionId) => {
    const updatedQuestions = addProduct.questions.filter(
      (question) => question.question_id !== questionId
    );

    const updatedAnswers = addProduct.answers.filter(
      (answer) => answer.answer_id !== questionId
    );

    setAddProduct({
      ...addProduct,
      questions: updatedQuestions,
      answers: updatedAnswers,
    });
  };

  return (
    <div>
      <div className="row">
        <div
          className="col-lg-12 FaqInstruction"
          style={{ marginBottom: "30px" }}
        >
          <div className="Add-new-test show">
            <div className="blood-test-row">
              <ul>
                <li>S.No</li>
                <li>Questions</li>
                <li>Answers</li>
                <li>Action</li>
              </ul>
            </div>
            <div className="blood-test-body">
              {addProduct?.questions?.map((question, index) => (
                <div className="blood-test-row" key={index}>
                  <ul>
                    <li>{index + 1}</li>
                    <li>{question.question_text}</li>
                    <li>{addProduct?.answers[index].answer_text}</li>
                    <li>
                      <Link
                        to=""
                        onClick={() =>
                          handleShow(question, addProduct?.answers[index])
                        }
                      >
                        <i className="fa-solid fa-pencil"></i>
                      </Link>
                      <Link
                        to=""
                        onClick={() => deleteInstruction(question.question_id)}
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
          {addProduct?.questions.length >= 5 ? (
            <></>
          ) : (
            <div className="productadminform">
              <div className="form-group">
                <div className="d-flex align-items-center gap-2">
                  <label>Question </label>
                  <p
                    className="m-0"
                    style={{ fontSize: "12px", color: "#797f82" }}
                  >
                    (Maximum Limit: 110 Characters)
                  </p>
                </div>
                <textarea
                  name=""
                  id=""
                  placeholder=""
                  style={{ height: "200px" }}
                  ref={questionRef}
                ></textarea>
              </div>
              <div className="form-group">
                <div className="d-flex align-items-center gap-2">
                  <label>Answer </label>
                  <p
                    className="m-0"
                    style={{ fontSize: "12px", color: "#797f82" }}
                  >
                    (Maximum Limit: 480 Characters)
                  </p>
                </div>
                <textarea
                  name=""
                  id=""
                  placeholder=""
                  style={{ height: "300px" }}
                  ref={answerRef}
                ></textarea>
              </div>
              <div
                className="biomarkerbtn long-tx"
                style={{ paddingBottom: "0" }}
              >
                <button onClick={addNewFaq}>Add New FAQ</button>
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


      {/* Edit modal */}
      <Modal
        className="logoutmodal add-marker-modal"
        show={show}
        onHide={handleClose}
      >
        <Modal.Body>
          <form action="" className="productadminform">
            <div className="form-group">
              <label>Question</label>
              <textarea
                ref={editQuestionRef}
                defaultValue={selectedQuestion?.question_text}
                name=""
                id=""
                placeholder="Question"
              ></textarea>
            </div>
            <div className="form-group">
              <label>Answer</label>
              <textarea
                ref={editAnswerRef}
                defaultValue={selectedAnswer?.answer_text}
                name=""
                id=""
                placeholder="Description"
              ></textarea>
            </div>
            <div className="biomarkerbtn">
              <Link to="" onClick={editFaq}>
                Update
              </Link>
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default FaqsProducts;
