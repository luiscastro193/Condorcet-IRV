"use strict";
export default async function sort(values, compare) {
	if (values.length <= 1)
		return values.map(value => [value]);
	
	let half = Math.trunc(values.length / 2);
	let a = await sort(values.slice(0, half), compare);
	let b = await sort(values.slice(half), compare);
	let groups = [];
	
	while (a.length && b.length) {
		let order = await compare(a[0][0], b[0][0]);
		
		if (order != 0)
			groups.push((order < 0 ? a : b).shift());
		else
			groups.push([...a.shift(), ...b.shift()]);
	}
	
	return groups.concat(a, b);
}
