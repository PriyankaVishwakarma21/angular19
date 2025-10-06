import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectReplaysubjectBehaviourSubject } from './subject-replaysubject-behaviour-subject';

describe('SubjectReplaysubjectBehaviourSubject', () => {
  let component: SubjectReplaysubjectBehaviourSubject;
  let fixture: ComponentFixture<SubjectReplaysubjectBehaviourSubject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubjectReplaysubjectBehaviourSubject]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubjectReplaysubjectBehaviourSubject);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
