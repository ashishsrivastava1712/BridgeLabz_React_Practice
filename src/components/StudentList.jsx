/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : StudentList
 * Logic  : Passes explicit string and numeric props down to multiple StudentCard components.
 */

import StudentCard from './StudentCard.jsx';

function StudentList() {
  return (
    <section>
      <h1>Student Directory</h1>
      <StudentCard name="Ashish Srivastava" department="Computer Science" cgpa={9.42} />
      <StudentCard name="Rohan Verma" department="Information Technology" cgpa={9.15} />
      <StudentCard name="Sneha Nair" department="Electronics" cgpa={8.94} />
    </section>
  );
}

export default StudentList;
