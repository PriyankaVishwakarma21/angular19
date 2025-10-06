import { createAction, props } from "@ngrx/store";
import { Department } from "./model";

export const leadDepartment = createAction('[Department] Load Department');

export const addDepartment = createAction('[Deparmtne] Add Department');

export const leadDepartmetSuccess = createAction('[Department] Load Department Success',props<{departments: Department[]}>());