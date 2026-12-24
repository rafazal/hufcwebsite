const POPUPS_PARENT_ID = "charitystack-popups-parent";
const CHECKOUT_PARENT_ID = "charitystack-checkout-form-parent";
const CHECKOUT_IFRAME_ID = "charitystack-checkout-form";
const OVERLAY_PARENT_ID = "charitystack-overlay-element-parent";
const PRIVACY_PARENT_ID = "charitystack-privacy-overlay-parent";

/**
 * Releases CharityStack's scroll lock and hides/removes any overlay elements
 * left on document.body when leaving the Donate route or popping history.
 */
export function cleanupCharityStackOverlay() {
  const html = document.documentElement;
  const body = document.body;

  if (
    html &&
    (html.style.overflow === "hidden" ||
      html.style.getPropertyPriority("overflow") === "important")
  ) {
    html.style.removeProperty("overflow");
  }

  if (body) {
    if (
      body.style.overflow === "hidden" ||
      body.style.getPropertyPriority("overflow") === "important"
    ) {
      body.style.removeProperty("overflow");
    }
    if (body.style.getPropertyPriority("height") === "important") {
      body.style.removeProperty("height");
    }
    if (body.style.getPropertyPriority("min-height") === "important") {
      body.style.removeProperty("min-height");
    }
    if (body.style.getPropertyPriority("padding-right") === "important") {
      body.style.removeProperty("padding-right");
    }
  }

  document.getElementById(PRIVACY_PARENT_ID)?.remove();
  document.getElementById(OVERLAY_PARENT_ID)?.remove();

  const checkoutParent = document.getElementById(CHECKOUT_PARENT_ID);
  if (checkoutParent) {
    checkoutParent.setAttribute("inert", "");
    checkoutParent.setAttribute("aria-hidden", "true");
    checkoutParent.style.cssText =
      "display: none !important; opacity: 0 !important; visibility: hidden !important; pointer-events: none !important;";
  }

  const checkoutIframe = document.getElementById(CHECKOUT_IFRAME_ID);
  if (checkoutIframe) {
    checkoutIframe.setAttribute("tabindex", "-1");
    checkoutIframe.style.cssText = "opacity: 0 !important;";
  }

  const popupsParent = document.getElementById(POPUPS_PARENT_ID);
  if (popupsParent) {
    popupsParent.classList.remove("charitystack-frosted-overlay");
    popupsParent.style.cssText =
      "display: none !important; opacity: 0 !important; visibility: hidden !important; pointer-events: none !important;";
  }
}
