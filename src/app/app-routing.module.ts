import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EmployeeDetailsComponent } from './employee-service/employee-details/employee-details.component';
import { EmployeeCompleteDetailsComponent } from './employee-service/employee-complete-details/employee-complete-details.component';
import { CreateEmployeeComponent } from './employee-service/create-employee/create-employee.component';
import { UpdateEmployeeComponent } from './employee-service/update-employee/update-employee.component';
import { EmployeeDetailsViewComponent } from './employee-service/employee-details-view/employee-details-view.component';
import { EmployeeDetailsNameComponent } from './employee-service/employee-details-name/employee-details-name.component';
import { UpdateEmployeeIdComponent } from './employee-service/update-employee-id/update-employee-id.component';
import { DeleteEmployeeComponent } from './employee-service/delete-employee/delete-employee.component';

const routes: Routes = [
                        
  {path: 'employees', component: EmployeeDetailsComponent},
  {path: 'employee-complete-details', component: EmployeeCompleteDetailsComponent},
  {path: 'create-employee', component: CreateEmployeeComponent},
  //{path: '', redirectTo: 'employees', pathMatch: 'full'},
  {path: 'employee-details-view/:employeeId', component: EmployeeDetailsViewComponent},
  {path: 'employee-details-name/:employeeName', component: EmployeeDetailsNameComponent},
  {path: 'update-employee', component: UpdateEmployeeComponent},
  {path: 'update-employee-id/:employeeId', component: UpdateEmployeeIdComponent},
  {path: 'update-employee-search-id/:employeeIdVal', component: UpdateEmployeeComponent},
  {path: 'update-employee-search-name/:employeeNameVal', component: UpdateEmployeeComponent},
  {path: 'delete-employee', component: DeleteEmployeeComponent},
  {path: 'delete-employee-search-id/:employeeIdVal', component: DeleteEmployeeComponent},
  {path: 'delete-employee-search-name/:employeeNameVal', component: DeleteEmployeeComponent},

  ];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
