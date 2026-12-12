/**
 * Handles smooth centered scrolling for navbar hash links when already on "/".
 * @param {import("react").MouseEvent} event
 * @param {string} path
 */
export function handleSectionNavClick(event, path) {
  if (typeof window === "undefined") return;

  const hashIndex = path.indexOf("#");
  if (hashIndex === -1) return;

  if (window.location.pathname !== "/") return;

  event.preventDefault();
  const targetId = path.slice(hashIndex + 1);
  scrollToSectionById(targetId);
}

/**
 * Smoothly scrolls the given section ID so its visual content is centered in the viewport,
 * while preventing tall sections from tucking behind the fixed header.
 * @param {string} targetId
 */
export function scrollToSectionById(targetId) {
  if (typeof window === "undefined" || !targetId) return;

  window.history.pushState(null, "", `/#${targetId}`);

  if (targetId === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const section = document.getElementById(targetId);
  if (!section) return;

  // Exclude trailing footer inside #contact so the contact content itself is centered.
  const targetEl =
    targetId === "contact" && section.firstElementChild
      ? section.firstElementChild
      : section;

  const rect = targetEl.getBoundingClientRect();
  const elementTop = rect.top + window.scrollY;
  const elementBottom = rect.bottom + window.scrollY;

  const sectionStyles = window.getComputedStyle(targetEl);
  const childStyles = targetEl.firstElementChild
    ? window.getComputedStyle(targetEl.firstElementChild)
    : null;

  const paddingTop =
    parseFloat(sectionStyles.paddingTop) +
    (childStyles ? parseFloat(childStyles.paddingTop) : 0);
  const paddingBottom =
    parseFloat(sectionStyles.paddingBottom) +
    (childStyles ? parseFloat(childStyles.paddingBottom) : 0);

  const visualTop = elementTop + paddingTop;
  const visualBottom = elementBottom - paddingBottom;

  // On mobile/tablet (< xl), align the section heading to the top of the screen
  if (window.innerWidth < 1280) {
    window.scrollTo({
      top: Math.max(0, visualTop - 16),
      behavior: "smooth",
    });
    return;
  }
  const visualCenter = (visualTop + visualBottom) / 2;

  const header = document.querySelector("header");
  const headerBottom = header ? header.getBoundingClientRect().bottom : 80;
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );

  const centeredTop = visualCenter - window.innerHeight / 2;
  const headerClearedTop = visualTop - (headerBottom + 16);
  const targetTop = Math.min(centeredTop, headerClearedTop);

  window.scrollTo({
    top: Math.min(Math.max(0, targetTop), maxScroll),
    behavior: "smooth",
  });
}
