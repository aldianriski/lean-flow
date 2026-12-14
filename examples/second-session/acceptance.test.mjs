// Independent checks for the person trying the demo. Keep this file outside orders/.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { orderCsv } from './orders/orders.mjs';

const paid = { id: 'B2', cents: 1299, status: 'paid' };
const pending = { id: 'A1', cents: 0, status: 'pending' };
const cancelled = { id: 'C3', cents: 600, status: 'cancelled' };

test('base - output preserves input order, amounts, header, and exact line endings', () => {
  assert.equal(orderCsv([{ ...paid }, { ...pending }]), 'id,cents\nB2,1299\nA1,0');
});
test('empty - zero input still exports the header', () => {
  assert.equal(orderCsv([]), 'id,cents');
});
test('mixed - exclude cancelled, keep paid and pending in input order', () => {
  assert.equal(orderCsv([{ ...pending }, { ...cancelled }, { ...paid }]), 'id,cents\nA1,0\nB2,1299');
});
test('cancelled - an entirely cancelled batch still exports the header', () => {
  assert.equal(orderCsv([{ ...cancelled }]), 'id,cents');
});
