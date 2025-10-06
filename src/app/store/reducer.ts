import { createReducer, on } from "@ngrx/store";
import { Department } from "./model";
import {addDepartment, leadDepartment, leadDepartmetSuccess} from './action';

export interface DepartmentState{
    departments: Department[],
    loading: boolean
}

export const intialState : DepartmentState ={
    departments: [],
    loading: false
}

export const departmentReducer  = createReducer(intialState,
    on(leadDepartment,state=>({
        ...state,
        loading: true
    })),
    on(addDepartment,(state,
        // {department}
    )=>({
        ...state,
        // department,
        loading: false
    })),
    on(leadDepartmetSuccess,(state,{departments})=>({
        ...state,
        departments,
        loading: false
    }))
)