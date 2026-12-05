var test = require('node:test');
var assert = require('node:assert/strict');
var orders = require('../lib/orders');
var dates = require('../lib/dates');
var ledger = require('../lib/ledger');

function sampleOrders() {
  return {
    orders: [
      { id: 1, date: '15/03/2022' },
      { id: 2, date: '30/01/2022' },
      { id: 3, date: '28/12/2021' }
    ]
  };
}

function sampleLedger() {
  return {
    customers: [{ id: 7, name: 'Meera', openingBalance: 0, totalBilled: 2432.01, totalSettled: 1200 }],
    nextSettlementId: 1,
    settlements: []
  };
}

test('orders.list sorts DD/MM/YYYY dates newest first by real date', function () {
  var result = orders.list(sampleOrders());
  assert.deepEqual(result.map(function (order) { return order.id; }), [1, 2, 3]);
});

test('orders.list applies YYYY-MM-DD date-picker filters correctly to DD/MM/YYYY order dates', function () {
  var db = sampleOrders();

  assert.deepEqual(orders.list(db, { from: '2022-01-30' }).map(function (order) { return order.id; }), [1, 2]);
  assert.deepEqual(orders.list(db, { to: '2022-03-15' }).map(function (order) { return order.id; }), [1, 2, 3]);
  assert.deepEqual(orders.list(db, { from: '2021-12-28', to: '2022-03-15' }).map(function (order) { return order.id; }), [1, 2, 3]);
});

test('dates.normalizeDateKey produces sortable keys from picker and stored dates', function () {
  assert.equal(dates.normalizeDateKey('2022-03-15'), '2022-03-15');
  assert.equal(dates.normalizeDateKey(' 30/01/2022 '), '2022-01-30');
  assert.equal(dates.normalizeDateKey(''), '');
});

test('CURRENT BEHAVIOUR: ledger.recordSettlement with numeric amount updates Meera to ₹732.01', function () {
  var db = sampleLedger();
  var result = ledger.recordSettlement(db, 7, 500, 'cash');

  assert.equal(result.ok, true);
  assert.equal(result.customer.totalSettled, 1700);
  assert.equal(result.customer.balance, 732.01);
  assert.equal(result.settlement.amount, 500);
});

test('ledger.recordSettlement treats a string amount as a number and updates Meera to ₹732.01', function () {
  var db = sampleLedger();
  var result = ledger.recordSettlement(db, 7, '500', 'cash');

  assert.equal(result.ok, true);
  assert.equal(result.customer.totalSettled, 1700);
  assert.equal(result.customer.balance, 732.01);
  assert.equal(result.settlement.amount, 500);
});

test('ledger.recordSettlement rejects zero, negative, and non-numeric amounts without changing the customer', function () {
  [0, -1, 'not-a-number'].forEach(function (amount) {
    var db = sampleLedger();
    var result = ledger.recordSettlement(db, 7, amount, 'cash');

    assert.equal(result.ok, false);
    assert.equal(result.error, 'Settlement amount must be greater than zero');
    assert.equal(db.customers[0].totalSettled, 1200);
    assert.equal(db.customers[0].balance, undefined);
    assert.equal(db.settlements.length, 0);
    assert.equal(db.nextSettlementId, 1);
  });
});
