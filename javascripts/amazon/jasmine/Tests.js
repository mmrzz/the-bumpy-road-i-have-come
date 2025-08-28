import { formatCurrency } from "../scripts/utils/money.js";
import { addToCart, cart, getCart } from '../data/cart.js'
import { renderOrderSummary} from "../scripts/check-out/orderSummary.js"
import { loadProductsFetch } from "../data/products.js";

describe('test suite: formatCurrency()', () => {
    it('convert cents to dollars', () =>{
        expect(formatCurrency(2095)).toEqual('20.95');
    });

    it('works with zero', () =>{
        expect(formatCurrency(0)).toEqual('0.00');
    });

    it('rounds up correctly', () =>{
        expect(formatCurrency(2000.5)).toEqual('20.01');
    });
});

describe('test suite: addToCart', () => {
  it('adds an existing product to the cart', () => {
    spyOn(localStorage, 'setItem');

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1,
        deliveryOptionId: '1'
      }]);
    });

    getCart();

    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6', 1);
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(2);
  });

  it('adds a new product to the cart', () => {
    spyOn(localStorage, 'setItem');

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([]);
    });
    getCart();

    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6', 1);
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);
  });
});

describe('test suite: renderOrderSummary()', () => {

    beforeAll((done) => {
        loadProductsFetch().then(() => {
            done();
        });
    });

    beforeEach( () => {
        document.querySelector('.js-test-container').innerHTML = `  <div class="checkout-header-middle-section js-checkout-header-middle-section">
        </div>
        <div class="js-order-summary"></div>
        <div class="js-payment-summary"></div>`;
        
        spyOn(localStorage, 'getItem').and.callFake( () => {
            return JSON.stringify([{
                productId: "54e0eccd-8f36-462b-b68a-8182611d9add",
                quantity: 1,
                deliveryOptionId: '1'
            },           
            {
                productId: "dd82ca78-a18b-4e2a-9250-31e67412f98d",
                quantity: 3,
                deliveryOptionId: '2'
            }]);            
        });

        spyOn(localStorage, 'setItem');

        getCart();

        renderOrderSummary()

    });

    it('deisplays the cart', () => {

        expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(2)

        expect(
            document.querySelector('.js-product-quantity-dd82ca78-a18b-4e2a-9250-31e67412f98d').innerText
        ).toContain('Quantity: 3')
        expect(
            document.querySelector('.js-product-quantity-54e0eccd-8f36-462b-b68a-8182611d9add').innerText
        ).toContain('Quantity: 1')
    });

    it('removes a product', () => { 

        document.querySelector('.js-delete-link-54e0eccd-8f36-462b-b68a-8182611d9add').click();
         
        expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(1)

        expect(
            document.querySelector('.js-cart-item-54e0eccd-8f36-462b-b68a-8182611d9add')
        ).toEqual(null);
        
        expect(
            document.querySelector('.js-cart-item-dd82ca78-a18b-4e2a-9250-31e67412f98d')
        ).not.toEqual(null);

        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual("dd82ca78-a18b-4e2a-9250-31e67412f98d");

    });
});