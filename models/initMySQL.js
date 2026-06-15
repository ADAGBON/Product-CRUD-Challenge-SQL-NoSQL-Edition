const pool = require("../config/mysql");

const createProductTable = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS products (
      id          INT AUTO_INCREMENT PRIMARY KEY,
      name        VARCHAR(255)   NOT NULL,
      price       DECIMAL(10,2)  NOT NULL,
      category    VARCHAR(255),
      inStock     BOOLEAN        NOT NULL DEFAULT TRUE,
      createdAt   DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updatedAt   DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `;
  try {
    await pool.execute(sql);
    console.log("MySQL products table ready");
  } catch (err) {
    console.error("MySQL table creation error:", err.message);
    process.exit(1);
  }
};

module.exports = createProductTable;
