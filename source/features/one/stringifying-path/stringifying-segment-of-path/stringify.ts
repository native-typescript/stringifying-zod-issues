export function stringify(segment: PropertyKey): string {
	if (typeof segment === `number`) {
		const stringifiedSegment = segment.toString(10) satisfies string;
		return stringifiedSegment;
	} else if (typeof segment === `string`) {
		return segment;
	} else {
		const stringifiedSegment = segment.toString() satisfies string;
		return stringifiedSegment;
	}
}
