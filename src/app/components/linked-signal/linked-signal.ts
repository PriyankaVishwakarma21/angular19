import { Component, linkedSignal, signal } from '@angular/core';

@Component({
  selector: 'app-linked-signal',
  imports: [],
  templateUrl: './linked-signal.html',
  styleUrl: './linked-signal.css'
})
export class LinkedSignal {
  firstName = signal('Priyanka');
  lastName = signal<string>('Vishwakarma');

  fullName = linkedSignal({
    source: this.firstName,
    computation: (newOption)=>{
      const fullName = `${newOption} ${this.lastName()}}`;
      return fullName;
    }
  })

  changeName () {
    this.firstName.set('Penka');
  }
}
