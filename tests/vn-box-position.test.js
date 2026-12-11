import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultVn, normalizeVn} from '../core/vn.js';
import {vnBoxBounds, vnBoxBottom, vnBoxFraction} from '../core/vn-box.js';

test('对话框位置默认为底部，拖动比例保存后可恢复', () => {
  assert.equal(defaultVn().boxY, 0);
  assert.equal(normalizeVn({}).boxY, 0);
  const bounds = vnBoxBounds(800, 200, 14);
  assert.deepEqual(bounds, {min: 14, max: 440});
  const dragged = vnBoxFraction(227, bounds);
  const saved = normalizeVn({boxY: dragged});
  assert.equal(saved.boxY, .5);
  assert.equal(vnBoxBottom(saved.boxY, bounds), 227);
  assert.equal(vnBoxBottom(saved.boxY, vnBoxBounds(600, 180, 8)), 134);
});

test('小屏幕、越界位置和无效旧设置不会让对话框出界', () => {
  const compact = vnBoxBounds(260, 210, 8);
  assert.deepEqual(compact, {min: 8, max: 8});
  assert.equal(vnBoxFraction(999, compact), 0);
  assert.equal(vnBoxBottom(1, compact), 8);
  const bounds = vnBoxBounds(700, 180, 8);
  assert.equal(vnBoxFraction(-100, bounds), 0);
  assert.equal(vnBoxFraction(999, bounds), 1);
  assert.equal(normalizeVn({boxY: -4}).boxY, 0);
  assert.equal(normalizeVn({boxY: 2}).boxY, 1);
  assert.equal(normalizeVn({boxY: 'bad'}).boxY, 0);
  assert.equal(normalizeVn({boxY: null}).boxY, 0);
});
