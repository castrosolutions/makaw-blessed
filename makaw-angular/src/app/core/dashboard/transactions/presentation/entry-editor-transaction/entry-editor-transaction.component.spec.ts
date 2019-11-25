import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EntryEditorTransactionComponent } from './entry-editor-transaction.component';

describe('EntryEditorTransactionComponent', () => {
  let component: EntryEditorTransactionComponent;
  let fixture: ComponentFixture<EntryEditorTransactionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EntryEditorTransactionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EntryEditorTransactionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
