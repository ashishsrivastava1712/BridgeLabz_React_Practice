/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : StudentCard
 * Logic  : Displays student fields with logical OR (||) and nullish coalescing (??) fallbacks.
 */

function StudentCard({ name, department, cgpa }) {
  return (
    <article>
      <h3>{name || 'Unnamed Student'}</h3>
      <p>Department: {department || 'Unassigned'}</p>
      <p>CGPA: {cgpa ?? 'Not Available'}</p>
      <hr />
    </article>
  );
}

export default StudentCard;
