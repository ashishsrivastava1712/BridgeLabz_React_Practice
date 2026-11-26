/*
 * Author : Ashish Srivastava
 * Date   : 26/11/2026
 * Module : StudentDetails
 * Logic  : Composes a list of StudentCard instances from an array of student records.
 */

import { StudentCard } from './StudentCard.jsx';

function StudentDetails() {
  // Sample student directory for rendering reusable cards
  const studentRecords = [
    {
      id: 1,
      name: 'Ashish Srivastava',
      department: 'Computer Science',
      cgpa: 9.42,
    },
    {
      id: 2,
      name: 'Rohan Verma',
      department: 'Information Technology',
      cgpa: 9.15,
    },
    {
      id: 3,
      name: 'Sneha Nair',
      department: 'Electronics and Communication',
      cgpa: 8.94,
    },
  ];

  return (
    <section>
      <h2>Enrolled Students</h2>
      {studentRecords.map((record) => (
        <StudentCard
          key={record.id}
          name={record.name}
          department={record.department}
          cgpa={record.cgpa}
        />
      ))}
    </section>
  );
}

export default StudentDetails;
