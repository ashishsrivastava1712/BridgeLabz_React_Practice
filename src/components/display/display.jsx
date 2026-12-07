/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : Display
 * Logic  : Stateless presentation table rendering employee payroll records
 *          with avatar resolution, department chips, and edit/delete triggers.
 */

import React from 'react';
import { PROFILE_MAP } from '../../assets/profile-images';
import './display.scss';

const Display = ({ employeeArray = [], onDelete, onUpdate }) => {
  return (
    <table id="display" className="payroll-table">
      <thead>
        <tr>
          <th></th>
          <th>NAME</th>
          <th>GENDER</th>
          <th>DEPARTMENT</th>
          <th>SALARY</th>
          <th>START DATE</th>
          <th>ACTIONS</th>
        </tr>
      </thead>
      <tbody>
        {employeeArray.length === 0 ? (
          <tr>
            <td colSpan="7" className="empty-state-cell">
              No employee records available. Click "+ Add User" to create an entry.
            </td>
          </tr>
        ) : (
          employeeArray.map((record, idx) => {
            const departments = record.departMent || record.departMentValue || [];
            const avatarSrc = PROFILE_MAP[record.profileUrl] || PROFILE_MAP['profile-1'];

            return (
              <tr key={record.id ?? idx}>
                <td>
                  <img
                    className="avatar-thumb"
                    src={avatarSrc}
                    alt={`${record.name} profile avatar`}
                  />
                </td>
                <td>{record.name}</td>
                <td>{record.gender}</td>
                <td>
                  <div className="dept-group">
                    {departments.map((deptName) => (
                      <span key={deptName} className="dept-chip">
                        {deptName}
                      </span>
                    ))}
                  </div>
                </td>
                <td>INR {record.salary}</td>
                <td>{record.startDate}</td>
                <td className="actions-col">
                  <button
                    type="button"
                    className="row-action-btn edit-action"
                    onClick={() => onUpdate && onUpdate(record.id)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="row-action-btn delete-action"
                    onClick={() => onDelete && onDelete(record.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })
        )}
      </tbody>
    </table>
  );
};

export default Display;
