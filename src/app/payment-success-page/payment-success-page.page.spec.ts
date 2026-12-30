import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaymentSuccessPagePage } from './payment-success-page.page';

describe('PaymentSuccessPagePage', () => {
  let component: PaymentSuccessPagePage;
  let fixture: ComponentFixture<PaymentSuccessPagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentSuccessPagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
