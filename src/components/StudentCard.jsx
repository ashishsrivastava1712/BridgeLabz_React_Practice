/*
 * Author : Ashish Srivastava
 * Date   : 26/11/2026
 * Module : StudentCard
 * Logic  : Named-export functional component displaying a single student's summary.
 */

export function StudentCard({ name, department, cgpa }) {
  return (
    <article>
      <h3>{name}</h3>
      <p>Department: {department}</p>
      <p>CGPA: {cgpa}</p>
      <hr />
    </article>
  );
}
