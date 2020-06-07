import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SetTargetModalComponent } from './set-target-modal.component';

describe('SetTargetModalComponent', () => {
  let component: SetTargetModalComponent;
  let fixture: ComponentFixture<SetTargetModalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SetTargetModalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SetTargetModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
