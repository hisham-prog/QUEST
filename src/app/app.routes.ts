import { Routes } from '@angular/router';
import { Day1 } from './day1/day1';
import { Day2 } from './day2/day2';
import { Day3 } from './day3/day3';
import { Day4 } from './day4/day4';
import { Day5 } from './day5/day5';
import { Day6 } from './day6/day6';
import { Day7part1 } from './day7part1/day7part1';
import { Day7part2 } from './day7part2/day7part2';
import { Day8 } from './day8/day8';
import { Dayview } from './dayview/dayview';
import { TodoEdit } from './todo-edit/todo-edit';


export const routes: Routes = [

{path:'D1',component:Day1},
{path:'D2',component:Day2},
{path:'D3',component:Day3},
{path:'D4',component:Day4},
{path:'D5',component:Day5},
{path:'D6',component:Day6},
{path:'D7-part1',component:Day7part1},
{path:'D7-part2',component:Day7part2},
{path:'D8',component:Day8},
{path:'dayview',component:Dayview},
{path:'todo_edit/:id',component:TodoEdit},








];
