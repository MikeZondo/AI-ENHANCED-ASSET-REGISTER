-- SQL to create a users table for login
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

-- Example user (password is 'password')
INSERT INTO users (username, password) VALUES ('admin', 'password')
  ON DUPLICATE KEY UPDATE username=username;
