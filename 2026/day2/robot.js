import { readFileSync } from "node:fs";
const instructions = readFileSync("./input.txt", "utf-8").split("");
// const instructions = "roygbvroygbvroygbv".split("");

const cycle = "roygbv".split("");

/**
 * Return distance to next instruction
 * @param {number} cycleIndex
 * @param {number} endIndex
 * @returns
 */
const getDistance = (cycleIndex, endIndex) => {
	if (endIndex > cycleIndex) return endIndex - cycleIndex;
	return endIndex + 6 - cycleIndex;
};

let currentPosition = 0;
let totalDistance = 0;

// Initial robot program
for (const instruction of instructions) {
	const newIndex = cycle.indexOf(instruction);

	totalDistance += getDistance(currentPosition, newIndex);

	currentPosition = newIndex;
}

console.log("Distance travelled:", totalDistance);

// Rearranging
const instructionPool = instructions.slice();
let newProgram = "";

currentPosition = 0;
totalDistance = 0;

// find colour in instruction pool that will give the longest distance
// take it out of the pool and add it to new program

while (instructionPool.length > 0) {
	let longestInstruction = "";
	let longestDistance = 0;

	for (const instruction of instructionPool) {
		let currentDistance = getDistance(
			currentPosition,
			cycle.indexOf(instruction),
		);

		if (currentDistance > longestDistance) {
			longestDistance = currentDistance;
			longestInstruction = instruction;
		}
	}

	totalDistance += longestDistance;
	newProgram += longestInstruction;
	instructionPool.splice(instructionPool.indexOf(longestInstruction), 1);
	currentPosition = cycle.indexOf(longestInstruction);
}

console.log("Distance travelled with rearranged instructions:", totalDistance);
