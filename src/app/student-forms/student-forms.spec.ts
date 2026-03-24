import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentForms } from './student-forms';

describe('StudentForms', () => {
  let component: StudentForms;
  let fixture: ComponentFixture<StudentForms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentForms]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentForms);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
