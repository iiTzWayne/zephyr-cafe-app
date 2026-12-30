import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FavoritesPagePage } from './favorites-page.page';

describe('FavoritesPagePage', () => {
  let component: FavoritesPagePage;
  let fixture: ComponentFixture<FavoritesPagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FavoritesPagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
