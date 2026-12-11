import {stringify} from "./stringify.ts";
import {expect} from "expect";
import {describe, it} from "node:test";
import type {z} from "zod";
await describe(`stringify`, async function executeTests(): Promise<void> {
	await it(`stringifies an issue`, function executeTest(): void {
		const issue: z.core.$ZodIssue = {
			code: `invalid_type`,
			expected: `number`,
			message: `Invalid input: expected number`,
			path: [`age`],
		};
		expect(stringify(issue)).toBe(`age: Invalid input: expected number`);
		return;
	});
	await it(`stringifies an issue with a nested path`, function executeTest(): void {
		const issue: z.core.$ZodIssue = {
			code: `invalid_type`,
			expected: `number`,
			message: `Invalid input: expected number`,
			path: [`user`, 0, `age`],
		};
		expect(stringify(issue)).toBe(
			`user: 0: age: Invalid input: expected number`,
		);
		return;
	});
	await it(`stringifies an issue with a symbol in the path`, function executeTest(): void {
		const issue: z.core.$ZodIssue = {
			code: `invalid_type`,
			expected: `number`,
			message: `Invalid input: expected number`,
			path: [Symbol(`id`)],
		};
		expect(stringify(issue)).toBe(`Symbol(id): Invalid input: expected number`);
		return;
	});
	return;
});
