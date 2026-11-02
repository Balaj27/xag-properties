const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
require.extensions[".ts"] = (module, file) =>
  module._compile(
    ts.transpileModule(fs.readFileSync(file, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS },
    }).outputText,
    file,
  );
const { hasValidCoordinates } = require("../src/data/map-types.ts");

test("missing and malformed coordinates never reach the map", () => {
  for (const coordinates of [
    null,
    undefined,
    [],
    [null, null],
    [30, null],
    [null, -95],
    [NaN, -95],
    [30, Infinity],
    ["30", "-95"],
    [91, 0],
    [0, 181],
    [30],
    [30, -95, 0],
  ]) {
    assert.equal(
      hasValidCoordinates({ coordinates }),
      false,
      String(coordinates),
    );
  }
});
test("filtering map pins preserves the original card collection", () => {
  const cards = [
    { id: "huffman", coordinates: null },
    { id: "rayford", coordinates: [30.1237009, -95.4071316] },
  ];
  assert.deepEqual(
    cards.filter(hasValidCoordinates).map(({ id }) => id),
    ["rayford"],
  );
  assert.equal(cards.length, 2);
  assert.equal(hasValidCoordinates({ coordinates: [0, 0] }), true);
});
