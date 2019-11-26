import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TransactionCreationModalComponent } from './transaction-creation-modal.component';

describe('TransactionCreationModalComponent', () => {
  let component: TransactionCreationModalComponent;
  let fixture: ComponentFixture<TransactionCreationModalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransactionCreationModalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionCreationModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
