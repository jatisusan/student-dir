import "./DeleteModal.css";
import Button from "../button/Button";

const DeleteModal = ({ isOpen, onClose, submitHandler }) => {
  if (!isOpen) return null;

  return (
    <div className="delete-modal-overlay">
      <div className="delete-modal-content">
        <h3>Delete Student</h3>
        <p>Are you sure you want to delete this student?</p>
        <div className="delete-actions">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" onClick={submitHandler}>
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
