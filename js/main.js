function productCard(p) {
  return (
    '<article class="card">' +
      '<div class="card-media"><img src="' + p.image + '" alt="' + p.brand + ' ' + p.name + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;"></div>' +
      '<div class="card-body">' +
        '<span class="card-brand">' + p.brand + '</span>' +
        '<h3 class="card-name">' + p.name + '</h3>' +
        '<span class="card-price">' + p.price + '</span>' +
        '<a class="card-cta" href="' + p.url + '" target="_blank" rel="nofollow sponsored noopener">View at retailer</a>' +
      '</div>' +
    '</article>'
  );
}

const featured = document.getElementById("featured-grid");
if (featured) {
  featured.innerHTML = PRODUCTS.slice(0, 6).map(productCard).join("");
}

const categoryGrid = document.getElementById("category-grid");
if (categoryGrid) {
  const cat = categoryGrid.dataset.category;
  categoryGrid.innerHTML = PRODUCTS
    .filter(function (p) { return p.category === cat; })
    .map(productCard)
    .join("");
}
