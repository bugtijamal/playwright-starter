
import {getStartAndStepMappings, getStartButStepMappings, 
    getStartGivenStepMappings, 
    getStartThenStepMappings, getStartWhenStepMappings} from "../step-mappings/step-mappings"
import { Page } from "@playwright/test";
export interface StepMappings {
  [index: string]: (page:Page,stepname: string) => Promise<void>;
}

export const givenStepMappings = {
    ...getStartGivenStepMappings,
}

export const  butStepMappings = {
      ...getStartButStepMappings
}
export const  whenStepMappings = {
    ...getStartWhenStepMappings,
}
export const thenStepMappings = {
     ...getStartThenStepMappings,
}
export const andStepMappings = {
     ...getStartAndStepMappings,

}


export type  GivenStep = 
| keyof typeof getStartGivenStepMappings



export type WhenStep = | keyof typeof getStartWhenStepMappings
export type ThenStep = | keyof typeof getStartThenStepMappings
export type ButStep = | keyof typeof getStartButStepMappings
export type AndStep = | keyof typeof getStartAndStepMappings