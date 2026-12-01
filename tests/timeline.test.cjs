const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
// Evaluate the actual pure timeline without starting the browser/audio engines.
const timeline = source.slice(source.indexOf('const CHAPTERS ='), source.indexOf('const WinterWorld ='));
const getTime = vm.runInNewContext(`${timeline}\ngetChapterTime;`);

test('all eight chapters start at the intended scene, including the forest hold', () => {
  const times = [0, 4, 8, 12, 17, 21, 24, 29];
  const scenes = [-1, 0, 2.5, 5.1, 5.1, 8.1, 10.1, 13.65];
  times.forEach((time, index) => {
    const state = getTime(time);
    assert.equal(state.index, index);
    assert.equal(state.scene, scenes[index]);
    if (index) assert.equal(getTime(time - 0.001).index, index - 1);
  });
  assert.equal(getTime(14.5).scene, 5.1);
});

test('scene time stays continuous and monotonic through every transition', () => {
  let previous = getTime(0);
  for (let tick = 1; tick <= 6000; tick++) {
    const state = getTime(tick / 100);
    assert.ok(state.progress >= 0 && state.progress <= 1);
    assert.ok(state.scene >= previous.scene);
    assert.ok(state.scene - previous.scene < 0.011);
    assert.ok(state.index >= previous.index && state.index <= 7);
    previous = state;
  }
});

test('the selected Free Fire soundtrack exists with the exact deployed filename', () => {
  const match = source.match(/new Audio\(("[^"]+")\)/);
  assert.ok(match);
  const filename = JSON.parse(match[1]);
  assert.match(filename, /Free Fire Remix/);
  assert.ok(fs.statSync(path.join(root, filename)).size > 0);
});
