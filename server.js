const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

let orders = [];

// LOGIN
app.post("/login", (req, res) => {
  res.json({ success: true });
});

// ORDER STORAGE
// app.post("/order", (req, res) => {
//   const order = req.body;

//   orders.push({
//     ...order,
//     time: new Date()
//   });

//   console.log("ORDER RECEIVED:", order);

//   res.json({
//     success: true,
//     message: "Order placed successfully"
//   });
// });
app.post("/order", (req, res) => {
  const order = req.body;

  orders.push({
    ...order,
    time: new Date()
  });

  console.log("ORDER RECEIVED:", order);

  res.json({
    success: true,
    message: "Order placed successfully"
     });
 });
// VIEW ORDERS (for teacher demo)
app.get("/orders", (req, res) => {
  res.json(orders);
});

app.listen(3402, () => {
  console.log("Server running on http://localhost:3402");
});