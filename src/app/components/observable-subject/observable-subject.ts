import { Component } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Component({
  selector: 'app-observable-subject',
  imports: [],
  templateUrl: './observable-subject.html',
  styleUrl: './observable-subject.css'
})
export class ObservableSubject {
  observableData: any;
  observableData1: any;
  observableData2: any;

  subjectData: any;
  subjectData1: any;
  subjectData2: any;


  getObservableData() {
    let myObservable = new Observable<any>(observer => {
      // observer.next('Hi i am observable');
      observer.next(Math.floor(Math.random() + 99) + 1);
    })

    myObservable.subscribe(data => {
      this.observableData = data;
    })
    myObservable.subscribe(data => {
      this.observableData1 = data;
    })
    myObservable.subscribe(data => {
      this.observableData2 = data;
    })

  }

  getSubjectData() {
    let mySubject = new Subject();
    // mySubject.next('Hi i am subject') // if we emit here then we loos the data before subcription
    mySubject.subscribe(data => {
      this.subjectData = data;
    })
    mySubject.subscribe(data => {
      this.subjectData1 = data;
    })
    mySubject.subscribe(data => {
      this.subjectData2 = data;
    })
    // mySubject.next('Hi i am subject')
    mySubject.next(Math.floor(Math.random() + 99) + 1);
  }
}
