import { Routes } from '@angular/router';
import { DepartmentComponent } from './features/department/componenet/department.component';

export const routes: Routes = [
    { path: 'departments', component: DepartmentComponent },
    { path: '', redirectTo: 'departments', pathMatch: 'full' }
];
