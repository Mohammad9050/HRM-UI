import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DepartmentComponent } from './features/department/componenet/department.component';

// Employees

const routes: Routes = [
  // Departments
  { path: 'departments', component: DepartmentComponent },

  // Default
  { path: '', redirectTo: '/departments', pathMatch: 'full' },
  { path: '**', redirectTo: '/departments' } // 404 redirect
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
