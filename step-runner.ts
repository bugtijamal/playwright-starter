
import { Page } from '@playwright/test';
import {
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
import * as chalk from 'chalk';
enum StepLabel {
  Given = 'Given',
  When = 'When ',
  Then = 'Then ',
  And = 'And  ',
  But = 'But  ',
}
let ctx = {canExecute:true}
let hasStepRunnerContext = false
function executionOfCurrentTestWasCanceledByPreviousStep(): boolean {
  const canExecute: boolean | undefined = ctx.canExecute; 
  return canExecute === false ? true : false;
}

function showSuccess(stepName: string, stepLabel: StepLabel): void {
  if (!hasStepRunnerContext) {
    hasStepRunnerContext = true;
    console.log('');
  }

  // eslint-disable-next-line no-console
  console.log(`  ${'✅'} ${stepLabel} ${stepName}`);
  
}

async function executeStep(
   page:Page,
  stepName: GivenStep | WhenStep | ThenStep | ButStep,
  stepMappings: StepMappings,
  stepLabel: StepLabel,
): Promise<void> {
  if (executionOfCurrentTestWasCanceledByPreviousStep()) {
    return;
  }

  const foundStep = stepMappings[stepName];
  if (typeof foundStep === 'function') {
    await foundStep(page,stepName as string);
    showSuccess(stepName, stepLabel);
    return;
  }

  throw new Error(`Step "${stepName}" is not mapped to an executable code.`);
}
export async function given(page:Page,stepName: GivenStep): Promise<void> {
  await executeStep(page,stepName, givenStepMappings, StepLabel.Given);
}
export async function when(page:Page,stepName: WhenStep): Promise<void> {
  await executeStep(page,stepName, whenStepMappings, StepLabel.When);
}
export async function then(page:Page,stepName: ThenStep): Promise<void> {
  await executeStep(page,stepName, thenStepMappings, StepLabel.Then);
}
export async function but(page:Page,stepName: ButStep): Promise<void> {
  await executeStep(page,stepName, butStepMappings, StepLabel.But);
}
export async function and(page:Page,stepName: GivenStep | WhenStep | ThenStep | ButStep): Promise<void> {
  ensureThat(stepName).isNotAmbiguous();

  if (givenStepMappings[stepName as GivenStep]) {
    return executeStep(page,stepName, givenStepMappings, StepLabel.And);
  }

  if (whenStepMappings[stepName as WhenStep]) {
    return executeStep(page,stepName, whenStepMappings, StepLabel.And);
  }

  if (thenStepMappings[stepName as ThenStep]) {
    return executeStep(page,stepName, thenStepMappings, StepLabel.And);
  }

  if (butStepMappings[stepName as ButStep]) {
    return executeStep(page,stepName, butStepMappings, StepLabel.And);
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
