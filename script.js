// declared an empty array to store all products.
let allProducts = [];
fetch("https://fakestoreapi.com/products")
.then(response => response.json())

.then(data => {

    allProducts = data;
    console.log(allProducts);
//    to display data on the page, we call the displayProducts function and pass the data as an argument.
    displayProducts(data);

    document.getElementById("loading...").style.display =
    "none";
})

// error handling for fetch request
.catch(error => {

    document.getElementById("loading...").style.display =
    "none";

    document.getElementById("error").innerHTML =
    "Failed to load products";
    console.error(error);

});


function displayProducts(products){

    document.getElementById("products").innerHTML = "";

    products.forEach(product => {

        document.getElementById("products").innerHTML +=

        `
            <div class="col-md-4 mb-4">
                <div class="card h-100">
                    <img
                        src="${product.image}"
                        height="300"
                        style="object-fit:contain;"
                    >
                    <h3>${product.title}</h3>

                    <p>
                        Ksh ${product.price}
                    </p>
                </div>
            </div>
        `;
    });
}


document.getElementById("search")
.addEventListener("keyup", function(){

    let searchValue =
    document.getElementById("search").value.toLowerCase();

    let filteredProducts = allProducts.filter(product => {

        return product.title
        .toLowerCase()
        .includes(searchValue);
    });

    displayProducts(filteredProducts);

});
