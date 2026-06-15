require("dotenv").config();
const express = require("express");
const connectMongo = require("./config/mongoDb");
const createProductTable = require("./models/initMySQL");
const noSQLRoutes = require("./routes/noSQLroutes");
const sqlRoutes = require("./routes/SQLroutes");

const app = express();
app.use(express.json());

// MongoDB routes  →  /mongo/products
app.use("/mongo/products", noSQLRoutes);

// MySQL routes    →  /sql/products
app.use("/sql/products", sqlRoutes);

const PORT = process.env.PORT || 3000;

const start = async () => {
  await connectMongo();
  await createProductTable();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

start();
