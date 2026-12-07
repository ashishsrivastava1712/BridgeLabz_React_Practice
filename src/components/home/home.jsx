/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : Home (Employee Payroll Dashboard)
 * Logic  : Fetches employees from JSON Server, supports client-side search
 *          by name or department, and delegates edit/delete actions.
 */

import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Toolbar from '../toolbar/toolbar';
import Display from '../display/display';
import EmployeeService from '../../services/employee-service';
import './home.scss';

const employeeService = new EmployeeService();

const Home = () => {
  const [visibleEmployees, setVisibleEmployees] = useState([]);
  const [allEmployees, setAllEmployees] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [apiError, setApiError] = useState('');
  const navigate = useNavigate();

  // Loads all payroll entries from the configured REST backend
  const fetchEmployees = () => {
    setApiError('');
    employeeService
      .getAllEmployee()
      .then((response) => {
        const records = Array.isArray(response.data) ? response.data : [];
        setAllEmployees(records);
        setVisibleEmployees(records);
      })
      .catch((error) => {
        console.error('Failed to load employees:', error);
        setApiError(
          'Unable to connect to JSON Server at http://localhost:3001/employee. Run "npm run server" to start it.'
        );
      });
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Filters visible records by employee name or assigned department
  const filterEmployees = (event) => {
    const keyword = event.target.value;
    setSearchQuery(keyword);

    if (!keyword.trim()) {
      setVisibleEmployees(allEmployees);
      return;
    }

    const lowered = keyword.toLowerCase();
    const matches = allEmployees.filter((item) => {
      const nameMatch = (item.name || '').toLowerCase().includes(lowered);
      const deptMatch = (item.departMent || []).some((dept) =>
        dept.toLowerCase().includes(lowered)
      );
      return nameMatch || deptMatch;
    });
    setVisibleEmployees(matches);
  };

  // Deletes an employee record and refreshes the table
  const removeEmployee = (employeeId) => {
    employeeService
      .deleteEmployee(employeeId)
      .then(() => fetchEmployees())
      .catch((error) => {
        console.error('Failed to delete employee:', error);
        setApiError('Unable to delete employee record. Verify the server is active.');
      });
  };

  // Navigates to the pre-filled PayrollForm for editing
  const navigateToEdit = (employeeId) => {
    navigate(`/payroll-form/${employeeId}`);
  };

  return (
    <div className="home-main">
      <Toolbar />
      <div className="dashboard-shell">
        <div className="dashboard-header">
          <div className="heading-group">
            <span>Employee Details</span>
            <span className="employee-count">{visibleEmployees.length}</span>
          </div>

          <div className="controls-group">
            <div className="search-wrapper" onClick={() => setIsSearchOpen(true)}>
              <input
                className={`search-input ${isSearchOpen ? 'search-input-open' : ''}`}
                type="text"
                value={searchQuery}
                onChange={filterEmployees}
                placeholder="Search name or department..."
                aria-label="Search employees"
              />
              <span className="search-label">Search</span>
            </div>

            <Link to="/payroll-form" className="add-user-btn">
              + Add User
            </Link>
          </div>
        </div>

        {apiError && <div className="error-banner">{apiError}</div>}

        <div className="table-container">
          <Display
            employeeArray={visibleEmployees}
            onDelete={removeEmployee}
            onUpdate={navigateToEdit}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
