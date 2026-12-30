import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TransactionHistoryPagePage } from './transaction-history-page.page';

describe('TransactionHistoryPagePage', () => {
  let component: TransactionHistoryPagePage;
  let fixture: ComponentFixture<TransactionHistoryPagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionHistoryPagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
