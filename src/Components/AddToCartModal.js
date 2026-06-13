import { Modal } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";


const AddToCartModal = ({ show, handleClose, item, handleNavigate, }) => {

    return <Modal className="huz-modal logoutmodal" show={show} onHide={handleClose}>
        <Modal.Body>
            <i
                className="fa-solid fa-xmark huz-cncl-mark"
                style={{ background: "#F53546" }}
                onClick={handleClose}
            ></i>
            <h1 className="web-prdct-text text-center">{item?.name}</h1>
            <p className="web-prdct-para">Has been successfully added to your cart</p>
        </Modal.Body>
        <Modal.Footer>
            <Link className="cntnu-shop-btn" to="" onClick={handleClose}>
                Continue Shopping
            </Link>
            <button
                onClick={handleNavigate}
                className="viewdemo viewtest"
            >
                <span className=""> Checkout</span>
            </button>

        </Modal.Footer>
    </Modal>
}

export default AddToCartModal