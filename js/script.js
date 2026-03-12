const inputs = document.querySelectorAll('#productForm .product-input');
const productForm = document.querySelector('#productForm');

let list = JSON.parse(localStorage.getItem('products')) ?? [];
let editData = JSON.parse(localStorage.getItem('editProduct'));
let data = {};

//INPUT HANDLE

inputs.forEach((input) => {
  input.addEventListener('input', function (e) {
    const { name, value } = e.target;
    data = { ...data, [name]: value };
  });
});

//SUBMIT

productForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (editData) {
    list = list.map(item =>
      item.id === editData.id ? { ...item, ...data } : item
    );
    localStorage.removeItem('editProduct');
  } else {
    list.push({
      id: Date.now(),
      ...data
    });
  }

  localStorage.setItem('products', JSON.stringify(list));
  window.location.href = './view-products.html';
});

//PREFILL

if (editData) {
  inputs.forEach((input) => {
    input.value = editData[input.name] ?? '';
  });
  data = editData;
}

