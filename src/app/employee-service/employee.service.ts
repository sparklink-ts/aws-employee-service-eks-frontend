import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs';
import { Employee } from './employee';
import { EmployeeCompleteDetails } from './employee-complete-details';
import { HostDetails } from '../host-details';


@Injectable({
  providedIn: 'root'
})

export class EmployeeService {

  private employee_service_baseUrl = "http://13.127.73.245:8080/rest-api-employee-services/"; // AWS 
  
  
  private employee_service_baseUrlgetEmployeeDetailsUrl = "getEmployeeDetails";
  private employee_service_baseUrlgetEmployeeDetailsByIdUrl = "getEmployeeDetailsById/";
  private employee_service_baseUrladdEmployeeDetailsUrl = "addEmployeeDetails/";
  private employee_service_baseUrlupdateEmployeeDetailsUrl = "updateEmployeeDetails/";
  private employee_service_baseUrlupdateEmployeeDetailsByIdUrl = "updateEmployeeDetailsById/";
  private employee_service_baseUrldeleteEmployeeDetailsUrl = "deleteEmployeeDetails/";
  private employee_service_baseUrlgetEmployeeDetailsByNameUrl = "getEmployeeDetailsByName/";
  
  private employee_service_baseUrlgetEmployeeCompleteDetailsUrl = "getEmployeeCompleteDetails";
  
  

  constructor(private httpClient: HttpClient) { }
  
  getEmployeeDetails(): Observable<Employee[]>{
    return this.httpClient.get<Employee[]>(`${this.employee_service_baseUrl + this.employee_service_baseUrlgetEmployeeDetailsUrl}`);
  }

  getEmployeeCompleteDetails(): Observable<EmployeeCompleteDetails[]>{
	  return this.httpClient.get<EmployeeCompleteDetails[]>(`${this.employee_service_baseUrl + this.employee_service_baseUrlgetEmployeeCompleteDetailsUrl}`);
	  //return this.httpClient.get<EmployeeCompleteDetails[]>("http://localhost:9000/restapiemployeeservices/getEmployeeCompleteDetailsList");
  }

  getEmployeeById(employeeId: number): Observable<Employee>{
    return this.httpClient.get<Employee>(`${this.employee_service_baseUrl + this.employee_service_baseUrlgetEmployeeDetailsByIdUrl} ${employeeId}`);
  }

  createEmployee(employee: Employee): Observable<Object>{
    return this.httpClient.post(`${this.employee_service_baseUrl + this.employee_service_baseUrladdEmployeeDetailsUrl}`, employee);
  }
  
  updateEmployeeById(employeeId: number, employee: Employee): Observable<Object>{
    return this.httpClient.put(`${this.employee_service_baseUrl + this.employee_service_baseUrlupdateEmployeeDetailsByIdUrl} ${employeeId}`, employee);
  }

  deleteEmployeeById(employeeId: number): Observable<Object>{
    //return this.httpClient.delete(`${this.employee_service_baseUrl + this.employee_service_baseUrldeleteEmployeeDetailsUrl} ${employeeId}`);
    return this.httpClient.get(`${this.employee_service_baseUrl + this.employee_service_baseUrldeleteEmployeeDetailsUrl} ${employeeId}`);
  }

  getEmployeeByName(employeeName: String): Observable<Employee[]>{
    return this.httpClient.get<Employee[]>(`${this.employee_service_baseUrl + this.employee_service_baseUrlgetEmployeeDetailsByNameUrl} ${employeeName}`);
  }
  updateEmployee(employeeId: number, employee: Employee): Observable<Object>{
    return this.httpClient.put(`${this.employee_service_baseUrl + this.employee_service_baseUrlupdateEmployeeDetailsUrl} ${employeeId}`, employee);
  }

  deleteEmployee(employeeId: number): Observable<Object>{
    //return this.httpClient.delete(`${this.employee_service_baseUrl + this.employee_service_baseUrldeleteEmployeeUrl} ${employeeId}`);
    return this.httpClient.get(`${this.employee_service_baseUrl + this.employee_service_baseUrldeleteEmployeeDetailsUrl} ${employeeId}`);
  }
  
  
}