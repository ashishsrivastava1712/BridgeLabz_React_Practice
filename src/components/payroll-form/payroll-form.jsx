/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : PayrollForm (UC 2, UC 3, UC 5, UC 7)
 * Logic  : Controlled form for creating and updating Employee Payroll entries
 *          with regex/field validation, status banners, and JSON Server persistence.
 */

import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Toolbar from '../toolbar/toolbar';
import EmployeeService from '../../services/employee-service';
import { PROFILE_OPTIONS } from '../../assets/profile-images';
import './payroll-form.scss';

const DEPARTMENT_LIST = ['HR', 'Sales', 'Finance', 'Engineer', 'Others'];
const DAY_OPTIONS = Array.from({ length: 31 }, (_, idx) => String(idx + 1));
const MONTH_OPTIONS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];
const YEAR_OPTIONS = ['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019'];

const DEFAULT_ERRORS = {
  name: '',
  profileUrl: '',
  gender: '',
  department: '',
  salary: '',
  startDate: '',
};

const EMPTY_FORM = {
  name: '',
  profileUrl: '',
  gender: '',
  departMentValue: [],
  salary: '',
  day: '1',
  month: 'Jan',
  year: '2021',
  notes: '',
  isUpdate: false,
  error: DEFAULT_ERRORS,
};

const employeeService = new EmployeeService();

const PayrollForm = () => {
  const [payrollData, setPayrollData] = useState(EMPTY_FORM);
  const [feedback, setFeedback] = useState({ type: '', text: '' });
  const { id } = useParams();
  const navigate = useNavigate();

  // Populate existing employee fields when editing via /payroll-form/:id
  useEffect(() => {
    if (!id) return;
    employeeService
      .getEmployee(id)
      .then((response) => {
        const record = response.data;
        const [day = '1', month = 'Jan', year = '2021'] = (record.startDate || '').split(' ');
        setPayrollData({
          ...EMPTY_FORM,
          name: record.name || '',
          profileUrl: record.profileUrl || '',
          gender: record.gender || '',
          departMentValue: record.departMent || record.departMentValue || [],
          salary: record.salary || '',
          day,
          month,
          year,
          notes: record.notes || '',
          isUpdate: true,
        });
      })
      .catch(() => {
        setFeedback({
          type: 'error',
          text: 'Could not load employee record. Verify JSON Server is running on port 3001.',
        });
      });
  }, [id]);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setPayrollData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleDepartment = (deptName) => {
    setPayrollData((prev) => {
      const selected = prev.departMentValue.includes(deptName);
      const nextDepartments = selected
        ? prev.departMentValue.filter((item) => item !== deptName)
        : [...prev.departMentValue, deptName];
      return { ...prev, departMentValue: nextDepartments };
    });
  };

  // Validates required payroll fields before dispatching an API request
  const validatePayrollInput = () => {
    const errors = { ...DEFAULT_ERRORS };
    let invalid = false;

    if (!payrollData.name.trim() || !/^[A-Z][a-zA-Z\s]{2,}$/.test(payrollData.name.trim())) {
      errors.name = 'Name must begin with an uppercase letter and be at least 3 characters.';
      invalid = true;
    }
    if (!payrollData.profileUrl) {
      errors.profileUrl = 'Please select a profile avatar.';
      invalid = true;
    }
    if (!payrollData.gender) {
      errors.gender = 'Please choose a gender.';
      invalid = true;
    }
    if (payrollData.departMentValue.length === 0) {
      errors.department = 'Select at least one department.';
      invalid = true;
    }
    if (!payrollData.salary || Number(payrollData.salary) <= 0) {
      errors.salary = 'Enter a valid positive salary amount.';
      invalid = true;
    }
    if (!payrollData.day || !payrollData.month || !payrollData.year) {
      errors.startDate = 'Choose a valid start date.';
      invalid = true;
    }

    setPayrollData((prev) => ({ ...prev, error: errors }));
    return invalid;
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    setFeedback({ type: '', text: '' });

    if (validatePayrollInput()) {
      return;
    }

    const requestBody = {
      name: payrollData.name.trim(),
      departMent: payrollData.departMentValue,
      gender: payrollData.gender,
      salary: payrollData.salary,
      startDate: `${payrollData.day} ${payrollData.month} ${payrollData.year}`,
      notes: payrollData.notes,
      profileUrl: payrollData.profileUrl,
    };

    try {
      if (payrollData.isUpdate && id) {
        await employeeService.updateEmployee(id, requestBody);
        setFeedback({ type: 'success', text: 'Employee payroll entry updated successfully.' });
      } else {
        await employeeService.addEmployee(requestBody);
        setFeedback({ type: 'success', text: 'Employee payroll entry saved successfully.' });
        setPayrollData(EMPTY_FORM);
      }
      setTimeout(() => navigate('/home'), 850);
    } catch (error) {
      console.error('Error submitting payroll form:', error);
      setFeedback({
        type: 'error',
        text: 'Unable to save employee record. Confirm JSON Server is running (npm run server).',
      });
    }
  };

  const handleFormReset = () => {
    setPayrollData(EMPTY_FORM);
    setFeedback({ type: '', text: '' });
  };

  return (
    <div className="payroll-main">
      <Toolbar />
      <div className="form-container">
        <form className="payroll-card" onSubmit={handleFormSubmit}>
          <div className="form-title">
            {payrollData.isUpdate ? 'Update Employee Payroll Form' : 'Employee Payroll Form'}
          </div>

          {feedback.text && (
            <div className={`status-banner ${feedback.type}`}>{feedback.text}</div>
          )}

          <div className="field-row">
            <label className="field-label" htmlFor="name">Name</label>
            <input
              className="text-input"
              type="text"
              id="name"
              name="name"
              value={payrollData.name}
              onChange={handleFieldChange}
              placeholder="Enter full name"
            />
          </div>
          {payrollData.error.name && <div className="field-error">{payrollData.error.name}</div>}

          <div className="field-row">
            <label className="field-label">Profile Image</label>
            <div className="avatar-picker">
              {PROFILE_OPTIONS.map((option) => (
                <label key={option.key} className="avatar-choice">
                  <input
                    type="radio"
                    name="profileUrl"
                    value={option.key}
                    checked={payrollData.profileUrl === option.key}
                    onChange={handleFieldChange}
                  />
                  <img className="avatar-img" src={option.src} alt={option.label} />
                </label>
              ))}
            </div>
          </div>
          {payrollData.error.profileUrl && (
            <div className="field-error">{payrollData.error.profileUrl}</div>
          )}

          <div className="field-row">
            <label className="field-label">Gender</label>
            <div className="choice-group">
              <label htmlFor="male">
                <input
                  type="radio"
                  id="male"
                  name="gender"
                  value="male"
                  checked={payrollData.gender === 'male'}
                  onChange={handleFieldChange}
                />
                Male
              </label>
              <label htmlFor="female">
                <input
                  type="radio"
                  id="female"
                  name="gender"
                  value="female"
                  checked={payrollData.gender === 'female'}
                  onChange={handleFieldChange}
                />
                Female
              </label>
            </div>
          </div>
          {payrollData.error.gender && (
            <div className="field-error">{payrollData.error.gender}</div>
          )}

          <div className="field-row">
            <label className="field-label">Department</label>
            <div className="choice-group">
              {DEPARTMENT_LIST.map((dept) => (
                <label key={dept} htmlFor={dept}>
                  <input
                    type="checkbox"
                    id={dept}
                    value={dept}
                    checked={payrollData.departMentValue.includes(dept)}
                    onChange={() => toggleDepartment(dept)}
                  />
                  {dept}
                </label>
              ))}
            </div>
          </div>
          {payrollData.error.department && (
            <div className="field-error">{payrollData.error.department}</div>
          )}

          <div className="field-row">
            <label className="field-label" htmlFor="salary">Salary</label>
            <input
              className="text-input"
              type="number"
              id="salary"
              name="salary"
              value={payrollData.salary}
              onChange={handleFieldChange}
              placeholder="Monthly salary in INR"
            />
          </div>
          {payrollData.error.salary && (
            <div className="field-error">{payrollData.error.salary}</div>
          )}

          <div className="field-row">
            <label className="field-label" htmlFor="day">Start Date</label>
            <div className="date-pickers">
              <select id="day" name="day" value={payrollData.day} onChange={handleFieldChange}>
                {DAY_OPTIONS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <select id="month" name="month" value={payrollData.month} onChange={handleFieldChange}>
                {MONTH_OPTIONS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <select id="year" name="year" value={payrollData.year} onChange={handleFieldChange}>
                {YEAR_OPTIONS.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>
          {payrollData.error.startDate && (
            <div className="field-error">{payrollData.error.startDate}</div>
          )}

          <div className="field-row">
            <label className="field-label" htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              className="text-input notes-area"
              value={payrollData.notes}
              onChange={handleFieldChange}
              placeholder="Role summary or payroll remarks..."
            />
          </div>

          <div className="form-actions">
            <Link to="/home" className="action-btn">
              Cancel
            </Link>
            <div className="primary-actions">
              <button type="submit" className="action-btn submit-btn" id="submitButton">
                {payrollData.isUpdate ? 'Update' : 'Submit'}
              </button>
              <button type="button" onClick={handleFormReset} className="action-btn">
                Reset
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PayrollForm;
