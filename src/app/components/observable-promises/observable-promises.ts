import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-observable-promises',
  imports: [],
  templateUrl: './observable-promises.html',
  styleUrl: './observable-promises.css'
})
export class ObservablePromises {

  myObservables: any;
  myPromises: any;
  mySubscription:any;

  create() {
    this.myObservables = new Observable<string>(observe => {
      console.log('Observables has created');
      observe.next('Observable has emited1');
      observe.next('Observable has emited2');
      observe.next('Observable has emited3');
      setInterval(()=>{
        observe.next('Observable emited');
      },1000);

    })

    this.myPromises = new Promise<string>(resolve => {
      console.log('Promises has created')
      resolve('Prmises has emited1');
      resolve('Prmises has emited2');
      resolve('Prmises has emited3');
  setInterval(()=>{
      resolve('resolve emited');
      },1000);


    })
  }

  excute() {
   this.mySubscription = this.myObservables.subscribe((res: any) => {
      console.log(res);
    })

    this.myPromises.then((data: any) => {
      console.log(data);

    })
  }

  cancel() {
    this.mySubscription.unsubscribe();
  }
}
