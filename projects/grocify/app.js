// Iten listing
const products=[
{id:1,name:"Apples",cat:"Fruits",price:420,unit:"1 kg",emoji:"🍎",badge:"Fresh"},
{id:2,name:"Bananas",cat:"Fruits",price:220,unit:"1 dozen",emoji:"🍌",badge:"Popular"},
{id:3,name:"Broccoli",cat:"Vegetables",price:280,unit:"500 g",emoji:"🥦",badge:"Fresh"},
{id:4,name:"Tomatoes",cat:"Vegetables",price:190,unit:"1 kg",emoji:"🍅",badge:"Fresh"},
{id:5,name:"Fresh Milk",cat:"Dairy",price:310,unit:"1 litre",emoji:"🥛",badge:"Daily"},
{id:6,name:"Cheddar Cheese",cat:"Dairy",price:650,unit:"200 g",emoji:"🧀",badge:"Popular"},
{id:7,name:"Whole Wheat Bread",cat:"Bakery",price:180,unit:"1 loaf",emoji:"🍞",badge:"Daily"},
{id:8,name:"Croissants",cat:"Bakery",price:420,unit:"4 pcs",emoji:"🥐",badge:"New"},
{id:9,name:"Orange Juice",cat:"Beverages",price:350,unit:"1 litre",emoji:"🧃",badge:"Fresh"},
{id:10,name:"Green Tea",cat:"Beverages",price:520,unit:"50 bags",emoji:"🍵",badge:"Popular"},
{id:11,name:"Basmati Rice",cat:"Pantry",price:780,unit:"5 kg",emoji:"🍚",badge:"Value"},
{id:12,name:"Sugar",cat:"Pantry",price:750,unit:"5 kg",emoji:"⬜",badge:"Value"},
{id:13,name:"Pineapple",cat:"Fruits",price:1250,unit:"1 kg",emoji:"🍍",badge:"Value"},
{id:14,name:"Beans",cat:"Pantry",price:450,unit:"1 kg",emoji:"🫘",badge:"Value"},
{id:15,name:"Black Tea",cat:"Pantry",price:1350,unit:"1 kg",emoji:"☕",badge:"Value"},
{id:16,name:"Ginger",cat:"Vegetables",price:650,unit:"1 kg",emoji:"🫚",badge:"Value"},
{id:17,name:"Lady Finger",cat:"Vegetales",price:150,unit:"1 kg",emoji:"🫛",badge:"Value"},
{id:18,name:"Eggs",cat:"Pantry",price:350,unit:"1 Dozen",emoji:"🥚",badge:"Value"},
{id:19,name:"Carrots",cat:"Vegetables",price:50,unit:"1 kg",emoji:"🥕",badge:"Value"},
{id:20,name:"Cooking Oil",cat:"Pantry",price:890,unit:"1 litre",emoji:"🫗",badge:"Value"},
{id:21,name:"Potatoes",cat:"Vegetables",price:60,unit:"1 kg",emoji:"🥔",badge:"Value"},
{id:22,name:"Grapes",cat:"Fruits",price:350,unit:"1 kg",emoji:"🍇",badge:"Value"},
{id:23,name:"Watermelon",cat:"Fruits",price:300,unit:"5 kg",emoji:"🍉",badge:"Value"},
{id:24,name:"Mango",cat:"Fruits",price:250,unit:"1 kg",emoji:"🥭",badge:"Fresh"},
{id:25,name:"Peach",cat:"Fruits",price:1000,unit:"5 kg",emoji:"🍑",badge:"Fresh"},
{id:26,name:"Orange",cat:"Fruits",price:700,unit:"1 Dozen",emoji:"🍊",badge:"Fresh"},
{id:27,name:"Vinegar",cat:"Pantry",price:160,unit:"100 ml",emoji:"🍾",badge:"Daily"},
{id:28,name:"Baking soda",cat:"Pantry",price:100,unit:"100 g",emoji:"🧂",badge:"Daily"},
{id:29,name:"Pepers",cat:"Pantry",price:100,unit:"50 g",emoji:"🧂",badge:"Daily"},
{id:30,name:"Cherry",cat:"Friuts",price:750,unit:"1 kg",emoji:"🍒",badge:"Daily"},
{id:31,name:"Salt",cat:"Pantry",price:70,unit:"5 kg",emoji:"🧂",badge:"Daily"},
{id:32,name:"Ghee",cat:"Pantry",price:1120,unit:"5 kg",emoji:"🧈",badge:"Daily"}];
let cart=JSON.parse(localStorage.getItem("freshcart")||"[]"), activeCat="All";
// Functions 
function renderProducts(){let list=products.filter(p=>activeCat==="All"||p.cat===activeCat);
    let q=document.getElementById("searchInput").value.toLowerCase();
    if(q)list=list.filter(p=>(p.name+p.cat).toLowerCase().includes(q));
    let s=document.getElementById("sortSelect").value;
    if(s==="low")list.sort((a,b)=>a.price-b.price);
    if(s==="high")list.sort((a,b)=>b.price-a.price);
    document.getElementById("productsGrid").innerHTML=list.map(p=>`<article class="product"><span class="badge">${p.badge}</span><div class="product-img">${p.emoji}</div><h3>${p.name}</h3><p>${p.unit} • ${p.cat}</p>
        <span class="price">Rs. ${p.price}</span>
        <button class="add" onclick="addToCart(${p.id})">+ Add</button></article>`).join("")||"<p>No products found.</p>"}
// Funtion for adding items to cart
function addToCart(id){let x=cart.find(i=>i.id===id);x?x.qty++:cart.push({id,qty:1});save();toast("Added to cart");}
// Function for Saving to Local Storage
function save(){localStorage.setItem("freshcart",JSON.stringify(cart));
    document.getElementById("cartCount").textContent=cart.reduce((a,b)=>a+b.qty,0)}
// Function For opening Cart
function openCart(){document.getElementById("cartModal").style.display="flex";renderCart()}
// Function for Closing Cart
function closeCart(){document.getElementById("cartModal").style.display="none"}
// Function for render cart
function renderCart(){let box=document.getElementById("cartItems");
    if(!cart.length){box.innerHTML="<p>Your cart is empty. Start shopping!</p>";
        document.getElementById("cartTotal").textContent="Rs. 0";return}
        let total=0;box.innerHTML=cart.map(i=>{let p=products.find(x=>x.id===i.id),sub=p.price*i.qty;total+=sub;return `<div class="cart-row"><span class="emoji">${p.emoji}</span>
        <div class="grow"><b>${p.name}</b><br><small>Rs. ${p.price} × ${i.qty}</small></div>
        <div class="qty"><button onclick="changeQty(${p.id},-1)">−</button> ${i.qty} 
        <button onclick="changeQty(${p.id},1)">+</button></div></div>`}).join("");
        document.getElementById("cartTotal").textContent="Rs. "+total.toLocaleString()}
 // Function for changing quantity
 function changeQty(id,n){let x=cart.find(i=>i.id===id);x.qty+=n;if(x.qty<=0)cart=cart.filter(i=>i.id!==id);save();renderCart()}
// function for checkout
function checkout(){if(!cart.length)return toast("Your cart is empty");alert(" Your order has been placed successfully!");cart=[];save();closeCart()}
//  function for filter category
 function filterCategory(c){activeCat=c;
    document.getElementById("products").scrollIntoView();renderProducts()}
// Search Function
function searchProducts(){activeCat="All";
    document.getElementById("products").scrollIntoView();renderProducts()}
// Apply Coupon Function
    function applyCoupon(){navigator.clipboard?.writeText("FRESH20");toast("Coupon FRESH20 copied!")}
// Login
    function showLogin(){
        document.getElementById("loginModal").style.display="flex"
    }
    function closeLogin(){
        document.getElementById("loginModal").style.display="none"
    }
    function login(){toast("Login successful");closeLogin()
    }
    // toast 
function toast(msg){
    let t=document.createElement("div");t.textContent=msg;t.style="position:fixed;bottom:25px;right:25px;background:#173d2b;color:white;padding:13px 18px;border-radius:9px;z-index:99;font-weight:700";document.body.appendChild(t);setTimeout(()=>t.remove(),1800)
}
document.getElementById("searchInput").addEventListener("input",renderProducts);renderProducts();save();
