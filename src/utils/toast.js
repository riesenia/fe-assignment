const TOAST_CLOSE_DELAY = 3000;
const TOAST_HIDE_DELAY = 300;

const createToastContainer = () => {
    const existing = document.querySelector(".c-toast");
    if (existing) {
        return existing;
    }

    const container = document.createElement("div");
    container.className = "c-toast";
    container.setAttribute("aria-live", "polite");
    container.setAttribute("aria-atomic", "false");
    document.body.append(container);
    return container;
};

export const showToast = (message, type = "success") => {
    const container = createToastContainer();
    const toast = document.createElement("div");
    toast.className = `c-toast__item c-toast__item--${type}`;
    toast.textContent = message;
    container.append(toast);

    window.setTimeout(() => {
        toast.classList.add("c-toast__item--hide");
        window.setTimeout(() => toast.remove(), TOAST_HIDE_DELAY);
    }, TOAST_CLOSE_DELAY);
};
