/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : StudentList
 * Logic  : Demonstrates early-return empty state handling and logical AND count display.
 */

import StudentCard from './StudentCard.jsx';

function StudentList({ students = [] }) {
  // Early return for empty state
  if (students.length === 0) {
    return (
      <section>
        <h2>No Student Records Found</h2>
        <p>Use Restore Students to populate sample records.</p>
      </section>
    );
  }

  return (
    <section>
      <h2>Student Directory</h2>
      {students.length > 0 && <p>Total Students: {students.length}</p>}

      {students.map((entry) => (
        <StudentCard
          key={entry.id}
          name={entry.name}
          department={entry.department}
          cgpa={entry.cgpa}
        />
      ))}
    </section>
  );
}

export default StudentList;
