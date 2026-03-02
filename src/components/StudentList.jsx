import { FaPlus } from "react-icons/fa";
import { students } from "../constants";
import Button from "./button/Button";
import { useState } from "react";
import StudentForm from "./form/StudentForm";
import Card from "./Card";
import DeleteModal from "./modal/DeleteModal";

const StudentList = ({ view, filter, sort, query }) => {
  const [studentsData, setStudentsData] = useState(students);
  const filteredStudents = studentsData.filter((student) => {
    if (filter === "present") return student.isPresent;
    else if (filter === "absent") return !student.isPresent;
    else return true;
  });

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sort === "name") return a.name.localeCompare(b.name);
    if (sort === "grade") return a.grade - b.grade;
  });

  const searchedStudents = sortedStudents.filter((student) => {
    return student.name.toLowerCase().includes(query.toLowerCase());
  });

  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleAddStudent = (newStudent) => {
    const updatedStudents = [
      ...studentsData,
      { id: studentsData.length + 1, ...newStudent },
    ];
    setStudentsData(updatedStudents);
  };

  const handleUpdateStatus = (id) => {
    const updatedStudents = studentsData.map((student) => {
      if (student.id === id)
        return { ...student, isPresent: !student.isPresent };
      else return student;
    });
    setStudentsData(updatedStudents);
  };

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const handleDeleteStudent = () => {
    const updatedStudents = studentsData.filter(
      (student) => student.id !== deleteId,
    );
    setStudentsData(updatedStudents);
    setDeleteId(null);
    setIsDeleteModalOpen(false);
  };

  const handleRequestDelete = (id) => {
    setDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  return (
    <div>
      <h2>Student List</h2>
      <div className={view === "grid" ? "student-grid" : "student-list"}>
        {searchedStudents.length === 0 ? (
          <p>No students found.</p>
        ) : (
          searchedStudents.map((student) => (
            <Card
              key={student.id}
              student={student}
              handleUpdateStatus={handleUpdateStatus}
              onRequestDelete={handleRequestDelete}
            />
          ))
        )}
      </div>

      <div className="floating">
        <Button variant="floating" onClick={() => setIsFormOpen(true)}>
          <FaPlus />
        </Button>
      </div>

      <StudentForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        submitHandler={handleAddStudent}
      />

      <DeleteModal
        isOpen={isDeleteModalOpen}
        deleteId={deleteId}
        onClose={() => {
          setIsDeleteModalOpen(false);
        }}
        submitHandler={handleDeleteStudent}
      />
    </div>
  );
};

export default StudentList;
