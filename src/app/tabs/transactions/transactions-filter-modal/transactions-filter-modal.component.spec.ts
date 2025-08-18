import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { TransactionsFilterModalComponent } from './transactions-filter-modal.component';

describe('TransactionsFilterModalComponent', () => {
  let component: TransactionsFilterModalComponent;
  let fixture: ComponentFixture<TransactionsFilterModalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [TransactionsFilterModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TransactionsFilterModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
