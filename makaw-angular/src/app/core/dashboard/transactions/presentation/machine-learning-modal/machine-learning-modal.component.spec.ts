import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MachineLearningModalComponent } from './machine-learning-modal.component';

describe('MachineLearningModalComponent', () => {
  let component: MachineLearningModalComponent;
  let fixture: ComponentFixture<MachineLearningModalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MachineLearningModalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MachineLearningModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
