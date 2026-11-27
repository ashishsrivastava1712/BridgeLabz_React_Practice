/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : StudentCard
 * Logic  : Renders student details received via the props object.
 */

function StudentCard(props) {
  return (
    <article>
      <h2>{props.name}</h2>
      <p>Department: {props.department}</p>
      <p>CGPA: {props.cgpa}</p>
      <hr />
    </article>
  );
}

export default StudentCard;
