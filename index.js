const express = require("express");
const app = express();

app.get("/dashboard", (req, res) => {
  res.send("Welcome user");
});

app.post("/add-product", (req, res) => {
  res.send("Product added");
});

app.put("/edit-product", (req, res) => {
  res.send("Product updated");
});

app.delete("/delete-product", (req, res) => {
  res.send("Product Deleted");
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});