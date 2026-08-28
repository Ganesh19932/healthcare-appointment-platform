const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');

const doctorRoutes = require('../routes/doctorRoutes');

function getRoutePaths(router) {
  return router.stack.filter((layer) => layer.route).map((layer) => layer.route.path);
}

test('doctor routes prioritize me/availability before generic :id route', () => {
  const paths = getRoutePaths(doctorRoutes);
  const meIndex = paths.indexOf('/me/availability');
  const idIndex = paths.indexOf('/:id');

  assert.notEqual(meIndex, -1, 'Expected /me/availability route to exist');
  assert.notEqual(idIndex, -1, 'Expected /:id route to exist');
  assert.ok(meIndex < idIndex, 'Specific /me/availability route should be registered before /:id');
});
