import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day7part1 } from './day7part1';

describe('Day7part1', () => {
  let component: Day7part1;
  let fixture: ComponentFixture<Day7part1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Day7part1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day7part1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
