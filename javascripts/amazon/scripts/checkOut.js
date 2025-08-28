import { renderOrderSummary } from "./check-out/orderSummary.js";
import { renderPaymentSummary } from "./check-out/paymentSummary.js";
import '../data/cartOOP.js';
import { products } from "../data/products.js";

// async function loadPage() {
//     try {
//         // throw 'error thrown';

//         await loadProductsFetch();
//     } catch (error) {
//         console.log(error)
//     }

//     renderOrderSummary();
//     renderPaymentSummary();
// }

// loadPage();

// loadProductsFetch().then( () => {
//     renderOrderSummary();
//     renderPaymentSummary();
// });

// loadProducts (() => {
//     renderOrderSummary();
//     renderPaymentSummary();
// });

renderOrderSummary();
renderPaymentSummary();