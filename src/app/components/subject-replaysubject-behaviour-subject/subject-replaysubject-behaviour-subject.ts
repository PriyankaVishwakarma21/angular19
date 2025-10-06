import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-subject-replaysubject-behaviour-subject',
  imports: [CommonModule],
  templateUrl: './subject-replaysubject-behaviour-subject.html',
  styleUrl: './subject-replaysubject-behaviour-subject.css'
})
export class SubjectReplaysubjectBehaviourSubject {
  myData:any = [];
  subject = new Subject();
  emitData() {
    this.subject.next(1);
    setTimeout(() => {
      this.subject.next(2);
    }, 3000);
    setTimeout(() => {
      this.subject.next(3);
    }, 6000);
    setTimeout(() => {
      this.subject.next(4);
    }, 9000);
    setTimeout(() => {
      this.subject.next(5);
    }, 12000);

  }
  getData() {
    this.subject.subscribe((data:any)=>{
      this.myData.push(data);
    })
  }
}
