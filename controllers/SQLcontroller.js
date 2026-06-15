const pool = require("../config/mysql");

// POST /products
const createProduct = async (req, res) => {
  try {
    const { name, price, category, inStock } = req.body;

    if (!name || price === undefined) {
      return res.status(400).json({ error: "name and price are required" });
    }

    const [result] = await pool.execute(
      "INSERT INTO products (name, price, category, inStock) VALUES (?, ?, ?, ?)",
      [name, price, category ?? null, inStock !== undefined ? inStock : true]
    );

    const [rows] = await pool.execute(
      "SELECT * FROM products WHERE id = ?",
      [result.insertId]
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /products
const getAllProducts = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM products");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /products/:id
const getProductById = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM products WHERE id = ?",
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: "Product not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /products/:id
const updateProduct = async (req, res) => {
  try {
    const { name, price, category, inStock } = req.body;

    const [check] = await pool.execute(
      "SELECT * FROM products WHERE id = ?",
      [req.params.id]
    );
    if (check.length === 0) return res.status(404).json({ error: "Product not found" });

    const current = check[0];

    await pool.execute(
      "UPDATE products SET name = ?, price = ?, category = ?, inStock = ? WHERE id = ?",
      [
        name      !== undefined ? name      : current.name,
        price     !== undefined ? price     : current.price,
        category  !== undefined ? category  : current.category,
        inStock   !== undefined ? inStock   : current.inStock,
        req.params.id,
      ]
    );

    const [rows] = await pool.execute(
      "SELECT * FROM products WHERE id = ?",
      [req.params.id]
    );

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /products/:id
const deleteProduct = async (req, res) => {
  try {
    const [check] = await pool.execute(
      "SELECT * FROM products WHERE id = ?",
      [req.params.id]
    );
    if (check.length === 0) return res.status(404).json({ error: "Product not found" });

    await pool.execute("DELETE FROM products WHERE id = ?", [req.params.id]);
    res.json({ message: "Product deleted", product: check[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
