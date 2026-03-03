import { test } from '@playwright/test';

type StepBody = () => Promise<void> | void;

export const Feature = (title: string, body: () => void) => {
  test.describe(title, body);
};

export const Scenario = (title: string, body: () => void) => {
  test.describe(title, body);
};

export const Given = async (title: string, body: StepBody) => {
  await test.step(`Given ${title}`, body);
};

export const When = async (title: string, body: StepBody) => {
  await test.step(`When ${title}`, body);
};

export const Then = async (title: string, body: StepBody) => {
  await test.step(`Then ${title}`, body);
};

