-- SQL schema for SmartAsset system (XAMPP MySQL)

-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Example admin user (password is 'password')
INSERT INTO users (username, password, email) VALUES ('admin', 'password', 'admin@example.com')
  ON DUPLICATE KEY UPDATE username=username;

-- Assets table
CREATE TABLE IF NOT EXISTS assets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  purchase_date DATE,
  cost DECIMAL(12,2),
  depreciation_rate DECIMAL(5,2),
  owner_id INT,
  FOREIGN KEY (owner_id) REFERENCES users(id)
);

-- Example asset
INSERT INTO assets (name, description, purchase_date, cost, depreciation_rate, owner_id)
VALUES ('Laptop', 'Dell XPS 13', '2024-01-10', 1200.00, 20.00, 1)
  ON DUPLICATE KEY UPDATE name=name;

-- Add more tables as needed for your system (e.g., asset_logs, maintenance, etc.)
