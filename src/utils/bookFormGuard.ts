const FORM_FIELD_SELECTOR =
  '.page--contact-2 input, .page--contact-2 textarea, .page--contact-2 .contact__send';

function stopFlipEvent(e: Event) {
  e.stopPropagation();
}

/** Keep contact form fields editable without blocking page flips elsewhere. */
export function attachBookFormGuards(root: HTMLElement): () => void {
  const fields = root.querySelectorAll<HTMLElement>(FORM_FIELD_SELECTOR);

  fields.forEach((field) => {
    field.addEventListener('mousedown', stopFlipEvent);
    field.addEventListener('touchstart', stopFlipEvent, { passive: true });
  });

  return () => {
    fields.forEach((field) => {
      field.removeEventListener('mousedown', stopFlipEvent);
      field.removeEventListener('touchstart', stopFlipEvent);
    });
  };
}
