document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('#nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const copyButton = document.querySelector('[data-copy-bibtex]');
  const bibtex = document.querySelector('#bibtex');
  const copyStatus = document.querySelector('.copy-status');

  if (copyButton && bibtex) {
    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(bibtex.textContent.trim());
        copyButton.textContent = 'Copied';
        if (copyStatus) copyStatus.textContent = 'BibTeX copied to clipboard.';
        window.setTimeout(() => {
          copyButton.textContent = 'Copy';
          if (copyStatus) copyStatus.textContent = '';
        }, 1800);
      } catch (_error) {
        copyButton.textContent = 'Select text';
        if (copyStatus) copyStatus.textContent = 'Clipboard access was unavailable. Select and copy the citation manually.';
      }
    });
  }

  const dialog = document.querySelector('#figure-dialog');
  const dialogImage = dialog?.querySelector('img');
  const closeButton = dialog?.querySelector('.dialog-close');

  if (dialog && dialogImage && typeof dialog.showModal === 'function') {
    document.querySelectorAll('[data-lightbox]').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        const sourceImage = link.querySelector('img');
        dialogImage.src = link.href;
        dialogImage.alt = sourceImage?.alt || 'Expanded paper figure';
        dialog.showModal();
      });
    });

    closeButton?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      dialogImage.src = 'static/images/paper/speedtuning-overview.webp';
      dialogImage.alt = '';
    });
  }
});
