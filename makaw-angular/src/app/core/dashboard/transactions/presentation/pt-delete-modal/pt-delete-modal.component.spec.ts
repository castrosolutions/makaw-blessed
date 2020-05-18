import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PtDeleteModalComponent } from './pt-delete-modal.component';

describe('PtDeleteModalComponent', () => {
  let component: PtDeleteModalComponent;
  let fixture: ComponentFixture<PtDeleteModalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PtDeleteModalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PtDeleteModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
