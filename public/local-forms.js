(function () {
  document.addEventListener(
    'submit',
    function (event) {
      var form = event.target;
      if (!form || form.tagName !== 'FORM') return;
      event.preventDefault();
      event.stopPropagation();
      var note = form.querySelector('[data-local-form-note]');
      if (!note) {
        note = document.createElement('p');
        note.setAttribute('data-local-form-note', '');
        note.setAttribute('role', 'status');
        note.style.cssText = 'margin-top:1rem;font-size:.875rem;line-height:1.4;opacity:.75;';
        form.appendChild(note);
      }
      note.textContent = 'This is a local replica. The form is not connected and nothing was sent.';
    },
    true
  );
})();
