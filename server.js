const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PAYSTACK_SECRET = "YOUR_PAYSTACK_SECRET";

// LOAD DB
const getDB = () => JSON.parse(fs.readFileSync("./db.json"));
const saveDB = (data) => fs.writeFileSync("./db.json", JSON.stringify(data));

// ================= PRODUCTS =================
app.get("/products", (req, res) => {
  const db = getDB();
  res.json(db.products);
});

// ADD PRODUCT (ADMIN)
app.post("/admin/add-product", (req, res) => {
  const db = getDB();

  const newProduct = {
    id: Date.now(),
    name: req.body.name,
    price: req.body.price,
    image: req.body.image,
    category: req.body.category
  };

  db.products.push(newProduct);
  saveDB(db);

  res.json({ message: "Product added" });
});

// ================= PAYSTACK =================
app.post("/pay", async (req, res) => {
  const { email, amount } = req.body;

  try {
    const response = await axios.post(
      "https://api.paystack.co/transaction/initialize",
      { email, amount: amount * 100 },
      {
        headers: {
          Authorization: `Bearer ${PAYSTACK_SECRET}`
        }
      }
    );

    res.json(response.data);
  } catch (err) {
    res.json({ error: err.message });
  }
});

// VERIFY PAYMENT
app.get("/verify/:ref", async (req, res) => {
  const ref = req.params.ref;

  const response = await axios.get(
    `https://api.paystack.co/transaction/verify/${ref}`,
    {
      headers: {
        Authorization: `Bearer ${PAYSTACK_SECRET}`
      }
    }
  );

  res.json(response.data);
});

app.listen(3000, () => console.log("Server running"));