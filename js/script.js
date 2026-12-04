const form = document.getElementById('product-form');
const result = document.getElementById('result');
const submitButton = document.getElementById('submit-button');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const product = {
    title: form.elements.title.value.trim(),
    price: Number(form.elements.price.value),
    description: form.elements.description.value.trim()
  };

  result.dataset.state = 'loading';
  result.textContent = 'Отправляем товар…';
  submitButton.disabled = true;

  fetch('https://dummyjson.com/products/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Ошибка сервера: ${response.status}`);
      }
      return response.json();
    })
    .then((createdProduct) => {
      console.log('Созданный товар:', createdProduct);
      result.dataset.state = 'success';
      result.textContent = `Товар «${createdProduct.title}» успешно добавлен! ID: ${createdProduct.id}`;
      form.reset();
    })
    .catch((error) => {
      console.error('Не удалось добавить товар:', error);
      result.dataset.state = 'error';
      result.textContent = `Не удалось добавить товар. ${error.message || 'Проверьте подключение к интернету и попробуйте ещё раз.'}`;
    })
    .finally(() => {
      submitButton.disabled = false;
    });
});
