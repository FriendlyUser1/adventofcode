import { readFileSync } from "node:fs";
const input = readFileSync("./input.txt", "utf-8").split("\n");

const idOcurrences = new Map();

for (let i = 0; i < input.length; i++) {
	const id = parseInt(input[i]);
	idOcurrences.set(id, (idOcurrences.get(id) ?? 0) + 1);
}

const mostCommon = Array.from(idOcurrences)
	.sort((a, b) => b[1] - a[1])
	.slice(0, 3)
	.reduce((prev, c) => prev * c[0], 1);

const leastCommon = Array.from(idOcurrences)
	.sort((a, b) => a[1] - b[1])
	.slice(0, 3)
	.reduce((prev, c) => prev * c[0], 1);

console.log("3 most common multiplied:", mostCommon);
console.log("3 least common multiplied:", leastCommon);
