/** Export orders whose IDs are alphanumeric and amounts are integer cents. */
export function orderCsv(orders) {
  if (orders.length === 0) return '';
  const rows = orders.map(order => order.id + ',' + order.cents);
  return ['id,cents', ...rows].join('\n');
}
