const displayProduct = document.querySelector('#displayProduct');
let list = JSON.parse(localStorage.getItem('products')) ?? [];

function handleDisplay(products = list) {

  displayProduct.innerHTML = '';

  if (list.length === 0) {
    displayProduct.innerHTML = `
      <tr>
        <td colspan="7" class="text-center text-danger">
          No Products Available
        </td>
      </tr>
    `;
    return;
  }

  //Display Products
  products.forEach(product => {
    displayProduct.innerHTML += `
      <tr align="center">
        <td>${product.name}</td>
        <td><img src="${product.image}" width="60"></td>
        <td>₹${product.price}</td>
        <td>${product.category}</td>
        <td>${product.stocks}</td>
        <td>${product.Description}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="handleDelete(${product.id})">
            Delete
          </button>
          <button class="btn btn-warning btn-sm" onclick="handleEdit(${product.id})">
            Edit
          </button>
        </td>
      </tr>
    `;
  });
}

handleDisplay();


//For Delete

function handleDelete(id) {
  list = list.filter(item => item.id !== id);
  localStorage.setItem('products', JSON.stringify(list));
  handleDisplay();
}


//For Edit

function handleEdit(id) {
  const editItem = list.find(item => item.id === id);
  localStorage.setItem('editProduct', JSON.stringify(editItem));
  window.location.href = './index.html';
}



//Search

const search = document.querySelector("#search");

search.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  const newList = list.filter((item) =>
    item.name.toLowerCase().includes(value)
  );

  handleDisplay(newList);
});

