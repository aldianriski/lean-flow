import { test } from 'node:test';
import assert from 'node:assert/strict';
import { orderCsv } from './orders.mjs';

test('exports paid orders in input order, with integer cents and no trailing newline', () => {
  const orders = [
    { id: 'B2', cents: 1299, status: 'paid' },
    { id: 'A1', cents: 0, status: 'paid' }
  ];
  assert.equal(orderCsv(orders), 'id,cents\nB2,1299\nA1,0');
});
