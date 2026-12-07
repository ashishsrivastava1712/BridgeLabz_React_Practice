/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : Toolbar
 * Logic  : Shared navigation header connecting Employee Payroll views and HelloWorld.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import './toolbar.scss';

const Toolbar = () => {
  return (
    <header className="toolbar-header">
      <Link to="/home" className="brand-link">
        <div className="brand-emblem">EP</div>
        <div>
          <span className="brand-title">EMPLOYEE</span>
          <span className="brand-title brand-subtitle">PAYROLL</span>
        </div>
      </Link>

      <nav className="toolbar-links" aria-label="Primary navigation">
        <Link to="/home">Dashboard</Link>
        <Link to="/payroll-form">Add Employee</Link>
        <Link to="/helloworld">HelloWorld</Link>
      </nav>
    </header>
  );
};

export default Toolbar;
