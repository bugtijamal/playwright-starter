
import {
  AndStep,
  ButStep,
  butStepMappings,
  GivenStep,
  givenStepMappings,
  StepMappings,
  ThenStep,
  thenStepMappings,
  WhenStep,
  whenStepMappings,
} from './step-mappings';
import { Page } from '@playwright/test';
enum StepLabel {
  Given = 'Given',
  When = 'When ',
  Then = 'Then ',
  And = 'And  ',
  But = 'But  ',
}

const ctx ={ canExecute: true, hasLoggedFirstStep: false };
 let hasLoggedFirstStep = false? true:false


function executionOfCurrentTestWasCanceledByPreviousStep(): boolean {
  const canExecute: boolean | undefined = ctx.canExecute
  return canExecute === false?true:false;
}

function showSuccess(stepName: string, stepLabel: StepLabel): void {
  if (!hasLoggedFirstStep) {
    hasLoggedFirstStep= true;
    console.log('');
  }
  const BoldGreen = "\x1b[1;32m";
  const Reset = "\x1b[0m";
  console.log(`${BoldGreen}✓${Reset} ${stepLabel} ${stepName}`);
}


async function executeStep(
  page: Page,
  stepName: GivenStep | WhenStep | ThenStep | ButStep,
  stepMappings: StepMappings,
  stepLabel: StepLabel,
): Promise<void> {
  if (executionOfCurrentTestWasCanceledByPreviousStep()) {
    return;
  }

  const foundStep = stepMappings[stepName];
  if (typeof foundStep === 'function') {
    await foundStep(page, stepName as string);
    showSuccess(stepName, stepLabel);
    return;
  }

  throw new Error(`Step "${stepName}" is not mapped to an executable code.`);
}

async function executeBoundStep(
  page:Page,
  stepName: GivenStep | WhenStep | ThenStep | ButStep,
  stepMappings: StepMappings,
  stepLabel: StepLabel,
): Promise<void> {
  const foundStep = stepMappings[stepName];
  if (typeof foundStep === 'function') {
    await foundStep(page, stepName as string);
    showSuccess(stepName, stepLabel);
    return;
  }
  
  throw new Error(`Step "${stepName}" is not mapped to an executable code.`);
}
type StepFunction = (stepName: string,page: Page) => Promise<void>;

export const given:StepFunction = async (stepName: string, page: Page) => {
  await executeBoundStep(page, stepName as GivenStep, givenStepMappings, StepLabel.Given);
}

export const when:StepFunction = async(stepName: string, page: Page): Promise<void> =>{
  await executeBoundStep(page, stepName as WhenStep, whenStepMappings, StepLabel.When);
}

export const then:StepFunction = async(stepName: string, page: Page): Promise<void>  =>{
  await executeBoundStep(page, stepName as ThenStep, thenStepMappings, StepLabel.Then);
}

export const but:StepFunction = async(stepName: string, page: Page): Promise<void> =>{
  await executeBoundStep(page, stepName as ButStep, butStepMappings, StepLabel.But);
}

export const and:StepFunction = async(stepName: string, page: Page): Promise<void> => {
  ensureThat(stepName as unknown as GivenStep | WhenStep | ThenStep | ButStep).isNotAmbiguous();

  if (givenStepMappings[stepName as GivenStep]) {
    return executeBoundStep(page, stepName as GivenStep, givenStepMappings, StepLabel.And);
  } 

  if (whenStepMappings[stepName as WhenStep]) {
    return executeBoundStep(page, stepName as WhenStep, whenStepMappings, StepLabel.And);
  }

  if (thenStepMappings[stepName as ThenStep]) {
    return executeBoundStep(page, stepName as ThenStep, thenStepMappings, StepLabel.And);
  }

  if (butStepMappings[stepName as ButStep]) {
    return executeBoundStep(page, stepName as ButStep, butStepMappings, StepLabel.And);
  }

  throw new Error(`Step "${stepName}" is not mapped to an executable code.`);
}

function ensureThat(
  stepName: GivenStep | WhenStep | ThenStep | ButStep
): { isNotAmbiguous: () => void } {
  return {
    isNotAmbiguous: (): void => {
      if (givenStepMappings[stepName as GivenStep] && thenStepMappings[stepName as ThenStep]) {
        throw new Error(`Step "${stepName}" is defined as both a 'Given' and a 'Then' step.`);
      }
      if (whenStepMappings[stepName as WhenStep] && thenStepMappings[stepName as ThenStep]) {
        throw new Error(`Step "${stepName}" is defined as both a 'When' and a 'Then' step.`);
      }
      if (butStepMappings[stepName as ButStep] && thenStepMappings[stepName as ThenStep]) {
        throw new Error(`Step "${stepName}" is defined as both a 'But' and a 'Then' step.`);
      }
    },
  };
}