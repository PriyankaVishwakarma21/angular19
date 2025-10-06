import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObservableSubject } from './observable-subject';

describe('ObservableSubject', () => {
  let component: ObservableSubject;
  let fixture: ComponentFixture<ObservableSubject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObservableSubject]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObservableSubject);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
