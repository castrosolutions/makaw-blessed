import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PeriodicTransactionCreationModalComponent } from './periodic-transaction-creation-modal.component';

describe('PeriodicTransactionCreationModalComponent', () => {
  let component: PeriodicTransactionCreationModalComponent;
  let fixture: ComponentFixture<PeriodicTransactionCreationModalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PeriodicTransactionCreationModalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PeriodicTransactionCreationModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
