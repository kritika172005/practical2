import React from "react";
import Student from "./Student";

function App() {
  return (
    <div className="min-h-screen bg-blue-50 p-6">
      
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
        Student Details
      </h1>

      <div className="grid gap-5 md:grid-cols-3 max-w-5xl mx-auto">
        <Student
          name="Nixie Patel"
          rollNo="101"
          course="BCA"
          marks="90%"
        />

        <Student
          name="Kritika Sharma"
          rollNo="102"
          course="BCA"
          marks="95%"
        />

        <Student
          name="Krisha Patel"
          rollNo="103"
          course="BCA"
          marks="98%"
        />
      </div>

    </div>
  );
}

export default App;