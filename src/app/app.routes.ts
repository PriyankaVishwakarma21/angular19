import { Routes } from '@angular/router';
import { Admin } from './components/admin/admin';
import { DataBinding } from './components/data-binding/data-binding';
import { ControlStatement } from './components/control-statement/control-statement';
import { TemplateForm } from './components/template-form/template-form';
import { ReactiveForm } from './components/reactive-form/reactive-form';
import { ObservableSubject } from './components/observable-subject/observable-subject';
import { SubjectReplaysubjectBehaviourSubject } from './components/subject-replaysubject-behaviour-subject/subject-replaysubject-behaviour-subject';
import { User } from './components/user/user';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'users',
        pathMatch:'full'
    },
    {
        path:'users',
        loadComponent: () => import('./components/user/user').then(c=>c.User)// lazy loading
        // component: User
    },
    {
        path:'admin',
        component: Admin, // deafult loading
    },
    {
        path: 'data-binding',
        component: DataBinding
    },
    {
        path: 'control-statement',
        component: ControlStatement
    },
    {
        path: 'template-form',
        component: TemplateForm
    },
    {
        path: 'reactive-form',
        component: ReactiveForm
    },
    {
        path:'ng-rx',
        loadComponent: () => import('./components/ng-rx/ng-rx').then(c=>c.NgRx),
        // children: [
        //     {path:'/users',loadChildren: ()=> import('./components/user/user').then(c=>User)},
        //     {path:'/admin',loadChildren: ()=> import('./components/admin/admin').then(c=>Admin)}
        // ]
    },
    {
        path:'observable-promises',
        loadChildren: () => import('./components/observable-promises/observable-promises').then(c=>c.ObservablePromises)
    },{
        path: 'observable-subject',
        loadChildren: () => import('./components/observable-subject/observable-subject').then(c=>ObservableSubject)
    },
    {
        path: 'Sub-ReplaySub-BehaviourSub',
        loadChildren: () => import('./components/subject-replaysubject-behaviour-subject/subject-replaysubject-behaviour-subject').then(
            c=> SubjectReplaysubjectBehaviourSubject)
    }
    
];
