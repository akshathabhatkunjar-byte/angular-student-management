import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
export interface Student {
  name: string;
  course: string;
  marks: number;
  grade: string;
}

@Component({
  selector: 'app-student-list',
  imports: [FormsModule,CommonModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {
   @Input() students: Student[] = [];

  getGradeClass(grade: string) {
    switch (grade) {
      case 'A': return 'grade-a';
      case 'B': return 'grade-b';
      case 'C': return 'grade-c';
      case 'F': return 'grade-f';
      default: return '';
    }

}
}
