import { GiQueenCrown } from "react-icons/gi";
import Badge from "./badge/Badge";
import Button from "./button/Button";
import { HiArrowPath } from "react-icons/hi2";
import { MdOutlineRemoveCircleOutline } from "react-icons/md";

const Card = ({ student, handleUpdateStatus, onRequestDelete }) => {
  const { id, name, image, course, semester, grade, isPresent } = student;
  return (
    <div key={id} className="student-card">
      
      <div style={{ position: "relative" }}>
        <img src={image} alt={name} />
        {grade > 90 && (
          <div className="top-badge">
            <Badge
              text={<GiQueenCrown />}
              variant="warning"
              additionalStyles={{ borderRadius: "50%", aspectRatio: "1/1" }}
            />
          </div>
        )}
      </div>

      <div className="card-desc">
        <h3>{name}</h3>
        <p className="student-meta">{course}</p>
        <p className="student-meta">Semester: {semester}</p>
        <p className="student-meta">Grade: {grade}</p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <Badge
            text={isPresent ? "Present" : "Absent"}
            variant={isPresent ? "success" : "neutral"}
          />
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleUpdateStatus(id)}
          >
            <HiArrowPath />
          </Button>
        </div>
      </div>

      <div className="delete-icon">
        <Button
          variant="none"
          onClick={() => onRequestDelete(id)}
        >
          <MdOutlineRemoveCircleOutline />
        </Button>
      </div>
    </div>
  );
};

export default Card;
