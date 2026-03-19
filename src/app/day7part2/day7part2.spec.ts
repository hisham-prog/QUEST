import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day7part2 } from './day7part2';

describe('Day7part2', () => {
  let component: Day7part2;
  let fixture: ComponentFixture<Day7part2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Day7part2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day7part2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
