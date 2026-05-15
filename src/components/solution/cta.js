import { html } from "lit-html";

import * as Images from "../../assets/images/solution/cta/index.js";

export const solutionCta = (ctaBanner) => {
    const { solutionContentCtaMobile, solutionContentCtaDesktop } = Images;

    return html`
        <div class="c-solution-cta">
            <div class="c-solution-cta__image">
                <picture>
                    <source srcset="${solutionContentCtaMobile}" media="(max-width: 768px)" />
                    <img
                        src="${solutionContentCtaDesktop}"
                        alt="${ctaBanner.title || "Get a secret Dewalt offer in your email"}"
                        loading="lazy"
                        decoding="async"
                    />
                </picture>
            </div>

            <div class="c-solution-cta__overlay"></div>

            <div class="c-solution-cta__content">
                <h2 class="c-solution-cta__content__title">${ctaBanner.title}</h2>

                <div class="c-solution-cta__content__description">${ctaBanner.description}</div>

                <button class="c-solution-cta__content__button" @click=${() => handleCtaClick()}>
                    <span class="sc-text">${ctaBanner.ctaText}</span>

                    <svg
                        class="sc-icon"
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M4.16663 10H15.8333M15.8333 10L9.99996 4.16669M15.8333 10L9.99996 15.8334"
                            stroke="currentColor"
                            stroke-width="1.67"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </svg>
                </button>
            </div>
        </div>
    `;
};

// CTA button click handler
const handleCtaClick = () => {
    console.log("CTA button clicked");
    // TODO: Implement email form/modal
};
