import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
export interface Student {
  name: string;
  course: string;
  marks: number;
  grade: string;
}

@Component({
  selector: 'app-student-forms',
  imports: [FormsModule],
  templateUrl: './student-forms.html',
  styleUrl: './student-forms.css'
})
export class StudentForms {
   name: string = '';
  course: string = '';
  marks: number | null = null;

  @Output() studentAdded = new EventEmitter<Student>();

  submitForm() {
    if (this.name && this.course && this.marks !== null) {
      const grade = this.calculateGrade(this.marks);
      const student: Student = {
        name: this.name,
        course: this.course,
        marks: this.marks,
        grade: grade
      };
      this.studentAdded.emit(student);
        this.name = '';
      this.course = '';
      this.marks = null;
    }
  }

  calculateGrade(marks: number): string {
    if (marks >= 85) return 'A';
    if (marks >= 70) return 'B';
    if (marks >= 50) return 'C';
    return 'F';
  }

}
