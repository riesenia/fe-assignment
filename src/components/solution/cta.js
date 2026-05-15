import { html } from "lit-html";

import * as Images from "../../assets/images/solution/cta/index.js";
import { arrowIcon } from "../icons.js";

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
                    <span class="btn-text">${ctaBanner.ctaText}</span>
                    ${arrowIcon}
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
