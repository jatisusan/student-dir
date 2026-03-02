import "./StudentForm.css";
import { useState } from "react";
import Button from "../button/Button";
import { MdClose } from "react-icons/md";

const StudentForm = ({ isOpen, onClose, submitHandler }) => {
  const [formData, setFormData] = useState({
    name: "",
    course: "",
    grade: "",
    isPresent: false,
    image: "",
    semester: "",
  });

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <MdClose onClick={onClose} className="close-icon" />

        <div className="header">
          <h2>Add New Student</h2>
          <p>Fill in the details below to add a new student.</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitHandler(formData);
            onClose();
          }}
        >
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              required
              value={formData.name}
              placeholder="e.g. John Doe"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>
          <div className="form-group">
            <label htmlFor="course">Course:</label>
            <input
              type="text"
              id="course"
              required
              value={formData.course}
              placeholder="e.g. B.Sc.CSIT"
              onChange={(e) =>
                setFormData({ ...formData, course: e.target.value })
              }
            />
          </div>
          <div className="form-group">
            <label htmlFor="semester">Semester:</label>
            <input
              type="text"
              id="semester"
              required
              value={formData.semester}
              placeholder="e.g. 5th"
              onChange={(e) =>
                setFormData({ ...formData, semester: e.target.value })
              }
            />
          </div>
          <div className="form-group">
            <label htmlFor="grade">Grade:</label>
            <input
              type="number"
              id="grade"
              required
              value={formData.grade}
              placeholder="e.g. 90"
              onChange={(e) =>
                setFormData({ ...formData, grade: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <label htmlFor="image">Image:</label>
            <input
              type="text"
              id="image"
              required
              value={formData.image}
              placeholder="e.g. https://randomuser.me/api/portraits/men/1.jpg"
              onChange={(e) =>
                setFormData({ ...formData, image: e.target.value })
              }
            />
          </div>

          <Button
            variant="primary"
            type="submit"
            additionalStyles={{ width: "100%", marginTop: "var(--space-lg)" }}
          >
            Add Student
          </Button>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;
