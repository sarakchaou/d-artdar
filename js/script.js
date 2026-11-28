
  const form = document.getElementById('form-newsletter');
  const popup = document.getElementById('popup-newsletter');
  const texte = document.getElementById('popup-texte');
  const fermer = document.getElementById('popup-fermer');

  function ouvrir(email) {
    texte.textContent = 'Votre inscription à la newsletter a bien été prise en compte (' + email + ').';
    popup.hidden = false;
    fermer.focus();
  }
  function fermerPopup() { popup.hidden = true; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();                          // empêche le rechargement de la page
    const email = form.email.value.trim();
    if (!email) return;                          // rien si l'e-mail est vide
    ouvrir(email);
    form.reset();                                // vide les champs
  });

  fermer.addEventListener('click', fermerPopup);
  popup.addEventListener('click', function (e) { if (e.target === popup) fermerPopup(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fermerPopup(); });
