import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Foodapp } from './foodapp';

describe('Foodapp', () => {
  let component: Foodapp;
  let fixture: ComponentFixture<Foodapp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Foodapp],
    }).compileComponents();

    fixture = TestBed.createComponent(Foodapp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
