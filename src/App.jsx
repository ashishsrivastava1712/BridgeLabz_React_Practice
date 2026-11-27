/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : App (Feature 03 - Props and State)
 * Logic  : Manages student list state in the root component and demonstrates prop drilling,
 *          callback props, and stateful counter updates.
 */

import { useState } from 'react';
import StudentCounter from './components/StudentCounter.jsx';
import StudentList from './components/StudentList.jsx';
import StudentList2 from './components/StudentList2.jsx';
import StudentList3 from './components/StudentList3.jsx';

function App() {
  const [studentRecords] = useState([
    { id: 1, name: 'Ashish Srivastava', cgpa: 9.42 },
    { id: 2, name: 'Priya Kulkarni', cgpa: 9.28 },
  ]);

  return (
    <main>
      <h1>Student Management System</h1>
      <StudentList />
      <StudentList2 />
      <StudentList3 students={studentRecords} />
      <StudentCounter />
    </main>
  );
}

export default App;
