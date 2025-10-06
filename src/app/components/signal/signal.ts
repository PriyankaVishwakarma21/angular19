import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.html',
  styleUrl: './signal.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Signal {
  firstName = signal('Priyanka');
  lastName = signal<string>('Vishwakarma');
  courseName: string = 'Angular';

  rollNo  = signal<number>(0);

  constructor() {
    setTimeout(() => {
      debugger;
        this.courseName = 'React js'
        this.firstName.set('Penka')
        debugger;
    }, 5000);
  }

  increment = () => {
    this.rollNo.update(old=> old+1);
  }

}
