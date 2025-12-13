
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
import { Page } from '@playwright/test';
enum StepLabel {
  Given = 'Given',
  When = 'When ',
  Then = 'Then ',
  And = 'And  ',
  But = 'But  ',
}

const ctx ={ canExecute: true, hasLoggedFirstStep: false };
 let currentPage: Page | null = null;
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

export async function createPageForSteps(page: Page): Promise<void> {
  currentPage = page;
  hasLoggedFirstStep = false;
  ctx.canExecute = true;
}

export async function clearStepsPage(): Promise<void> {
  currentPage = null
}

function getPageOrThrow(): Page {
  if (!currentPage) {
    throw new Error(
      "Step runner not initialized. Ensure you call 'createPageForSteps(page)' in test.beforeEach() and 'clearStepsPage()' in test.afterEach()."
    );
  }
  
  // if (currentPage.isClosed()) {
  //   throw new Error(
  //     "Page is closed. Ensure 'createPageForSteps(page)' is called with a fresh page in test.beforeEach()."
  //   );
  // }
  
  return currentPage;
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
  stepName: GivenStep | WhenStep | ThenStep | ButStep,
  stepMappings: StepMappings,
  stepLabel: StepLabel,
): Promise<void> {
  const page = getPageOrThrow();
  await executeStep(page, stepName, stepMappings, stepLabel);
}

export async function given(stepName: GivenStep): Promise<void> {
  await executeBoundStep(stepName, givenStepMappings, StepLabel.Given);
}

export async function when(stepName: WhenStep): Promise<void> {
  await executeBoundStep(stepName, whenStepMappings, StepLabel.When);
}

export async function then(stepName: ThenStep): Promise<void> {
  await executeBoundStep(stepName, thenStepMappings, StepLabel.Then);
}

export async function but(stepName: ButStep): Promise<void> {
  await executeBoundStep(stepName, butStepMappings, StepLabel.But);
}

export async function and(stepName: GivenStep | WhenStep | ThenStep | ButStep): Promise<void> {
  ensureThat(stepName).isNotAmbiguous();

  if (givenStepMappings[stepName as GivenStep]) {
    return executeBoundStep(stepName, givenStepMappings, StepLabel.And);
  }

  if (whenStepMappings[stepName as WhenStep]) {
    return executeBoundStep(stepName, whenStepMappings, StepLabel.And);
  }

  if (thenStepMappings[stepName as ThenStep]) {
    return executeBoundStep(stepName, thenStepMappings, StepLabel.And);
  }

  if (butStepMappings[stepName as ButStep]) {
    return executeBoundStep(stepName, butStepMappings, StepLabel.And);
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