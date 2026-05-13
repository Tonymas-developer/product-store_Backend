const express = require("express");
const dotenv = require("dotenv");
const connectDb = require("./database/db");
const router = require("./routes/productRoutes");
dotenv.config();

const app = express();

app.use(express.json());
app.use("/api/products", router);

const port = process.env.PORT || 5000;

app.listen(port, () => {
  connectDb();
  console.log(`Listening to port ${port}`);
});
