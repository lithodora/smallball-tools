// Test for the 10★ watch robot (scripts/ten-star.mjs):  node tools/ten-star-test.mjs
import assert from "assert";
import fs from "fs";
import http from "http";
import os from "os";
import path from "path";
import { execFile } from "child_process";
import { promisify } from "util";
import { fileURLToPath } from "url";
import { addReading, fresh } from "../scripts/ten-star.mjs";

const R = (id, stars) => ({ team_id: id, name: "Club " + id, stars });
const H = fresh();
addReading(H, [R(1, 90), R(2, 84), R(3, 92)], "t1");
assert.deepEqual(Object.keys(H.clubs), ["1", "3"], "84 isn't tracked, 85+ is");
assert.equal(H.crossings.length, 0, "a first sighting is not a crossing");
addReading(H, [R(1, 91), R(3, 90)], "t2");
assert.deepEqual(H.crossings, [["t2", "1", "up", 90, 91], ["t2", "3", "down", 92, 90]]);
assert.equal(addReading(H, [R(1, 91), R(3, 90)], "t3"), false, "same stars, nothing to save");
addReading(H, [R(3, 83)], "t4");
assert.equal(H.clubs[1].now, null); assert.equal(H.crossings.length, 2, "leaving the lists is not a crossing");
assert.equal(H.clubs[3].now, 83, "still followed below 85"); assert.deepEqual(H.clubs[3].best, [92, "t1"]);
addReading(H, [R(1, 89), R(3, 83)], "t5");
assert.deepEqual(H.crossings[2], ["t5", "1", "down", 91, 89], "back after a gap below the line");
addReading(H, [R(3, 86)], "t6", false);
assert.equal(H.clubs[1].now, 89, "a part reading says nothing about the other clubs");

// The robot itself, against a stand-in SmallBall
let lists = { 10: [R(7, 92)], 9: [R(8, 90)] }, status = 200;
const srv = http.createServer((q, a) => { a.statusCode = status; a.end(JSON.stringify({ rows: lists[new URL(q.url, "http://x").searchParams.get("star")] })); });
await new Promise((r) => srv.listen(0, "127.0.0.1", r));
const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "ten-")), "ten-star.json");
const robot = fileURLToPath(new URL("../scripts/ten-star.mjs", import.meta.url));
const run = () => promisify(execFile)(process.execPath, [robot, "--base", "http://127.0.0.1:" + srv.address().port, "--out", out, "--pause", "0"]);
const file = () => fs.readFileSync(out, "utf8");
try {
  await run(); const a = file(); assert.equal(JSON.parse(a).clubs[7].now, 92);
  await run(); assert.equal(file(), a, "no change, file untouched");
  lists = { 10: [], 9: [] }; await run(); assert.equal(file(), a, "empty lists between seasons save nothing");
  status = 403; await assert.rejects(run()); assert.equal(file(), a, "a refused read saves nothing");
  status = 200; lists = { 10: [], 9: [R(7, 90), R(8, 90)] }; await run(); assert.equal(JSON.parse(file()).crossings[0][2], "down");
  fs.writeFileSync(out, "{broken"); await assert.rejects(run()); assert.equal(file(), "{broken", "a broken history is never started over");
} finally { srv.close(); }
console.log("10★ watch: all checks passed");
