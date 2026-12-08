// Each trigger points to its accessible dialog by ID.
document.querySelectorAll('[data-open-dialog]').forEach((button) => {
  const dialog = document.getElementById(button.getAttribute('aria-controls'));

  button.addEventListener('click', () => dialog.showModal());
  // Restore the reading position on Escape or when the Close form is submitted.
  dialog.addEventListener('close', () => button.focus({ preventScroll: true }));
});
