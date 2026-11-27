/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : StudentForm
 * Logic  : Controlled input form demonstrating local form state in React.
 */

import { useState } from 'react';

function StudentForm({ onAddStudent }) {
  const [studentName, setStudentName] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!studentName.trim()) return;
    if (onAddStudent) {
      onAddStudent(studentName.trim());
    }
    setStudentName('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="studentNameInput">Add Student: </label>
      <input
        id="studentNameInput"
        type="text"
        value={studentName}
        onChange={(e) => setStudentName(e.target.value)}
        placeholder="Enter student name"
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default StudentForm;
