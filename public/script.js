const items = [
  // 🍎 Fruits
  {id:1,name:"Apple",category:"Fruits",price:50,image:"https://hips.hearstapps.com/hmg-prod/images/apples-at-farmers-market-royalty-free-image-1627321463.jpg?crop=0.796xw:1.00xh;0.103xw,0&resize=640:*"},
  {id:2,name:"Banana",category:"Fruits",price:30,image:"https://png.pngtree.com/png-clipart/20220716/ourmid/pngtree-banana-yellow-fruit-banana-skewers-png-image_5944324.png"},
  {id:3,name:"Orange",category:"Fruits",price:40,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR1d55KRpVZtNZDCGxi193hqjtIhz1Nb-OBQ&s"},
  {id:4,name:"Mango",category:"Fruits",price:80,image:"https://ichef.bbci.co.uk/images/ic/1920x1080/p06hk0h6.jpg"},
  {id:5,name:"Grapes",category:"Fruits",price:60,image:"https://images.pexels.com/photos/708777/pexels-photo-708777.jpeg"},

  // 🥕 Vegetables
  {id:6,name:"Carrot",category:"Veg",price:20,image:"https://media.istockphoto.com/id/1015995028/photo/fresh-carrot-bunches-in-open-air-market.jpg?s=612x612&w=0&k=20&c=aawVlKTmhZintF7sSJoklMfhT7yLmPQdubTlcF63gl4="},
  {id:7,name:"Potato",category:"Veg",price:25,image:"https://cdn.mos.cms.futurecdn.net/iC7HBvohbJqExqvbKcV3pP.jpg"},
  {id:8,name:"Tomato",category:"Veg",price:30,image:"https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg"},
  {id:9,name:"Onion",category:"Veg",price:35,image:"https://tiimg.tistatic.com/fp/0/009/956/high-yield-red-onion-554.jpg"},
  {id:10,name:"Cabbage",category:"Veg",price:28,image:"https://images.squarespace-cdn.com/content/v1/60d5fe5c9e25003cd4b3b2ed/1634316438635-27FNWQSMMPRHWXB0MLGJ/green-cabbage-envato.jpg"},

  // 🥛 Dairy
  {id:11,name:"Milk",category:"Dairy",price:40,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOJDosJVsQj0P-kykfa-aGNX54PI-DMIhYEQ&s"},
  {id:12,name:"Cheese",category:"Dairy",price:80,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsT5UuATqaz5a2iCtuBTXH22cMA7tv2Kxknw&s"},
  {id:13,name:"Butter",category:"Dairy",price:55,image:"https://www.southernliving.com/thmb/JOV1II4ho49bEI50Drk4RDtDK1Y=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/How_To_Soften_Butter_013-2000-61e8b4e1ad9c431887472483ae714dbb.jpg"},
  {id:14,name:"Curd",category:"Dairy",price:35,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjrzzOY08hdXbTGs_BrkhZMrgqj_XI9ipMVw&s"},
  {id:15,name:"Paneer",category:"Dairy",price:90,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7kv3RqhgzrqsCubiMmga84zep-wZvKEk6BA&s"},

  // 🍟 Snacks
  {id:16,name:"Chips",category:"Snacks",price:25,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_GSCkduUHxVsV6OmPStAmsjfbbofRKoK6_Q&s"},
  {id:17,name:"Biscuits",category:"Snacks",price:20,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvTtf6DbJEENI8nTOHg-GN2rXd0kGnJe8eFg&s"},
  {id:18,name:"Namkeen",category:"Snacks",price:45,image:"https://i.pinimg.com/videos/thumbnails/originals/90/60/5a/90605a2a8a7bc8161d4df24478968d4f-00001.jpg"},
  {id:19,name:"Popcorn",category:"Snacks",price:50,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKxhz8t-kclD6raimt2nkhLf-e7tQl7iSvLw&s"},
  {id:20,name:"Chocolate",category:"Snacks",price:60,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHnMVvFO2ioE9L-vslnqufWBuk2qiJFs-IxA&s"},

  // 🍞 Bakery
  {id:21,name:"Bread",category:"Bakery",price:35,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXiD5ezmYq1pCqndTvhdvxulwc_lDYU3N8Rg&s"},
  {id:22,name:"Cake",category:"Bakery",price:120,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTArj4zIcL1NqtYGj5EkdaQC3nrISrbuMFqw&s"},
  {id:23,name:"Cookies",category:"Bakery",price:70,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8KzweUegCAcr7Gi04AI2E4GrsCdO2MxiJMg&s"},
  {id:24,name:"Muffin",category:"Bakery",price:55,image:"https://i.ytimg.com/vi/VPMGD6nVT-Y/sddefault.jpg?v=689d5e1f"},
  {id:25,name:"Donut",category:"Bakery",price:65,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9fl-Qxe9Nm9qIhkZFyPtJdv-JwsogBmtBKA&s"},

  // 🥤 Beverages
  {id:26,name:"Juice",category:"Beverages",price:60,image:"https://holisticchefacademy.com/wp-content/uploads/2023/09/Golden-Glow-Juice-Finishing-Shot-1-360x360.jpg"},
  {id:27,name:"Soft Drink",category:"Beverages",price:50,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2RAOGcv6ZYKRXaSXO17w2MKZin_vWrhnLkw&s"},
  {id:28,name:"Tea",category:"Beverages",price:20,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpM4Jn3VxwiT9RWVl7X8Cl_hlHuZ1w96kZuA&s"},
  {id:29,name:"Coffee",category:"Beverages",price:30,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBnIoxQV1tHPvtCKHxEKzpDhcHdom7ENkrwQ&s"},
  {id:30,name:"Milkshake",category:"Beverages",price:90,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3pKpv0wpNUFXw23kLs7q9OPxwcAF-Pp48mA&s"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart(){
  localStorage.setItem("cart", JSON.stringify(cart));
}

function display(list){
  let html = "";
  list.forEach(p=>{
    html += `
      <div class="item">
        <h3>${p.name}</h3>
        <p>Category: ${p.category}</p>
        <p><b>₹${p.price}</b></p>
        <button onclick="add(${p.id})">Add to Cart</button>
      </div>
    `;
  });
  document.getElementById("products").innerHTML = html;
}

function filter(cat){
  if(cat==="All") display(items);
  else display(items.filter(i=>i.category===cat));
}

function add(id){
  let item = items.find(i=>i.id===id);
  let found = cart.find(c=>c.id===id);

  if(found) found.qty++;
  else cart.push({...item,qty:1});

  saveCart();
  renderCart();
}

function remove(id){
  cart = cart.map(i=>{
    if(i.id===id) i.qty--;
    return i;
  }).filter(i=>i.qty>0);

  saveCart();
  renderCart();
}

function renderCart(){
  let html="";
  document.getElementById("empty").style.display =
    cart.length ? "none":"block";

  cart.forEach(c=>{
    html += `
      <div class="cart-item">
        ${c.name} - ₹${c.price}
        <button onclick="remove(${c.id})">−</button>
        ${c.qty}
        <button onclick="add(${c.id})">+</button>
      </div>
    `;
  });

  document.getElementById("cart").innerHTML = html;
}

function goCheckout(){
  if(cart.length===0){
    alert("Cart empty!");
    return;
  }
  location.href="checkout.html";
}

function display(list){
  let html = "";
  list.forEach(p=>{
    html += `
      <div class="item">
        <img src="${p.image}" class="product-img">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="add(${p.id})">Add</button>
      </div>
    `;
  });
  document.getElementById("products").innerHTML = html;
}

display(items);
renderCart();