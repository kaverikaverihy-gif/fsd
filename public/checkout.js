// let cart = JSON.parse(localStorage.getItem("cart")) || [];

// function placeOrder(){

//   let address = document.getElementById("address").value;
//   let payment = document.getElementById("payment").value;

//   if(!address){
//     alert("Enter address");
//     return;
//   }

//   fetch("/order",{
//     method:"POST",
//     headers:{"Content-Type":"application/json"},
//     body: JSON.stringify({
//       cart,
//       address,
//       paymentMethod: payment,
//       total: cart.reduce((s,i)=>s+i.price*i.qty,0)
//     })
//   })
//   .then(r=>r.json())
//   .then(data=>{
//     document.body.innerHTML = `
//       <h1>✅ Order Confirmed</h1>
//       <h3>Payment: ${payment}</h3>
//       <h3>Address: ${address}</h3>
//       <h3>Total: ₹${cart.reduce((s,i)=>s+i.price*i.qty,0)}</h3>
//     `;

//     localStorage.removeItem("cart");
//   });
// }

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function placeOrder(){

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let address = document.getElementById("address").value;
  let payment = document.getElementById("payment").value;

  // VALIDATION
  if(!name || !phone || !address){
    alert("Please fill all details!");
    return;
  }

  let total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  fetch("/order",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({
      customerName: name,
      phone: phone,
      address: address,
      paymentMethod: payment,
      cart: cart,
      total: total
    })
  })
  .then(res => res.json())
  .then(data => {

    document.body.innerHTML = `
      <h1>✅ Order Confirmed</h1>
      <p><b>Name:</b> ${name}</p>
      <p><b>Phone:</b> ${phone}</p>
      <p><b>Address:</b> ${address}</p>
      <p><b>Payment:</b> ${payment}</p>
      <p><b>Total:</b> ₹${total}</p>
    `;

    localStorage.removeItem("cart");
  });
}