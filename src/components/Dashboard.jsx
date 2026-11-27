/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : Dashboard
 * Logic  : Demonstrates element variables, if/else role checks, ternary permissions text,
 *          and logical NOT empty-list notices.
 */

import StudentList from './StudentList.jsx';

function Dashboard({ role, students }) {
  let titleBanner;

  // Select header based on active role
  if (role === 'admin') {
    titleBanner = <h2>Administrator Dashboard</h2>;
  } else if (role === 'student') {
    titleBanner = <h2>Student Dashboard</h2>;
  } else {
    return <h2>Access Denied</h2>;
  }

  return (
    <section>
      {titleBanner}
      <p>
        {role === 'admin'
          ? 'Full access: you can manage and review all student entries.'
          : 'Read-only access: you can view enrolled student entries.'}
      </p>

      <StudentList students={students} />

      {!students.length && (
        <p>The student list is currently empty.</p>
      )}
    </section>
  );
}

export default Dashboard;
