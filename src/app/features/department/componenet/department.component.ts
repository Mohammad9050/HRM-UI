import { Component } from '@angular/core';
import { Department } from '../models/department.model';
import { DepartmentService } from '../services/department.service';

@Component({
  selector: 'app-department',
  imports: [],
  templateUrl: './department.component.html',
  styleUrl: './department.component.css'
})
export class DepartmentComponent {
departments: Department[] = [];
  loading = true;

  constructor(private employeeService: DepartmentService) {}

  ngOnInit(): void {
    // this.employeeService.getAll().subscribe({
    //   next: (data) => {
    //     this.departments = data;
    //     this.loading = false;
    //   },
    //   error: (err) => {
    //     console.error('Error loading departments', err);
    //     this.loading = false;
    //   }
    // });
  }
}
