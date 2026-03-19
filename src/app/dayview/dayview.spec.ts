import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dayview } from './dayview';

describe('Dayview', () => {
  let component: Dayview;
  let fixture: ComponentFixture<Dayview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dayview]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dayview);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
