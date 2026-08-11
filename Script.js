  const form = document.querySelector('.parent');
  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwDXJf420ie2JhNhjo1kqB-snI3cd2l02uoTR7sfOaUNWQB6HxFNjJ6hgkTzkX77wsq/exec';

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const formData = new FormData(form);

    fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: formData
    })
      .then(() => {
        form.reset();
        alert('Submitted, thank you!');
      })
      .catch(() => {
        alert('Something went wrong. Please try again.');
      });
  });