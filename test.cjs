'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { analyze, training } = require('./dist/model.js');
const checks = [
  ['Reply with your OTP so we can unblock your account', 'high', 'secrets'],
  ['Final warning: pay a redelivery fee immediately', 'high', 'money'],
  ['To receive your cashback, scan this QR code and enter your UPI PIN', 'high', 'upi'],
  ['Never share your security code. Your appointment is confirmed tomorrow.', 'low'],
  ['Your package can be collected from the front desk tomorrow.', 'low'],
  ['room 204 meeting after lunch', 'low'],
  ['zqxvr tlhxz', 'check'],
];
for (const [input, level, signal] of checks) {
  const report = analyze(input);
  assert.equal(report.level, level, input + ': ' + JSON.stringify(report));
  if (signal) assert(report.signals.some(item => item.id === signal), input);
  if (input.startsWith('Never')) assert(!report.signals.some(item => item.id === 'secrets'));
}
assert(training.scam.length >= 20 && training.routine.length >= 20);
for (const asset of fs.readFileSync(__dirname + '/dist/index.html', 'utf8').matchAll(/(?:src|href)="([^"/]+\.(?:js|css))"/g)) assert(fs.existsSync(__dirname + '/dist/' + asset[1]), asset[1]);
assert(!/\b(?:fetch|XMLHttpRequest|localStorage|sessionStorage)\b/.test(fs.readFileSync(__dirname + '/dist/app.js', 'utf8')));
console.log(checks.length + ' held-out classifier cases plus asset/privacy checks passed');
