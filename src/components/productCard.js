import { html } from "lit-html";
import { showToast } from "../utils/toast.js";
import { cartIcon, compareIcon, minusIcon, plusIcon, wishlistIcon } from "./icons.js";

const MIN_QUANTITY = 1;
const MAX_CART_QUANTITY = 10;
const ADD_TO_CART_WARNING_MSG = "You cannot add more than 10 units of a product.";
const ADD_TO_CART_SUCCESS_MSG = "The product has been added to the cart in quantity -";
const productQuantities = new Map();
const cartItems = new Map();

const getQuantity = (product) => {
    if (productQuantities.has(product.id)) {
        return productQuantities.get(product.id);
    }

    const initialQty = Number(product.quantity) || MIN_QUANTITY;
    productQuantities.set(product.id, initialQty);
    return initialQty;
};

const setQuantity = (product, qty) => {
    const normalizedQty = Math.max(MIN_QUANTITY, qty);
    productQuantities.set(product.id, normalizedQty);
    return normalizedQty;
};

const addToCart = (product) => {
    const currentQty = getQuantity(product);
    const existingQty = cartItems.get(product.id) ?? 0;
    const totalQty = existingQty + currentQty;

    if (currentQty > MAX_CART_QUANTITY || totalQty > MAX_CART_QUANTITY) {
        showToast(ADD_TO_CART_WARNING_MSG, "warning");
        return;
    }

    cartItems.set(product.id, totalQty);
    showToast(`${ADD_TO_CART_SUCCESS_MSG} ${currentQty}`);
};

export const productCard = (product) => {
    let currentQty = getQuantity(product);

    const updateQty = (delta, event) => {
        currentQty = setQuantity(product, currentQty + delta);

        const cardElement = event.currentTarget.closest(".c-product-card");
        if (!cardElement) {
            return;
        }

        const quantityElement = cardElement.querySelector(".c-product-card__quantity__input");
        const decrementButton = cardElement.querySelector("[data-action='decrement']");

        if (quantityElement) {
            quantityElement.textContent = String(currentQty);
        }

        if (decrementButton) {
            decrementButton.disabled = currentQty <= MIN_QUANTITY;
        }
    };

    return html`
        <div class="c-product-card" id="product-${product.id}">
            <div class="c-product-card__badges">
                ${product.badges.map(
                    (badge) => html`
                        <span class="c-product-card__badge c-product-card__badge--${badge.type}"
                            >${badge.label}</span
                        >
                    `
                )}
            </div>

            <div class="c-product-card__add-button">
                <button
                    type="button"
                    class="c-product-card__add-button__btn"
                    aria-label="Add to comparison list"
                    title="Add to comparison list"
                >
                    ${compareIcon}
                </button>
                <button
                    type="button"
                    class="c-product-card__add-button__btn"
                    aria-label="Add to your wishlist"
                    title="Add to your wishlist"
                >
                    ${wishlistIcon}
                </button>
            </div>

            <a href="${product.link}" class="c-product-card__link">
                <img src="${product.imageUrl}" alt="${product.name}" loading="lazy" />
            </a>

            <div class="c-product-card__description">
                <div class="c-product-card__info">
                    <div
                        class="c-product-card__rating"
                        style="--product-card-rating: ${product.rating};"
                        aria-label="Rating: ${product.rating} out of 5"
                    >
                        <div class="c-product-card__rating__stars"></div>
                        <span class="c-product-card__rating__reviews"
                            >(${product.reviewCount})</span
                        >
                    </div>
                    <h3 class="c-product-card__title">
                        <a class="c-product-card__title__link" href="${product.link}"
                            >${product.name}</a
                        >
                    </h3>
                    <span class="c-product-card__sku">SKU: ${product.sku}</span>
                </div>

                <div class="c-product-card__price">
                    <div class="c-product-card__price__main">
                        <span class="c-product-card__price__sale"
                            >${product.salePrice} ${product.currency}</span
                        >
                        ${product.originalPrice
                            ? html`
                                  <span class="c-product-card__price__original"
                                      >${product.originalPrice} ${product.currency}</span
                                  >
                              `
                            : ""}
                    </div>
                    <div class="c-product-card__price__no-vat">
                        ${product.priceWithoutVAT} ${product.currency} bez DPH
                    </div>
                </div>

                <div class="c-product-card__stock">${product.stock}</div>
            </div>
            <div class="c-product-card__actions">
                <div class="c-product-card__quantity">
                    <button
                        type="button"
                        class="c-product-card__quantity__btn c-product-card__quantity__btn--decrement"
                        data-action="decrement"
                        @click=${(event) => updateQty(-1, event)}
                        ?disabled=${currentQty <= MIN_QUANTITY}
                        aria-label="Decrease quantity"
                    >
                        ${minusIcon}
                    </button>

                    <div class="c-product-card__quantity__input" aria-live="polite">
                        ${currentQty}
                    </div>

                    <button
                        type="button"
                        class="c-product-card__quantity__btn c-product-card__quantity__btn--increment"
                        data-action="increment"
                        @click=${(event) => updateQty(1, event)}
                        aria-label="Increase quantity"
                    >
                        ${plusIcon}
                    </button>
                </div>

                <button
                    class="c-product-card__button"
                    type="button"
                    @click=${() => addToCart(product)}
                >
                    ${cartIcon}
                    <span class="btn-text">Do košíka</span>
                </button>
            </div>
        </div>
    `;
};
