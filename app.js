let allProducts = [];

fetch("http://localhost:3000/products")
  .then(res => res.json())
  .then(data => {
    allProducts = data;
    display(data);
  });

function display(items) {
  let html = "";

  items.forEach(p => {
    html += `
      <div class="card">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>₦${p.price}</p>
        <button onclick="add('${p.name}', ${p.price})">Add</button>
      </div>
    `;
  });

  document.getElementById("products").innerHTML = html;
}

function filter(cat) {
  if (cat === "all") return display(allProducts);

  const filtered = allProducts.filter(p => p.category === cat);
  display(filtered);
}

function add(name, price) {
  alert(name + " added to cart");
}