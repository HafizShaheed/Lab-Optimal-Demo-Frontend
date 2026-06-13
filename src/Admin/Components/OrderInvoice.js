import Modal from "react-bootstrap/Modal";
import React, { useState } from "react";
function OrderInvoice() {
    
    const [showModal4, setShowModal4] = useState(false);
    const handleCloseModal4 = () => setShowModal4(false);
    // const handleShowModal4 = () => setShowModal4(true);
  return (
    <div>
      
      {/* Order Invoice modal */}
      <Modal
        className=""
        show={showModal4}
        onHide={handleCloseModal4}
      >
        <Modal.Header closeButton>
          <Modal.Title>Add Product</Modal.Title>
        </Modal.Header>
        <Modal.Body>

        </Modal.Body>
      </Modal>
    </div>
  )
}

export default OrderInvoice
