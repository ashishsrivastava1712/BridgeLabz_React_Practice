/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : StudentList2
 * Logic  : Demonstrates parent-to-child callback passing using StudentCard2.
 */

import StudentCard2 from './StudentCard2.jsx';

function StudentList2() {
  function handleRemoveStudent() {
    console.log('Remove action triggered for student record');
  }

  return (
    <StudentCard2
      name="Ashish Srivastava"
      onDelete={handleRemoveStudent}
    />
  );
}

export default StudentList2;
