/*
 * Author : Ashish Srivastava
 * Date   : 08/12/2026
 * Module : EmployeeService (UC 9 - Spring Boot REST Integration)
 * Logic  : Bridges the React Employee Payroll UI with either the Spring Boot
 *          Employee Payroll REST API or JSON Server, including DTO mapping
 *          and ResponseDTO unwrapping.
 */

import config from '../config/config';
import AxiosService from './axios-service';

// Converts UI form payload into the Spring Boot EmployeePayrollDTO contract
function mapToSpringBootDto(uiRecord) {
  return {
    name: uiRecord.name,
    salary: Number(uiRecord.salary),
    gender: uiRecord.gender,
    startDate: uiRecord.startDate,
    note: uiRecord.notes || uiRecord.note || '',
    profilePic: uiRecord.profileUrl || uiRecord.profilePic || 'profile-1',
    departments: uiRecord.departMent || uiRecord.departments || [],
  };
}

// Normalizes either Spring Boot EmployeePayrollData or JSON Server record for UI consumption
function mapFromBackendRecord(record) {
  if (!record) return null;
  return {
    id: record.employeeId ?? record.id,
    name: record.name || '',
    gender: record.gender || '',
    departMent: record.departments || record.departMent || record.departMentValue || [],
    salary: record.salary ?? '',
    startDate: record.startDate || '',
    notes: record.note ?? record.notes ?? '',
    profileUrl: record.profilePic || record.profileUrl || 'profile-1',
  };
}

// Extracts inner payload from Spring Boot ResponseDTO ({ message, data }) if present
function extractPayload(response) {
  if (response?.data && response.data.data !== undefined) {
    return response.data.data;
  }
  return response?.data;
}

export default class EmployeeService {
  apiMode = config.apiMode;
  baseUrl = config.baseUrl;

  async addEmployee(employeeData) {
    if (this.apiMode === 'spring-boot') {
      const response = await AxiosService.postService(
        `${this.baseUrl}/create`,
        mapToSpringBootDto(employeeData)
      );
      return mapFromBackendRecord(extractPayload(response));
    }
    const response = await AxiosService.postService(`${this.baseUrl}employee`, employeeData);
    return mapFromBackendRecord(response.data);
  }

  async getAllEmployee() {
    if (this.apiMode === 'spring-boot') {
      const response = await AxiosService.getService(`${this.baseUrl}/`);
      const items = extractPayload(response);
      return Array.isArray(items) ? items.map(mapFromBackendRecord) : [];
    }
    const response = await AxiosService.getService(`${this.baseUrl}employee`);
    return Array.isArray(response.data) ? response.data.map(mapFromBackendRecord) : [];
  }

  async getEmployee(employeeId) {
    if (this.apiMode === 'spring-boot') {
      const response = await AxiosService.getService(`${this.baseUrl}/get/${employeeId}`);
      return mapFromBackendRecord(extractPayload(response));
    }
    const response = await AxiosService.getService(`${this.baseUrl}employee/${employeeId}`);
    return mapFromBackendRecord(response.data);
  }

  async updateEmployee(employeeId, employeeData) {
    if (this.apiMode === 'spring-boot') {
      const response = await AxiosService.putService(
        `${this.baseUrl}/update/${employeeId}`,
        mapToSpringBootDto(employeeData)
      );
      return mapFromBackendRecord(extractPayload(response));
    }
    const response = await AxiosService.putService(
      `${this.baseUrl}employee/${employeeId}`,
      employeeData
    );
    return mapFromBackendRecord(response.data);
  }

  async deleteEmployee(employeeId) {
    if (this.apiMode === 'spring-boot') {
      return AxiosService.deleteService(`${this.baseUrl}/delete/${employeeId}`);
    }
    return AxiosService.deleteService(`${this.baseUrl}employee/${employeeId}`);
  }
}
