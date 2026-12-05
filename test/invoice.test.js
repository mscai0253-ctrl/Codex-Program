'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');
var invoice = require('../lib/invoice');
var pricing = require('../lib/pricing');

var cases = [
  {
    id: 1001,
    coupon: '',
    items: [
      { name: 'Rice', price: 100, qty: 2, hsn: '1006', gstRate: 5 },
      { name: 'Ghee', price: 200, qty: 1, hsn: '0405', gstRate: 12 }
    ],
    invoiceFigures: { subtotal: 400, discount: 0, tax: 34, cgst: 17, sgst: 17, total: 434 },
    pricingFigures: { subtotal: 400, discount: 0, tax: 34, cgst: 17, sgst: 17, total: 434 }
  },
  {
    id: 1002,
    coupon: 'SAVE10',
    items: [
      { name: 'Ghee', price: 1000, qty: 1, hsn: '0405', gstRate: 12 }
    ],
    invoiceFigures: { subtotal: 1000, discount: 100, tax: 108, cgst: 54, sgst: 54, total: 1008 },
    pricingFigures: { subtotal: 1000, discount: 100, tax: 108, cgst: 54, sgst: 54, total: 1008 }
  },
  {
    id: 1004,
    coupon: 'SAVE10',
    items: [
      { name: 'Cold-Pressed Groundnut Oil 5L', sku: 'OIL-002', price: 1120, qty: 2, hsn: '1508', gstRate: 5 }
    ],
    invoiceFigures: { subtotal: 2240, discount: 150, tax: 104.5, cgst: 52.25, sgst: 52.25, total: 2194.5 },
    pricingFigures: { subtotal: 2240, discount: 150, tax: 104.5, cgst: 52.25, sgst: 52.25, total: 2194.5 }
  },
  {
    id: 1008,
    coupon: '',
    items: [
      { name: 'Tea', price: 500, qty: 1, hsn: '0902', gstRate: 18 }
    ],
    invoiceFigures: { subtotal: 500, discount: 0, tax: 90, cgst: 45, sgst: 45, total: 590 },
    pricingFigures: { subtotal: 500, discount: 0, tax: 90, cgst: 45, sgst: 45, total: 590 }
  }
];

cases.forEach(function (scenario) {
  test('CURRENT BEHAVIOUR: invoice figures for order #' + scenario.id, function () {
    var order = { id: scenario.id, coupon: scenario.coupon, items: scenario.items };
    var invoiceFigures = invoice.computeInvoiceFigures(order);
    var pricingFigures = pricing.computeTotals(order.items, order.coupon);

    assert.deepEqual({
      subtotal: invoiceFigures.subtotal,
      discount: invoiceFigures.discount,
      tax: invoiceFigures.tax,
      cgst: invoiceFigures.cgst,
      sgst: invoiceFigures.sgst,
      total: invoiceFigures.total
    }, scenario.invoiceFigures);
    assert.deepEqual({
      subtotal: pricingFigures.subtotal,
      discount: pricingFigures.discount,
      tax: pricingFigures.tax,
      cgst: pricingFigures.cgst,
      sgst: pricingFigures.sgst,
      total: pricingFigures.total
    }, scenario.pricingFigures);
  });

  test('invoice matches checkout figures for order #' + scenario.id, function () {
    var order = { id: scenario.id, coupon: scenario.coupon, items: scenario.items };
    var invoiceFigures = invoice.computeInvoiceFigures(order);
    var checkoutFigures = pricing.computeTotals(order.items, order.coupon);

    assert.deepEqual({
      subtotal: invoiceFigures.subtotal,
      discount: invoiceFigures.discount,
      tax: invoiceFigures.tax,
      cgst: invoiceFigures.cgst,
      sgst: invoiceFigures.sgst,
      total: invoiceFigures.total
    }, {
      subtotal: checkoutFigures.subtotal,
      discount: checkoutFigures.discount,
      tax: checkoutFigures.tax,
      cgst: checkoutFigures.cgst,
      sgst: checkoutFigures.sgst,
      total: checkoutFigures.total
    });
    assert.deepEqual(invoiceFigures.rows.map(function (row) {
      return { gstPercent: row.gstPercent, lineTax: row.lineTax };
    }), checkoutFigures.lines.map(function (line) {
      return { gstPercent: line.gstPercent, lineTax: line.tax };
    }));
  });
});

