let cartList = document.getElementById('cartList');
let productList = document.getElementById('productList');
let cartcount = document.getElementById("cartcount");
let sebet = [];
let allProductsData = [];

function opencart() {
    let modal = document.getElementById('modal');
    modal.style.display = (modal.style.display === 'none' || modal.style.display === '') ? 'block' : 'none';
}


function getProducts() {
    fetch('https://fakestoreapi.com/products')
        .then(res => res.json())
        .then(data => {
            allProductsData = data;
            displayProducts(data);
        })
    }
function displayProducts(products) {
    productList.innerHTML = products.map(item => `
        <div class="bg-white shadow-sm border border-gray-200 rounded-lg p-3">
            
            <a href="details.html?id=${item.id}" class="block cursor-pointer">
                
                <div class="aspect-12/11 bg-gray-100 rounded-lg p-4">
                    <img src="${item.image}" class="w-full h-full object-contain" />
                </div>
                <div class="flex gap-2 mt-4">
                    <h5 class="text-base font-semibold text-slate-900 truncate">${item.title}</h5>
                    <h6 class="text-base text-slate-900 font-bold ml-auto">${item.price} $</h6>
                </div>
                <p class="text-slate-600 text-[13px] mt-2 capitalize">${item.category}</p>
            </a> <div class="flex items-center gap-2 mt-6">
                <button onclick="addbasket(${item.id})" type="button" class="text-sm px-2 py-2 font-medium cursor-pointer w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg">
                    Add to cart
                </button>
            </div>
        </div>
    `).join("");
}

function addbasket(id) {
    const movcudMehsul = sebet.find(item => item.id === id);

    if (movcudMehsul) {
        movcudMehsul.count += 1;
    } else {
        const product = allProductsData.find(p => p.id === id);
        sebet.push({
            ...product,
            count: 1
        });
    }
    updateCartUI();
}

function changeCount(index, delta) {
    sebet[index].count += delta;

    if (sebet[index].count < 1) {
        sebet.splice(index, 1);
    }
    updateCartUI();
}

function showsebet() {
    cartList.innerHTML = sebet.map((product, index) => `
        <div class="grid md:grid-cols-4 items-center md:gap-4 gap-6 py-4 border-b">
            <div class="col-span-2 flex items-center gap-6">
                <div class="w-16 h-16 shrink-0">
                    <img src="${product.image}" class="w-full h-full object-contain" />
                </div>
                <div>
                    <h3 class="text-[14px] font-semibold text-slate-900">${product.title.substring(0, 20)}...</h3>
                    <h6 class="text-sm text-slate-500 mt-1">${product.price} $</h6>
                </div>
            </div>
            <div class="flex items-center gap-3">
                <button onclick="changeCount(${index}, -1)" class="bg-gray-200 px-2 rounded font-bold cursor-pointer hover:bg-gray-300">-</button>
                <span class="font-semibold text-[15px]">${product.count}</span>
                <button onclick="changeCount(${index}, 1)" class="bg-gray-200 px-2 rounded font-bold cursor-pointer hover:bg-gray-300">+</button>
            </div>
            <div class="flex items-center">
                <h4 class="text-[15px] font-semibold text-slate-900">${(product.price * product.count).toFixed(2)} $</h4>
                <svg onclick="removeBasket(${index})" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 cursor-pointer shrink-0 fill-red-500 ml-auto" viewBox="0 0 320.591 320.591">
                    <path d="M30.391 318.583a30.37 30.37 0 0 1-21.56-7.288c-11.774-11.844-11.774-30.973 0-42.817L266.643 10.665c12.246-11.459 31.462-10.822 42.921 1.424 10.362 11.074 10.966 28.095 1.414 39.875L51.647 311.295a30.366 30.366 0 0 1-21.256 7.288z"></path>
                    <path d="M287.9 318.583a30.37 30.37 0 0 1-21.257-8.806L8.83 51.963C-2.078 39.225-.595 20.055 12.143 9.146c11.369-9.736 28.136-9.736 39.504 0l259.331 257.813c12.243 11.462 12.876 30.679 1.414 42.922-.456.487-.927.958-1.414 1.414a30.368 30.368 0 0 1-23.078 7.288z"></path>
                </svg>
            </div>
        </div>
    `).join("");
}

function removeBasket(index) {
    sebet.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    showsebet();
    

    const totalCount = sebet.reduce((sum, item) => sum + item.count, 0);
    cartcount.innerHTML = totalCount;


    const totalAmount = sebet.reduce((sum, item) => sum + (item.price * item.count), 0);
    

    const totalPriceElement = document.getElementById("totalPrice");
    if (totalPriceElement) {
        totalPriceElement.innerHTML = `${totalAmount.toFixed(2)} $`;
    }

    if (sebet.length === 0) {
        document.getElementById('modal').style.display = 'none';
    }
}
getProducts();