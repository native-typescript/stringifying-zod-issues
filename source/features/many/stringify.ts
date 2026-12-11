import {one_} from "../one/module.ts";
import type {z} from "zod";
export function stringify(issues: readonly z.core.$ZodIssue[]): string {
	const stringifiedIssues: string[] = [] as const;
	for (const issue of issues) {
		const stringifiedIssue = one_.stringify(issue) satisfies string;
		stringifiedIssues.push(stringifiedIssue);
		continue;
	}
	const stringifiedZodIssues = stringifiedIssues.join(`\n`) satisfies string;
	return stringifiedZodIssues;
}
