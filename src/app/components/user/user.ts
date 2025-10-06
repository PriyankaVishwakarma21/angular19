import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { addDepartment } from '../../store/action';
import { Department } from '../department';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {

  constructor(private router:Router, private store:Store){

  }
  navigateToadmin(){
    this.router.navigateByUrl('/admin');
  }
  addDepartment(){
    this.store.dispatch(addDepartment());
  }
  getDepartment(){
    // let department = this.store.select()
  }
}
