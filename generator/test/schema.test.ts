import { test } from "node:test";
import assert from "node:assert/strict";

import { assetLine, compareLines, isExactVersion, lineMatches, parseLine } from "../schema.ts";

test("parseLine reduces versions to major.minor", () => {
	assert.equal(parseLine("3.6"), "3.6");
	assert.equal(parseLine("3.4.5"), "3.4");
	assert.equal(parseLine("3.5.0-rc.4"), "3.5");
	assert.equal(parseLine("3.5.0-b1"), "3.5");
	assert.equal(parseLine("3.4.0-rc2"), "3.4");
	assert.equal(parseLine("v3.7.1"), "3.7");
	assert.equal(parseLine("3.10"), "3.10");
});

test("parseLine keeps a bare major and rejects garbage", () => {
	assert.equal(parseLine("3"), "3");
	assert.equal(parseLine("not_found"), null);
	assert.equal(parseLine(""), null);
	assert.equal(parseLine(undefined), null);
});

test("assetLine needs all platforms in line", () => {
	assert.equal(assetLine({ dwc: "3.6" }), "3.6");
	assert.equal(assetLine({ dwc: "3.6.1", dsf: "3.6" }), "3.6");
	assert.equal(assetLine({ dwc: "3.7", dsf: "3.6" }), null);
	assert.equal(assetLine({ dsf: "3" }), "3");
	assert.equal(assetLine({ dwc: "3.6", dsf: "3" }), "3.6");
	assert.equal(assetLine({ dwc: "4.0", dsf: "3" }), null);
	assert.equal(assetLine({}), null);
});

test("lineMatches treats a bare major as a prefix like DSF and DWC do", () => {
	assert.equal(lineMatches("3.6", "3.6"), true);
	assert.equal(lineMatches("3.6", "3.7"), false);
	assert.equal(lineMatches("3", "3.7"), true);
	assert.equal(lineMatches("3", "4.0"), false);
	assert.equal(lineMatches("3", "3"), true);
	assert.equal(lineMatches(null, "3.7"), false);
});

test("isExactVersion flags versions more specific than major.minor", () => {
	assert.equal(isExactVersion("3.6.0"), true);
	assert.equal(isExactVersion("3.5.0-rc.4"), true);
	assert.equal(isExactVersion("3.6"), false);
	assert.equal(isExactVersion("3"), false);
});

test("compareLines sorts newest first", () => {
	assert.deepEqual(["3.5", "3.10", "3.7", "4.0"].sort(compareLines), ["4.0", "3.10", "3.7", "3.5"]);
});
