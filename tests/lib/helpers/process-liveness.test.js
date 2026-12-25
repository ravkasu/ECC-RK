'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { isProcessRunning } = require('./process-liveness');

function errno(code) {
  const error = new Error(code);
  error.code = code;
  return error;
}

const alive = () => true;
const stat = state => () => `123 (my) proc) ${state} 1 123 123 0 -1`;

test('rejects pids that are not positive integers', () => {
  for (const pid of [0, -1, 1.5, NaN, '12', null, undefined]) {
    assert.equal(isProcessRunning(pid, { kill: alive }), false);
  }
});

test('a pid the signal probe cannot find is gone; one it may not signal is running', () => {
  assert.equal(isProcessRunning(123, { kill: () => { throw errno('ESRCH'); } }), false);
  assert.equal(isProcessRunning(123, { kill: () => { throw errno('EPERM'); } }), true);
});

test('on Linux a zombie or dead process is gone, any other state is running', () => {
  for (const state of ['Z', 'X']) {
    assert.equal(isProcessRunning(123, { kill: alive, platform: 'linux', readFileSync: stat(state) }), false, state);
  }
  for (const state of ['R', 'S', 'D', 'T', 't', 'I']) {
    assert.equal(isProcessRunning(123, { kill: alive, platform: 'linux', readFileSync: stat(state) }), true, state);
  }
});

test('a /proc entry that vanished means gone; any other read failure keeps the signal answer', () => {
  const missing = () => { throw errno('ENOENT'); };
  const denied = () => { throw errno('EACCES'); };
  assert.equal(isProcessRunning(123, { kill: alive, platform: 'linux', readFileSync: missing }), false);
  assert.equal(isProcessRunning(123, { kill: alive, platform: 'linux', readFileSync: denied }), true);
});

test('off Linux the signal probe decides, without reading /proc', () => {
  const unread = () => { throw new Error('must not read /proc'); };
  assert.equal(isProcessRunning(123, { kill: alive, platform: 'darwin', readFileSync: unread }), true);
});

test('a real child is running until it exits and is reaped', async () => {
  const child = spawn(process.execPath, ['-e', 'setTimeout(() => {}, 30000)'], { stdio: 'ignore' });
  try {
    assert.equal(isProcessRunning(child.pid), true);
  } finally {
    const exited = new Promise(resolve => child.once('exit', resolve));
    child.kill('SIGKILL');
    await exited;
  }
  assert.equal(isProcessRunning(child.pid), false);
});
