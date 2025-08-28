export let cart;

getCart();

export function getCart() {
  cart = JSON.parse(localStorage.getItem('cart'));

  if (!cart) {
    cart = [];
  }
}

export function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart))
};

export function addToCart ( productId, addedQuantity ) {
  let matchingItem;

    cart.forEach((item) => {
      if (productId === item.productId) {
        matchingItem = item;
      }
    });

    if (matchingItem) {
      matchingItem.quantity += addedQuantity;
    } else {
      cart.push({
      productId: productId,
      quantity: addedQuantity,
      deliveryOptionId: '1'
    });
    };

    saveToStorage();
};

export function removeFromCart( productId ) {

  cart.forEach( (cartItem, index) => {
    if (cartItem.productId === productId) {

      cart.splice(index, 1);
      
    };
  });

  saveToStorage();
};

export function updateDeliveryOption( productId, deliveryOptionId ) {
    let matchingItem;

    cart.forEach((item) => {
      if (productId === item.productId) {
        matchingItem = item;
      }
    });

    matchingItem.deliveryOptionId = deliveryOptionId

    saveToStorage()
};

export function isItInCart( productId ) {
  let result = false
  cart.forEach( (item) => {
    if (item.productId === productId){
      result = true;
    };
  });
  return result;
};