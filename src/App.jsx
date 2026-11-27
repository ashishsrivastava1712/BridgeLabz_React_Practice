/*
 * Author : Ashish Srivastava
 * Date   : 27/11/2026
 * Module : App (Feature 04 - Conditional Rendering)
 * Logic  : Coordinates authentication state, user role switching, loading/error views,
 *          and empty/populated student directory states.
 */

import { useState } from 'react';
import Login from './components/Login.jsx';
import Dashboard from './components/Dashboard.jsx';
import Loading from './components/Loading.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';

const INITIAL_STUDENTS = [
  { id: 1, name: 'Ashish Srivastava', department: 'Computer Science', cgpa: 9.42 },
  { id: 2, name: 'Rohan Verma', department: 'Information Technology', cgpa: 9.15 },
  { id: 3, name: 'Sneha Nair', department: 'Electronics', cgpa: 8.94 },
];

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [activeRole, setActiveRole] = useState('student');
  const [studentList, setStudentList] = useState(INITIAL_STUDENTS);
  const [loading, setLoading] = useState(false);
  const [errorFlag, setErrorFlag] = useState(false);

  const toggleRole = () => {
    setActiveRole((curr) => (curr === 'admin' ? 'student' : 'admin'));
  };

  const showLoadingView = () => {
    setLoading(true);
    setErrorFlag(false);
  };

  const showErrorView = () => {
    setLoading(false);
    setErrorFlag(true);
  };

  const showDashboardView = () => {
    setLoading(false);
    setErrorFlag(false);
  };

  return (
    <main>
      <h1>Student Management System</h1>

      {!authenticated ? (
        <Login onLogin={() => setAuthenticated(true)} />
      ) : (
        <div>
          <h2>Welcome back, {activeRole === 'admin' ? 'Administrator' : 'Student'}</h2>

          <div>
            <button type="button" onClick={() => setAuthenticated(false)}>
              Sign Out
            </button>
            <button type="button" onClick={toggleRole}>
              Switch Role
            </button>
            <button type="button" onClick={() => setStudentList([])}>
              Clear Students
            </button>
            <button type="button" onClick={() => setStudentList(INITIAL_STUDENTS)}>
              Restore Students
            </button>
            <button type="button" onClick={showLoadingView}>
              Simulate Loading
            </button>
            <button type="button" onClick={showErrorView}>
              Simulate Error
            </button>
            <button type="button" onClick={showDashboardView}>
              Show Dashboard
            </button>
          </div>

          <hr />

          {loading ? (
            <Loading />
          ) : errorFlag ? (
            <ErrorMessage message="Failed to load student records from the service." />
          ) : (
            <Dashboard role={activeRole} students={studentList} />
          )}
        </div>
      )}
    </main>
  );
}

export default App;
