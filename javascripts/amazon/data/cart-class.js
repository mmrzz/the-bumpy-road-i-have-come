class Cart {
    cartItems;

    #localStorageKey;

    constructor(localStorageKey) {
        this.#localStorageKey = localStorageKey;
        this.#getCart();
    }

    #getCart() {
        this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey));

        if (!this.cartItems) {
            this.cartItems=[];
        };
    }

    saveToStorage() {
        localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems))
    }

    addToCart ( productId ) {
    let matchingItem;

        this.cartItems.forEach((item) => {
        if (productId === item.productId) {
            matchingItem = item;
        }
        });

        const addedQuantityField = document.querySelector(`.js-quantity-selct-option-${productId}`)

        let addedQuantity;

        if (addedQuantityField) {
            addedQuantity = Number(addedQuantityField.value);
        } else {
            addedQuantity = 1;
        };

        if (matchingItem) {
        matchingItem.quantity += addedQuantity;
        } else {
        this.cartItems.push({
        productId: productId,
        quantity: addedQuantity,
        deliveryOptionId: '1'
        });
        };

        document.querySelector(`.js-added-to-cart-${productId}`).classList.add('visible')

        this.saveToStorage();
    }

    removeFromCart( productId ) {

    this.cartItems.forEach( (cartItem, index) => {
        if (cartItem.productId === productId) {

            this.cartItems.splice(index, 1);
        
        };
    });

    this.saveToStorage();
    }

    updateDeliveryOption( productId, deliveryOptionId ) {
    let matchingItem;

    this.cartItems.forEach((item) => {
      if (productId === item.productId) {
        matchingItem = item;
      }
    });

    matchingItem.deliveryOptionId = deliveryOptionId

    this.saveToStorage()
    }

    isItInCart( productId ) {
        let result = false
        this.cartItems.forEach( (item) => {
            if (item.productId === productId){
            result = true;
            };
        });
        return result;
    }
}

const cart = new Cart('cart-oop');

const businesCart = new Cart('business-cart');

businesCart instanceof Cart;