/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : EmployeeService
 * Logic  : Encapsulates Employee Payroll CRUD operations against JSON Server.
 */

import config from '../config/config';
import AxiosService from './axios-service';

export default class EmployeeService {
  endpointRoot = `${config.baseUrl}employee`;

  addEmployee(employeePayload) {
    return AxiosService.postService(this.endpointRoot, employeePayload);
  }

  getAllEmployee() {
    return AxiosService.getService(this.endpointRoot);
  }

  getEmployee(employeeId) {
    return AxiosService.getService(`${this.endpointRoot}/${employeeId}`);
  }

  updateEmployee(employeeId, employeePayload) {
    return AxiosService.putService(`${this.endpointRoot}/${employeeId}`, employeePayload);
  }

  deleteEmployee(employeeId) {
    return AxiosService.deleteService(`${this.endpointRoot}/${employeeId}`);
  }
}
