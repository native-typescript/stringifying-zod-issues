import {stringifyingSegmentOfPath_} from "./stringifying-segment-of-path/module.ts";
export function stringify(path: readonly PropertyKey[]): string {
	const stringifiedSegments: string[] = [] as const;
	for (const segment of path) {
		const stringifiedSegment = stringifyingSegmentOfPath_.stringify(
			segment,
		) satisfies string;
		const stringifiedSegmentWithSeparator =
			`${stringifiedSegment}: ` as const satisfies string;
		stringifiedSegments.push(stringifiedSegmentWithSeparator);
		continue;
	}
	const stringifiedPath = stringifiedSegments.join(``) satisfies string;
	return stringifiedPath;
}
