const form = document.getElementById('contactForm');
const resultBox = document.getElementById('result');

function showResult(message, type) {
  resultBox.textContent = message;
  resultBox.className = `result ${type === 'success' ? 'is-success' : 'is-error'}`;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const data = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    subject: form.subject.value.trim(),
    message: form.message.value.trim(),
  };

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (response.ok) {
      showResult(result.message || 'Повідомлення успішно надіслано.', 'success');
      form.reset();
      return;
    }

    if (Array.isArray(result.message)) {
      showResult(result.message.join(' | '), 'error');
      return;
    }

    showResult(result.message || 'Сталася помилка.', 'error');
  } catch (error) {
    showResult('Сервер недоступний або сталася мережева помилка.', 'error');
  }
});
