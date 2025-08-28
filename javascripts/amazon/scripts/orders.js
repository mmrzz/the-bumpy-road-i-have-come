import {orders} from '../data/order.js'
import {cart, addToCart, getCart} from '../data/cart.js'
import { formatCurrency } from './utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { getProduct, products } from '../data/products.js';

renderOrderSummary();

function renderOrderSummary(){

    getCart()
    document.querySelector('.js-cart-quantity').innerHTML = cart.length;

    let orderSummaryHTML = '';

    orders.forEach((order) => {

        const orderPlacedDateString = dateFormat(order.orderTime)

        orderSummaryHTML += 
        `
        <div class="order-container">
            
            <div class="order-header">
            <div class="order-header-left-section">
                <div class="order-date">
                <div class="order-header-label">Order Placed:</div>
                <div>${orderPlacedDateString}</div>
                </div>
                <div class="order-total">
                <div class="order-header-label">Total:</div>
                <div>$${formatCurrency(order.totalCostCents)}</div>
                </div>
            </div>

            <div class="order-header-right-section">
                <div class="order-header-label">Order ID:</div>
                <div>${order.id}</div>
            </div>
            </div>

        <div class="order-details-grid">
            ${orderProductDetail(order)}
        </div>
        `;
    });

    document.querySelector('.js-orders-grid').innerHTML = orderSummaryHTML;

    document.querySelectorAll('.js-buy-again-button').forEach( (element) => {
        element.addEventListener('click', () => {
            const productId = element.dataset.productId;
            addToCart(productId, 1);
            renderOrderSummary();
        });
    });

    document.querySelectorAll('.js-track-package-button').forEach( (element) => {
        element.addEventListener('click', () => {
            const productId = element.dataset.productId;
            const orderId = element.dataset.orderId;

            window.location.href = `tracking.html?productId=${productId}&orderId=${orderId}`;
        });
    });
}

function orderProductDetail(order) {
    let orderProductDetailHTML = ''

    order.products.forEach((product) => {
        let matchingItem = getProduct(product.productId);

        const DeliveryDateString = dateFormat(product.estimatedDeliveryTime)

        orderProductDetailHTML += `
            <div class="product-image-container">
                    <img src="${matchingItem.image}">
            </div>

            <div class="product-details">
                    <div class="product-name">
                    ${matchingItem.name}
                    </div>
                    <div class="product-delivery-date">
                    Arriving on: ${DeliveryDateString}
                    </div>
                    <div class="product-quantity">
                    Quantity: ${product.quantity}
                    </div>
                    <button class="buy-again-button js-buy-again-button button-primary" data-product-id="${product.productId}">
                    <img class="buy-again-icon" src="images/icons/buy-again.png">
                    <span class="buy-again-message">Buy it again</span>
                    </button>
                </div>

                <div class="product-actions">
                    <button class="track-package-button js-track-package-button button-secondary" data-product-id="${product.productId}" data-order-id="${order.id}">
                        Track package
                    </button>
                </div>
        `
    });

    return orderProductDetailHTML
}

function dateFormat(time) {
    const date = dayjs(time);

    return date.format('MMMM D')
}