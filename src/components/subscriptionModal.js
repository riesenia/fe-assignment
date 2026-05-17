import { html, render } from "lit-html";
import { showToast } from "../utils/toast.js";
import { validateEmail } from "../api/emailApi.js";
import { crossIcon, arrowIcon } from "./icons.js";

/**
 * Form validation rules
 */
const validationRules = {
    email: {
        validate: (value) => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(value);
        },
        message: "Please enter a valid email address",
    },
    name: {
        validate: (value) => value.trim().length > 0,
        message: "Please enter your name",
    },
    phone: {
        validate: (value) => {
            const phoneRegex = /^\+421\s?\d{3}\s?\d{3}\s?\d{3}$/;
            return phoneRegex.test(value.replace(/\s/g, " "));
        },
        message: "Please enter a valid phone number (+421 xxx xxx xxx)",
    },
    source: {
        validate: (value) => value !== "",
        message: "Please select an option",
    },
};

/**
 * Form state management
 */
let formState = {
    email: "",
    name: "",
    phone: "",
    source: "",
    errors: {},
    isSubmitting: false,
};

/**
 * Validate a single field
 */
const validateField = (fieldName, value) => {
    if (!validationRules[fieldName]) return true;

    const isValid = validationRules[fieldName].validate(value);
    if (!isValid) {
        formState.errors[fieldName] = validationRules[fieldName].message;
    } else {
        delete formState.errors[fieldName];
    }
    return isValid;
};

/**
 * Validate all fields
 */
const validateForm = () => {
    formState.errors = {};
    let isValid = true;

    Object.keys(validationRules).forEach((fieldName) => {
        const value = formState[fieldName];
        if (!validateField(fieldName, value)) {
            isValid = false;
        }
    });

    return isValid;
};

/**
 * Handle form submission
 */
const handleSubmit = async (e) => {
    e.preventDefault();

    if (formState.isSubmitting) return;

    // Validate form
    if (!validateForm()) {
        renderModal();
        return;
    }

    formState.isSubmitting = true;
    renderModal();

    try {
        // Validate email on server
        const response = await validateEmail(formState.email);

        if (response.success) {
            // Close modal
            closeModal();
            // Show success toast
            showToast("The form has been successfully submitted.", "success");
            // Reset form
            resetForm();
        } else {
            showToast("The form has not been accepted. Please enter correct data.", "warning");
        }
    } catch (error) {
        console.error("Submit error:", error);
        showToast("The form has not been accepted. Please enter correct data.", "warning");
    } finally {
        formState.isSubmitting = false;
        renderModal();
    }
};

/**
 * Handle field change
 */
const handleFieldChange = (fieldName, value) => {
    formState[fieldName] = value;
    validateField(fieldName, value);
    renderModal();
};

/**
 * Format phone number input
 */
const formatPhoneNumber = (value) => {
    // Remove all non-digit characters except +
    let cleaned = value.replace(/[^\d+]/g, "");

    // Ensure it starts with +421
    if (!cleaned.startsWith("+421")) {
        cleaned = "+421" + cleaned.replace(/^\+?421?/, "");
    }

    // Format: +421 xxx xxx xxx
    const match = cleaned.match(/^(\+421)(\d{0,3})(\d{0,3})(\d{0,3})/);
    if (match) {
        let formatted = match[1];
        if (match[2]) formatted += " " + match[2];
        if (match[3]) formatted += " " + match[3];
        if (match[4]) formatted += " " + match[4];
        return formatted;
    }

    return cleaned;
};

/**
 * Reset form state
 */
const resetForm = () => {
    formState = {
        email: "",
        name: "",
        phone: "",
        source: "",
        errors: {},
        isSubmitting: false,
    };
};

/**
 * Render the modal
 */
const renderModal = () => {
    const modal = document.querySelector(".c-subscription-modal");
    if (!modal) return;

    const template = html`
        <div class="c-subscription-modal__overlay" @click=${closeModal}></div>
        <div
            class="c-subscription-modal__dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
        >
            <button
                class="c-subscription-modal__close"
                aria-label="Close modal"
                @click=${closeModal}
            >
                ${crossIcon}
            </button>

            <div class="c-subscription-modal__content">
                <div class="c-subscription-modal__header">
                    <h2 id="modal-title" class="c-subscription-modal__title">
                        Tajná ponuka produktov Dewalt len pre vás
                    </h2>
                    <p class="c-subscription-modal__subtitle">* povinné polia</p>
                </div>

                <form class="c-subscription-modal__form" @submit=${handleSubmit}>
                    <div class="c-subscription-modal__field">
                        <label for="email" class="c-subscription-modal__label">
                            E-mail <span class="c-subscription-modal__required">*</span>
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            class="c-subscription-modal__input ${
                                formState.errors.email ? "c-subscription-modal__input--error" : ""
                            }"
                            .value=${formState.email}
                            @input=${(e) => handleFieldChange("email", e.target.value)}
                            @blur=${(e) => validateField("email", e.target.value)}
                            required
                            aria-describedby="${formState.errors.email ? "email-error" : ""}"
                        />
                        ${
                            formState.errors.email
                                ? html`<p id="email-error" class="c-subscription-modal__error">
                                      ${formState.errors.email}
                                  </p>`
                                : ""
                        }
                    </div>

                    <div class="c-subscription-modal__row">
                        <div class="c-subscription-modal__field">
                            <label for="name" class="c-subscription-modal__label">
                                Meno a priezvisko
                                <span class="c-subscription-modal__required">*</span>
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                class="c-subscription-modal__input ${
                                    formState.errors.name
                                        ? "c-subscription-modal__input--error"
                                        : ""
                                }"
                                .value=${formState.name}
                                @input=${(e) => handleFieldChange("name", e.target.value)}
                                @blur=${(e) => validateField("name", e.target.value)}
                                required
                                aria-describedby="${formState.errors.name ? "name-error" : ""}"
                            />
                            ${
                                formState.errors.name
                                    ? html`<p id="name-error" class="c-subscription-modal__error">
                                          ${formState.errors.name}
                                      </p>`
                                    : ""
                            }
                        </div>
                        <div class="c-subscription-modal__field">
                            <label for="phone" class="c-subscription-modal__label">
                                Telefónne číslo (mobil)
                                <span class="c-subscription-modal__required">*</span>
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                class="c-subscription-modal__input ${
                                    formState.errors.phone
                                        ? "c-subscription-modal__input--error"
                                        : ""
                                }"
                                placeholder="+421 _ _ _ _ _ _"
                                .value=${formState.phone}
                                @input=${(e) =>
                                    handleFieldChange("phone", formatPhoneNumber(e.target.value))}
                                @blur=${(e) => validateField("phone", e.target.value)}
                                required
                                aria-describedby="${formState.errors.phone ? "phone-error" : ""}"
                            />
                            ${
                                formState.errors.phone
                                    ? html`<p id="phone-error" class="c-subscription-modal__error">
                                          ${formState.errors.phone}
                                      </p>`
                                    : ""
                            }
                        </div>
                    </div>

                    <div class="c-subscription-modal__field">
                        <label for="source" class="c-subscription-modal__label">
                            Odkiaľ ste sa o tejto ponuke dozvedeli?
                            <span class="c-subscription-modal__required">*</span>
                        </label>
                        <select
                            id="source"
                            name="source"
                            class="c-subscription-modal__select ${
                                formState.errors.source ? "c-subscription-modal__select--error" : ""
                            }"
                            .value=${formState.source}
                            @change=${(e) => handleFieldChange("source", e.target.value)}
                            @blur=${(e) => validateField("source", e.target.value)}
                            required
                            aria-describedby="${formState.errors.source ? "source-error" : ""}"
                        >
                            <option value="web">Priamo z vášho webu</option>
                            <option value="social">Sociálne siete</option>
                            <option value="email">Email</option>
                            <option value="other">Iné</option>
                        </select>
                        ${
                            formState.errors.source
                                ? html`<p id="source-error" class="c-subscription-modal__error">
                                      ${formState.errors.source}
                                  </p>`
                                : ""
                        }
                    </div>
                    <div class="c-subscription-modal__row c-subscription-modal__row--button">
                        <button
                            type="submit"
                            class="c-subscription-modal__button"
                            ?disabled=${formState.isSubmitting}
                            aria-busy=${formState.isSubmitting}
                        >
                            <span class="btn-text">Získať tajnú ponuku</span>
                            ${arrowIcon}
                        </button>

                        <p class="c-subscription-modal__privacy">
                            Odoslaním formuláru súhlasím </br>so
                            <a
                                href="https://www.riesenia.com/blade/c/499/zasady-ochrany-osobnych-udajov-riesenia-auth.html"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                spracovaním osobných údajov
                            </a>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    `;

    render(template, modal);
};

/**
 * Open the modal
 */
export const openModal = () => {
    let modal = document.querySelector(".c-subscription-modal");

    if (!modal) {
        modal = document.createElement("div");
        modal.className = "c-subscription-modal";
        document.body.append(modal);
    }

    // Reset form state
    resetForm();

    // Render modal
    renderModal();

    // Prevent body scroll
    document.body.style.overflow = "hidden";

    // Add open class for animation
    requestAnimationFrame(() => {
        modal.classList.add("c-subscription-modal--open");
    });
};

/**
 * Close the modal
 */
export const closeModal = () => {
    const modal = document.querySelector(".c-subscription-modal");
    if (!modal) return;

    modal.classList.remove("c-subscription-modal--open");

    // Allow body scroll
    document.body.style.overflow = "";

    // Remove modal after animation
    setTimeout(() => {
        if (modal.parentNode) {
            modal.remove();
        }
    }, 300);
};
