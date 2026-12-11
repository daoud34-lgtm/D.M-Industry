function productCard(p) {
  return (
    '<article class="card">' +
      '<div class="card-media"><img src="' + p.image + '" alt="' + p.brand + ' ' + p.name + '" loading="lazy"></div>' +
      '<div class="card-body">' +
        '<span class="card-brand">' + p.brand + '</span>' +
        '<h3 class="card-name">' + p.name + '</h3>' +
        '<span class="card-price">' + p.price + '</span>' +
        '<a class="card-cta" href="' + p.url + '" target="_blank" rel="nofollow sponsored noopener">View at retailer</a>' +
      '</div>' +
    '</article>'
  );
}

function byIds(ids) {
  return ids
    .map(function (id) { return PRODUCTS.find(function (p) { return p.id === id; }); })
    .filter(Boolean);
}

const featured = document.getElementById("featured-grid");
if (featured) {
  byIds(["bag-4", "bag-1", "shoes-4", "shoes-1", "acc-4", "bag-2"])
    .forEach(function (p) { featured.insertAdjacentHTML("beforeend", productCard(p)); });
}

const categoryGrid = document.getElementById("category-grid");
if (categoryGrid) {
  const cat = categoryGrid.dataset.category;
  PRODUCTS
    .filter(function (p) { return p.category === cat; })
    .forEach(function (p) { categoryGrid.insertAdjacentHTML("beforeend", productCard(p)); });
}

document.querySelectorAll("[data-products]").forEach(function (grid) {
  byIds(grid.dataset.products.split(","))
    .forEach(function (p) { grid.insertAdjacentHTML("beforeend", productCard(p)); });
});
