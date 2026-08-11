import React from "react";

function Student(props) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
      
      <h2 className="text-xl font-bold text-blue-600 mb-4">
        Student Information
      </h2>

      <p className="mb-2">
        <strong>Name:</strong> {props.name}
      </p>

      <p className="mb-2">
        <strong>Roll No:</strong> {props.rollNo}
      </p>

      <p className="mb-2">
        <strong>Course:</strong> {props.course}
      </p>

      <p>
        <strong>Marks:</strong> {props.marks}
      </p>

    </div>
  );
}

export default Student;