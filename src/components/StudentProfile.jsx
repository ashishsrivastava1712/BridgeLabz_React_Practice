/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : StudentProfile
 * Logic  : Uses logical OR fallback to display a student's name safely.
 */

function StudentProfile({ name }) {
  return <h2>{name || 'Guest Student'}</h2>;
}

export default StudentProfile;
