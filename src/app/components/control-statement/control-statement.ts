import { Component } from '@angular/core';

@Component({
  selector: 'app-control-statement',
  imports: [],
  templateUrl: './control-statement.html',
  styleUrl: './control-statement.css'
})
export class ControlStatement {
 isTrue: boolean = true;
 cities: string[] = [
  'Delhi',
  'Mumbai',
  'Gujarat',
  'Ahemdabad',
  'Noida'
 ]
 toggle = (status:boolean) => {
  this.isTrue = status;
 }
}
