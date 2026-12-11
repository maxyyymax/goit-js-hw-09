const form = document.querySelector('.feedback-form');

const STORAGE_KEY = 'feedback-form-state';

const formState = {
  email: '',
  message: '',
};

const savedState = localStorage.getItem(STORAGE_KEY);

if (savedState !== null) {
  try {
    const parsedState = JSON.parse(savedState);

    formState.email = parsedState.email ?? '';
    formState.message = parsedState.message ?? '';

    form.elements.email.value = formState.email;
    form.elements.message.value = formState.message;
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
  }
}

form.addEventListener('input', event => {
  const { name, value } = event.target;

  if (name !== 'email' && name !== 'message') {
    return;
  }

  formState[name] = value.trim();

  localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
});

form.addEventListener('submit', event => {
  event.preventDefault();

  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }

  console.log(formState);

  localStorage.removeItem(STORAGE_KEY);

  formState.email = '';
  formState.message = '';

  form.reset();
});
