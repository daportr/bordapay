import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FootprintsPage } from './footprints.page';

describe('FootprintsPage', () => {
  let component: FootprintsPage;
  let fixture: ComponentFixture<FootprintsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FootprintsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
