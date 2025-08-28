import { cart, addToCart, getCart, isItInCart } from '../data/cart.js';
import { products } from '../data/products.js';

loadingProductPage();

function loadingProductPage() {
  const url = new URL(window.location.href)
  let search = url.searchParams.get('q');

  if (!search) {
    renderProductsMenu(products);
  } else {
    search = search.toLowerCase();
    let correspondingProducts = products.filter( product => {
      const nameMatch = product.name.toLowerCase().includes(search);
      const keywordMatch = product.keywords.some(keyword =>
        keyword.toLowerCase().includes(search)
      );
      return nameMatch || keywordMatch;
    });

    renderProductsMenu(correspondingProducts);
  }
}

function updateCartQuantity () {
    getCart()
    document.querySelector('.js-cart-quantity').innerHTML = cart.length;
};


function renderProductsMenu(products){

  let productHTML = '';
  updateCartQuantity();

  products.forEach((product => {

      let visibility;
      if (isItInCart(product.id)) {
        visibility = 'visible'
      } else {
        visibility = ' '
      }

      productHTML += `
      <div class="product-container">
            <div class="product-image-container">
              <img class="product-image"
                src="${product.image}">
            </div>

            <div class="product-name limit-text-to-2-lines">
              ${product.name}
            </div>

            <div class="product-rating-container">
              <img class="product-rating-stars"
                src="${product.getStarsURL()}">
              <div class="product-rating-count link-primary">
                ${product.rating.count}
              </div>
            </div>

            <div class="product-price">
              ${product.getPrice()}
            </div>

            <div class="product-quantity-container">
              <select class="js-quantity-selct-option-${product.id}">
                <option selected value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
              </select>
            </div>

            ${product.extraInfoHTML()}

            <div class="product-spacer"></div>

            <div class="added-to-cart js-added-to-cart-${product.id} ${visibility}">
              <img src="images/icons/checkmark.png">
              Added
            </div>

            <button class="add-to-cart-button button-primary js-add-to-cart" data-product-id = "${product.id}">
              Add to Cart
            </button>
          </div>
      `;
  }));

  if (products.length) {
  document.querySelector('.js-product-grid').innerHTML = productHTML;
  } else {
    document.querySelector('.js-product-grid').innerHTML = '<p style="margin-top: 30px; margin: 10px;">No matching products found.</p>';
  }

  document.querySelectorAll('.js-add-to-cart').forEach((button) => {
    button.addEventListener('click' , () => {
      const productId = button.dataset.productId;

      const addedQuantity = Number(document.querySelector(`.js-quantity-selct-option-${productId}`).value)

      addToCart( productId, addedQuantity )

      document.querySelector(`.js-added-to-cart-${productId}`).classList.add('visible')
      
      updateCartQuantity()

      // document.querySelector(`.js-added-to-cart-${productId}`).classList.add('visible')

      const toast = document.querySelector('.js-toast');
      toast.textContent = message;
      toast.classList.add('show');

      setTimeout(() => {
        toast.classList.remove('show');
      }, 3000);
    });
  });
}