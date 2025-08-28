import { formatCurrency } from "../scripts/utils/money.js";

console.log('test suite: format currency--------')

console.log('basic test')
if (formatCurrency(2009) === "20.09") {
    console.log('passed');
}else {
    console.log('failed')
}

console.log('zero test')
if (formatCurrency(0) === "0.00") {
    console.log('passed');
}else {
    console.log('failed')
}

console.log('round up test')
if (formatCurrency(2000.5) === "20.01") {
    console.log('passed');
}else {
    console.log('failed')
}
console.log('-----------------------------------')