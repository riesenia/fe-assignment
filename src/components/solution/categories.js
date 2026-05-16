import { html } from "lit-html";
import { arrowIcon } from "../icons.js";

const renderSubcategories = (subcategories) => {
    if (!subcategories || subcategories.length === 0) {
        return html``;
    }

    return html`
        <ul class="c-solution-categories__subcategories">
            ${subcategories.map(
                (subcategory) => html`
                    <li class="c-solution-categories__subcategory">
                        <a
                            href="${subcategory.link}"
                            class="c-solution-categories__subcategory__link"
                            title="${subcategory.name}"
                            >${subcategory.name}</a
                        >
                    </li>
                `
            )}
        </ul>
    `;
};

const categoryCard = (category) => html`
    <article class="c-solution-categories__card">
        <div class="c-solution-categories__card__image">
            <img
                src="${category.imageUrl}"
                alt="${category.name || "Category name"}"
                loading="lazy"
                decoding="async"
            />
        </div>
        <div class="c-solution-categories__card__content">
            <h3 class="c-solution-categories__card__title">
                <span
                    class="c-solution-categories__card__title-text"
                    data-count="${category.productCount}"
                    >${category.name}</span
                >
            </h3>

            ${renderSubcategories(category?.subcategories)}

            <a class="c-solution-categories__card__cta" href="${category.link}">
                <span class="btn-text">${category.ctaText || "All categories"}</span>
                ${arrowIcon}
            </a>
        </div>
    </article>
`;

export const solutionCategories = (categories) => html`
    <section class="c-solution-categories" aria-labelledby="solution-categories-title">
        <h2 id="solution-categories-title" class="c-solution-categories__title">
            Top kategórie produktov
        </h2>

        <div class="c-solution-categories__grid">
            ${categories.map((category) => categoryCard(category))}
        </div>
    </section>
`;
