/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : StudentCard2
 * Logic  : Demonstrates passing a parent callback function (onDelete) as a prop.
 */

function StudentCard2({ name, onDelete }) {
  return (
    <div>
      <h2>{name}</h2>
      <button type="button" onClick={onDelete}>
        Remove Student
      </button>
    </div>
  );
}

export default StudentCard2;
