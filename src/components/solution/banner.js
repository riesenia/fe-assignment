import { html } from "lit-html";
import * as Images from "../../assets/images/solution/banner/index.js";
import { arrowIcon } from "../icons.js";

export const solutionBanner = (banner) => {
    const { solutionBannerDesktop, solutionBannerTablet, solutionBannerMobile } = Images;

    return html`
        <div class="c-solution-banner">
            <div class="c-solution-banner__image">
                <picture>
                    <source srcset="${solutionBannerMobile}" media="(max-width: 768px)" />
                    <source srcset="${solutionBannerTablet}" media="(max-width: 1024px)" />
                    <img
                        src="${solutionBannerDesktop}"
                        alt="${banner.title || "Get a secret Dewalt offer in your email"}"
                        loading="lazy"
                        decoding="async"
                    />
                </picture>
            </div>
            <div class="c-solution-banner__overlay"></div>
            <div class="c-solution-banner__content">
                <h1 class="c-solution-banner__content__title">${banner.title}</h1>
                <div class="c-solution-banner__content__description">${banner.description}</div>
                <button
                    class="c-solution-banner__content__button"
                    @click=${() => handleBannerClick()}
                >
                    <span class="btn-text">${banner.ctaText}</span>
                    ${arrowIcon}
                </button>
            </div>
        </div>
    `;
};

// Banner button click handler
const handleBannerClick = () => {
    console.log("Banner button clicked");
    // TODO: Navigate to products or filter
};
