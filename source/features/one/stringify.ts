import {utilities_} from "../../utilities/module.ts";
import type {z} from "zod";
export function stringify(issue: z.core.$ZodIssue): string {
	const stringifiedPath = utilities_.stringifyingPath_.stringify(
		issue.path,
	) satisfies string;
	if (issue.code === `invalid_union`) {
		const stringifiedBranches: string[] = [];
		for (const branch of issue.errors) {
			const stringifiedBranch: string[] = [];
			for (const nestedIssue of branch) {
				const stringifiedNestedIssue = stringify(nestedIssue) satisfies string;
				stringifiedBranch.push(stringifiedNestedIssue);
				continue;
			}
			const indentedBranch: string[] = [];
			for (const line of stringifiedBranch.join(`\n`).split(`\n`)) {
				indentedBranch.push(`\t${line}`);
				continue;
			}
			stringifiedBranches.push(indentedBranch.join(`\n`));
			continue;
		}
		const stringifiedIssue = `${stringifiedPath}and one of:
${stringifiedBranches.join(`\n\tor\n`)}` as const satisfies string;
		return stringifiedIssue;
	} else {
		const stringifiedIssue =
			`${stringifiedPath}${issue.message}` as const satisfies string;
		return stringifiedIssue;
	}
}
