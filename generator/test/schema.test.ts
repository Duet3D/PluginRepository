import { test } from "node:test";
import assert from "node:assert/strict";

import { assetLine, compareLines, parseLine } from "../schema.ts";

test("parseLine reduces versions to major.minor", () => {
	assert.equal(parseLine("3.6"), "3.6");
	assert.equal(parseLine("3.4.5"), "3.4");
	assert.equal(parseLine("3.5.0-rc.4"), "3.5");
	assert.equal(parseLine("3.5.0-b1"), "3.5");
	assert.equal(parseLine("3.4.0-rc2"), "3.4");
	assert.equal(parseLine("v3.7.1"), "3.7");
	assert.equal(parseLine("3.10"), "3.10");
});

test("parseLine rejects versions without a minor", () => {
	assert.equal(parseLine("3"), null);
	assert.equal(parseLine("not_found"), null);
	assert.equal(parseLine(""), null);
	assert.equal(parseLine(undefined), null);
});

test("assetLine needs all platforms in line", () => {
	assert.equal(assetLine({ dwc: "3.6" }), "3.6");
	assert.equal(assetLine({ dwc: "3.6.1", dsf: "3.6" }), "3.6");
	assert.equal(assetLine({ dwc: "3.7", dsf: "3.6" }), null);
	assert.equal(assetLine({ dsf: "3" }), null);
	assert.equal(assetLine({}), null);
});

test("compareLines sorts newest first", () => {
	assert.deepEqual(["3.5", "3.10", "3.7", "4.0"].sort(compareLines), ["4.0", "3.10", "3.7", "3.5"]);
});
