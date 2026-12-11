import {stringify} from "./stringify.ts";
import {expect} from "expect";
import {describe, it} from "node:test";
import type {z} from "zod";
await describe(`stringify`, async function executeTests(): Promise<void> {
	await it(`stringifies the issues`, function executeTest(): void {
		const issues: readonly z.core.$ZodIssue[] = [
			{
				code: `invalid_type`,
				expected: `number`,
				message: `Invalid input: expected number`,
				path: [`age`],
			},
			{
				code: `invalid_type`,
				expected: `string`,
				message: `Invalid input: expected string`,
				path: [`name`],
			},
		];
		expect(stringify(issues)).toBe(
			`age: Invalid input: expected number\nname: Invalid input: expected string`,
		);
		return;
	});
	await it(`stringifies a union issue`, function executeTest(): void {
		const issues: readonly z.core.$ZodIssue[] = [
			{
				code: `invalid_union`,
				errors: [
					[
						{
							code: `invalid_type`,
							expected: `string`,
							message: `m1`,
							path: [`a`],
						},
					],
					[
						{
							code: `invalid_type`,
							expected: `number`,
							message: `m2`,
							path: [`b`],
						},
					],
				],
				message: `Invalid input`,
				path: [],
			},
		];
		expect(stringify(issues)).toBe(`and one of:\n\ta: m1\n\tor\n\tb: m2`);
		return;
	});
	return;
});
