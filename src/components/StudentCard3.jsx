/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : StudentCard3
 * Logic  : Displays student name and CGPA using destructured props with fallback defaults.
 */

function StudentCard3({ name = 'Unnamed Student', cgpa = 'N/A' }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>CGPA: {cgpa}</p>
      <hr />
    </div>
  );
}

export default StudentCard3;
