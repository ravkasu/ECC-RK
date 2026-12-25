'use strict';

const fs = require('fs');

// True when `pid` names a process that is still running.
//
// process.kill(pid, 0) succeeds for a zombie too: a killed process whose parent has not reaped it
// yet. Orphaned descendants are reparented to PID 1, and in some containers PID 1 is not an init
// that reaps them, so a process the code under test stopped correctly can linger as a zombie for
// the rest of the run. On Linux, read its state from /proc and count a zombie (Z) or dead (X)
// process as gone. Elsewhere, or when /proc cannot be read, fall back to the signal-0 probe.
function isProcessRunning(pid, deps = {}) {
  const kill = deps.kill || process.kill.bind(process);
  const readFile = deps.readFileSync || fs.readFileSync;
  const platform = deps.platform || process.platform;
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    kill(pid, 0);
  } catch (error) {
    if (error && error.code === 'EPERM') return true;
    return false;
  }
  if (platform !== 'linux') return true;
  let stat;
  try {
    stat = readFile(`/proc/${pid}/stat`, 'utf8');
  } catch (error) {
    return !(error && error.code === 'ENOENT');
  }
  // Format: "pid (comm) S ...". comm may contain ") ", so split on the last one.
  const state = stat.slice(stat.lastIndexOf(') ') + 2).charAt(0);
  return state !== 'Z' && state !== 'X';
}

module.exports = { isProcessRunning };
