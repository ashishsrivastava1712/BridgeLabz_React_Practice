/*
 * Author : Ashish Srivastava
 * Date   : 08/12/2026
 * Module : Home (Employee Payroll Dashboard - UC 9 Integrated)
 * Logic  : Fetches normalized employee records from the active Spring Boot or
 *          JSON Server backend, filters by search text, and triggers edit/delete.
 */

import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Toolbar from '../toolbar/toolbar';
import Display from '../display/display';
import EmployeeService from '../../services/employee-service';
import config from '../../config/config';
import './home.scss';

const employeeService = new EmployeeService();

const Home = () => {
  const [visibleEmployees, setVisibleEmployees] = useState([]);
  const [allEmployees, setAllEmployees] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [apiError, setApiError] = useState('');
  const navigate = useNavigate();

  // Fetches normalized employee list from active API backend (Spring Boot or JSON Server)
  const fetchEmployees = () => {
    setApiError('');
    employeeService
      .getAllEmployee()
      .then((records) => {
        setAllEmployees(records);
        setVisibleEmployees(records);
      })
      .catch((error) => {
        console.error('Failed to load employees:', error);
        setApiError(
          `Unable to reach ${config.apiMode} API at ${config.baseUrl}. Ensure the backend server is running.`
        );
      });
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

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

  const removeEmployee = (employeeId) => {
    employeeService
      .deleteEmployee(employeeId)
      .then(() => fetchEmployees())
      .catch((error) => {
        console.error('Failed to delete employee:', error);
        setApiError(
          `Failed to delete employee via ${config.apiMode} API (${config.baseUrl}).`
        );
      });
  };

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
