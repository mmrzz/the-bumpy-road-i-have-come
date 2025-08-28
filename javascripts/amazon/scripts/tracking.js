import { orders, getOrder } from "../data/order.js";
import { getProduct, loadProductsFetch } from '../data/products.js'
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

renderTrackingPage();

function renderTrackingPage() {
    const url = new URL(window.location.href)
    const orderId = url.searchParams.get('orderId');
    const productId = url.searchParams.get('productId');

    

    const product = getProduct(productId);
    const order = getOrder(orderId)

    let trackingProduct;
    order.products.forEach( (product) => { 
        if ( productId === product.productId) {
            trackingProduct = product
        }
    });

    const progress = progressCalculater(order.orderTime, trackingProduct.estimatedDeliveryTime)

    document.querySelector('.main').innerHTML = `      
    <div class="order-tracking">
        <a class="back-to-orders-link link-primary" href="orders.html">
            View all orders
        </a>

        <div class="delivery-date">
            Arriving on ${formatDate(trackingProduct.estimatedDeliveryTime)}
        </div>

        <div class="product-info">
            ${product.name}
        </div>

        <div class="product-info">
            Quantity: ${trackingProduct.quantity}
        </div>

        <img class="product-image" src="${product.image}">

        <div class="progress-labels-container">
            <div class="progress-label js-progress-label-preparing">
            Preparing
            </div>
            <div class="progress-label js-progress-label-shipped">
            Shipped
            </div>
            <div class="progress-label js-progress-label-delivered">
            Delivered
            </div>
        </div>

        <div class="progress-bar-container">
            <div class="progress-bar js-progress-bar" style="width: ${progress}%" ></div>
        </div>
    </div>
    `
    if ( 0 <= progress && progress< 50) {
        document.querySelector('.js-progress-label-preparing').classList.add('current-status')

    } else if ( 50 <= progress && progress < 100) {
        document.querySelector('.js-progress-label-shipped').classList.add('current-status')

    } else {
        document.querySelector('.js-progress-label-delivered').classList.add('current-status')

    }
}

function formatDate(time) {

    const date = dayjs(time);

    return date.format('dddd, MMMM D')
}

function progressCalculater(orderTime, deliveryTime) {
    const start = dayjs(orderTime);
    const finish = dayjs(deliveryTime);
    const now = dayjs();

    const totalDuration = finish.diff(start, 'minute');
    const elapsed = now.diff(start, 'minute');

    let progress = (elapsed / totalDuration) * 100;

    return Math.max(5, Math.min(100, progress));
}