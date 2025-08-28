import { cart, removeFromCart, saveToStorage, updateDeliveryOption } from '../../data/cart.js';
import { getProduct } from '../../data/products.js';
import { formatCurrency } from '../utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliveryOptions, getDeliveryOption } from '../../data/delivaryOptions.js';
import { renderPaymentSummary } from './paymentSummary.js';

export function renderOrderSummary() {

    let cartSummary = "";

    if ( cart.length === 0 ) {
        cartSummary = "Your shopping list is empty."
    } else {
        cart.forEach( (item) => {

            const productId = item.productId;
            const matchingProduct = getProduct(productId)

            const deliveryOptionId = item.deliveryOptionId;
            const deliveryOption = getDeliveryOption(deliveryOptionId)

            const today = dayjs();
            const deliveryDate = today.add(deliveryOption.deliveryDays, 'days');
            const dayString = deliveryDate.format('dddd, MMMM D');

            cartSummary += `
                <div class="cart-item-container js-cart-item-${matchingProduct.id} js-cart-item-container">
                        <div class="delivery-date js-delivery-date-${matchingProduct.id}">
                        Delivery date: ${dayString}
                        </div>

                        <div class="cart-item-details-grid">
                        <img class="product-image"
                            src="${matchingProduct.image}">

                        <div class="cart-item-details">
                            <div class="product-name">
                            ${matchingProduct.name}
                            </div>
                            <div class="product-price">
                                ${matchingProduct.getPrice()}
                            </div>
                            <div class="product-quantity js-product-quantity-${matchingProduct.id}">
                            <span>
                                Quantity: <span class="quantity-label">${item.quantity}</span>
                            </span>
                            <span class="update-quantity-link link-primary js-update-quantity-link" data-product-id = "${matchingProduct.id}">
                                Update
                            </span>
                            
                            <input class="input-update-quantity js-input-update-quantity-${productId}" type="number" style="display: none;">

                            <span class="delete-quantity-link link-primary js-delete-link js-delete-link-${matchingProduct.id}" data-product-id = "${matchingProduct.id}">
                                Delete
                            </span>
                            </div>
                        </div>

                        <div class="delivery-options">
                            <div class="delivery-options-title">
                            Choose a delivery option:
                            </div>
                            ${dileveryOptionHTML(matchingProduct, item)}
                        </div>
                        </div>
                    </div>
                    `;
        });
    };


    function dileveryOptionHTML(matchingProduct, item) {
        let deliveryHTML = ''

        deliveryOptions.forEach( (deliveryOption) => {
            const today = dayjs();
            const deliveryDate = today.add(deliveryOption.deliveryDays, 'days');
            const dayString = deliveryDate.format('dddd, MMMM D');

            const priceString = deliveryOption.priceCents === 0
                ? 'FREE'
                : `$${formatCurrency(deliveryOption.priceCents)}`

            const isChecked = deliveryOption.id === item.deliveryOptionId;
            
            deliveryHTML += 
            `<div class="delivery-option js-delivery-option" data-product-id="${matchingProduct.id}" data-delivery-option-id = "${deliveryOption.id}">
                        <input type="radio" ${isChecked ? 'checked' : ''}
                            class="delivery-option-input"
                            name="delivery-option-${matchingProduct.id}">
                        <div>
                            <div class="delivery-option-date">
                            ${dayString}
                            </div>
                            <div class="delivery-option-price">
                            ${priceString} - Shipping
                            </div>
                        </div>
            </div>`
        });

        return deliveryHTML
    };

    document.querySelector('.js-order-summary').innerHTML = cartSummary;

    document.querySelectorAll('.js-delete-link').forEach( (link) => {
        link.addEventListener('click', () => {
            const productId = link.dataset.productId;

            removeFromCart(productId);

            renderOrderSummary();
            renderPaymentSummary();
        });
    });

    document.querySelectorAll('.js-delivery-option').forEach( (Element) => {
        Element.addEventListener('click', () => {
            const {productId, deliveryOptionId} = Element.dataset;
            updateDeliveryOption(productId, deliveryOptionId);
            renderOrderSummary();
            renderPaymentSummary();

        });
    });

    document.querySelectorAll('.js-update-quantity-link').forEach( (Element) => {
        let inputVisible = false;

        Element.addEventListener('click', () => {
            const productId = Element.dataset.productId;
            const numberInput = document.querySelector(`.js-input-update-quantity-${productId}`)
            // const newQuantity = numberInput.value
            
            if (!inputVisible) {
                numberInput.style.display = 'inline';
                numberInput.focus();
                inputVisible = true;
            } else {
                cart.forEach( (item) => {
                    if (item.productId === productId) {
                        item.quantity = Number(numberInput.value) || item.quantity;
                    };
                });

                numberInput.style.display = 'none';
                inputVisible = false;
                renderOrderSummary(cart);
                renderPaymentSummary();
            };

            numberInput.addEventListener('keydown', (keys) => {
            if (keys.key === 'Enter') {
                cart.forEach( (item) => {
                    if (item.productId === productId) {
                        item.quantity = Number(numberInput.value) || item.quantity;
                        
                    };
                });

                numberInput.style.display = 'none';
                inputVisible = false;
                renderOrderSummary();
                renderPaymentSummary();
            };
            });
        });
    });

    document.querySelector('.js-checkout-header-middle-section').innerHTML = `Checkout (<a class="return-to-home-link" href="amazon.html">${cart.length} items</a>)`;
};