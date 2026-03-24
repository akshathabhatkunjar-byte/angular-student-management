import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentForms } from './student-forms/student-forms';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentList } from './student-list/student-list';
interface Student{
  name:string;
  course:string;
  marks:number;
  grade:string;
}
@Component({
  selector: 'app-root',
  imports: [ StudentForms, CommonModule, FormsModule,StudentList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('student-management');
   students: Student[] = [];

  addStudent(newStudent: Student) {
    this.students.push(newStudent);
  }

}
