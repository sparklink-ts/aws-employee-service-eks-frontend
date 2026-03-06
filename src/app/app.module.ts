import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http'
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule} from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { EmployeeDetailsComponent } from './employee-service/employee-details/employee-details.component';
import { EmployeeCompleteDetailsComponent } from './employee-service/employee-complete-details/employee-complete-details.component';
import { CreateEmployeeComponent } from './employee-service/create-employee/create-employee.component';
import { UpdateEmployeeComponent } from './employee-service/update-employee/update-employee.component';
import { EmployeeDetailsViewComponent } from './employee-service/employee-details-view/employee-details-view.component';
import { EmployeeDetailsNameComponent } from './employee-service/employee-details-name/employee-details-name.component';
import { UpdateEmployeeIdComponent } from './employee-service/update-employee-id/update-employee-id.component';
import { DeleteEmployeeComponent } from './employee-service/delete-employee/delete-employee.component';



@NgModule({ declarations: [
        AppComponent,
        EmployeeDetailsComponent,
        EmployeeCompleteDetailsComponent,
        CreateEmployeeComponent,
        UpdateEmployeeComponent,
        EmployeeDetailsViewComponent,
        EmployeeDetailsNameComponent,
        UpdateEmployeeIdComponent,
        DeleteEmployeeComponent,
        
    ],
    bootstrap: [AppComponent], 
    imports: [	BrowserModule,
        	  	AppRoutingModule, 
        	  	HttpClientModule,
              	FormsModule,
              ], 
    providers: [ provideHttpClient(withInterceptorsFromDi())]})
export class AppModule { }
