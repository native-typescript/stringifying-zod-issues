import {stringifyingPath_} from "./stringifying-path/module.ts";
import type {z} from "zod";
export function stringify(issue: z.core.$ZodIssue): string {
	const stringifiedPath = stringifyingPath_.stringify(
		issue.path,
	) satisfies string;
	if (issue.code === `invalid_union`) {
		const stringifiedBranches: string[] = [] as const;
		for (const branch of issue.errors) {
			const stringifiedBranch: string[] = [] as const;
			for (const nestedIssue of branch) {
				const stringifiedNestedIssue = stringify(nestedIssue) satisfies string;
				stringifiedBranch.push(stringifiedNestedIssue);
				continue;
			}
			const indentedBranch: string[] = [] as const;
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
