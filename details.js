const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id'); 
const container = document.getElementById('product-details');

function getSingleProduct() {
    fetch(`https://fakestoreapi.com/products/${productId}`)
        .then(res => res.json())
        .then(product => {
            displaySingleProduct(product);
        })
}

function displaySingleProduct(product) {
    container.innerHTML = `
        <div class="flex items-center justify-center bg-gray-100 rounded-xl p-6">
            <img src="${product.image}" alt="${product.title}" class="max-h-96 object-contain">
        </div>
        <div>
            <span class="text-sm text-indigo-500 font-bold uppercase tracking-widest">${product.category}</span>
            <h1 class="text-3xl font-extrabold text-slate-900 mt-2">${product.title}</h1>
            <p class="text-2xl font-bold text-slate-800 mt-4">${product.price} $</p>
            <p class="text-gray-600 mt-6 leading-relaxed text-lg">${product.description}</p>
            
            <div class="mt-8 flex gap-4">
                <button class="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
                    Səbətə əlavə et
                </button>
            </div>
        </div>
    `
}
getSingleProduct();