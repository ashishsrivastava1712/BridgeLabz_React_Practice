/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : StudentList3
 * Logic  : Receives a stateful students array from App and maps it into StudentCard3 items.
 */

import StudentCard3 from './StudentCard3.jsx';

function StudentList3({ students = [] }) {
  return (
    <section>
      {students.map((item) => (
        <StudentCard3 key={item.id} name={item.name} cgpa={item.cgpa} />
      ))}
    </section>
  );
}

export default StudentList3;
