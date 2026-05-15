import { html } from "lit-html";
import * as Images from "../../assets/images/solution/banner/index.js";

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
                    <svg
                        class="btn-icon"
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

// Banner button click handler
const handleBannerClick = () => {
    console.log("Banner button clicked");
    // TODO: Navigate to products or filter
};
