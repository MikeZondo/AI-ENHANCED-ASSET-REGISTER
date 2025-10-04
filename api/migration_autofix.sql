-- AUTO-FIXED MIGRATION SCRIPT FOR SMARTASSET DB

-- USERS TABLE (for login, registration, RBAC, 2FA)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(100),
  twofa_secret VARCHAR(64),
  status ENUM('active','invited','disabled') DEFAULT 'active'
);

-- ASSET CATEGORIES
CREATE TABLE IF NOT EXISTS asset_categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

-- ASSET SUPPLIERS
CREATE TABLE IF NOT EXISTS asset_suppliers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  contact_info VARCHAR(255)
);

-- ASSET LOCATIONS
CREATE TABLE IF NOT EXISTS asset_locations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  address VARCHAR(255)
);

-- ASSETS TABLE (matches API fields)
CREATE TABLE IF NOT EXISTS assets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  item_name VARCHAR(100) NOT NULL,
  category VARCHAR(100),
  category_id INT,
  serial_no VARCHAR(100),
  supplier VARCHAR(100),
  supplier_id INT,
  purchase_date DATE,
  cost DECIMAL(12,2),
  cost_currency VARCHAR(8) DEFAULT 'USD',
  cost_converted DECIMAL(12,2),
  cost_converted_currency VARCHAR(8),
  warranty_end DATE,
  location VARCHAR(100),
  location_id INT,
  status VARCHAR(32) DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES asset_categories(id),
  FOREIGN KEY (supplier_id) REFERENCES asset_suppliers(id),
  FOREIGN KEY (location_id) REFERENCES asset_locations(id)
);

-- ASSET DOCUMENTS
CREATE TABLE IF NOT EXISTS asset_documents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT NOT NULL,
  filename VARCHAR(255),
  type VARCHAR(64),
  hash VARCHAR(128),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);

-- ASSET ASSIGNMENTS
CREATE TABLE IF NOT EXISTS asset_assignments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT NOT NULL,
  user_id INT NOT NULL,
  assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (asset_id) REFERENCES assets(id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- DISPOSAL REQUESTS
CREATE TABLE IF NOT EXISTS disposal_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT NOT NULL,
  method VARCHAR(32),
  reason VARCHAR(255),
  est_value DECIMAL(12,2),
  status ENUM('pending','approved','rejected') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);

-- RBAC: ROLES, PERMISSIONS, ROLE_PERMISSIONS, USER_ROLES
CREATE TABLE IF NOT EXISTS roles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(32) NOT NULL UNIQUE,
  description VARCHAR(255)
);
CREATE TABLE IF NOT EXISTS permissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(64) NOT NULL UNIQUE,
  description VARCHAR(255)
);
CREATE TABLE IF NOT EXISTS role_permissions (
  role_id INT NOT NULL,
  perm_id INT NOT NULL,
  PRIMARY KEY (role_id, perm_id),
  FOREIGN KEY (role_id) REFERENCES roles(id),
  FOREIGN KEY (perm_id) REFERENCES permissions(id)
);
CREATE TABLE IF NOT EXISTS user_roles (
  user_id INT NOT NULL,
  role_id INT NOT NULL,
  PRIMARY KEY (user_id, role_id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- AUDIT LOGS
CREATE TABLE IF NOT EXISTS audit_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  action VARCHAR(64) NOT NULL,
  entity VARCHAR(64),
  entity_id INT,
  before_state JSON,
  after_state JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- COMPLIANCE PROFILES
CREATE TABLE IF NOT EXISTS compliance_profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(64) NOT NULL,
  config JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- BACKUPS
CREATE TABLE IF NOT EXISTS backups (
  id INT AUTO_INCREMENT PRIMARY KEY,
  backup_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status ENUM('scheduled','completed','failed') DEFAULT 'scheduled',
  file_path VARCHAR(255)
);

-- QR CODE CENTER
CREATE TABLE IF NOT EXISTS asset_qr_codes (
  qr_id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT,
  version INT DEFAULT 1,
  file_path VARCHAR(255),
  hash VARCHAR(128),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);
CREATE TABLE IF NOT EXISTS qr_scans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  qr_id INT,
  asset_id INT,
  scan_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  geo_location VARCHAR(100),
  device_id VARCHAR(100),
  payload TEXT,
  FOREIGN KEY (qr_id) REFERENCES asset_qr_codes(qr_id),
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);

-- FINANCE & DEPRECIATION
CREATE TABLE IF NOT EXISTS asset_costs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT NOT NULL,
  amount DECIMAL(18,2) NOT NULL,
  currency VARCHAR(8) NOT NULL,
  fx_rate DECIMAL(18,6),
  taxes DECIMAL(18,2),
  cost_type ENUM('acquisition','capex','opex') DEFAULT 'acquisition',
  date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);
CREATE TABLE IF NOT EXISTS currencies (
  code VARCHAR(8) PRIMARY KEY,
  name VARCHAR(32) NOT NULL
);
CREATE TABLE IF NOT EXISTS fx_rates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  base_currency VARCHAR(8) NOT NULL,
  quote_currency VARCHAR(8) NOT NULL,
  rate DECIMAL(18,6) NOT NULL,
  as_of DATE NOT NULL
);
CREATE TABLE IF NOT EXISTS asset_financial_tx (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT NOT NULL,
  tx_type ENUM('capex','opex') NOT NULL,
  amount DECIMAL(18,2) NOT NULL,
  currency VARCHAR(8) NOT NULL,
  fx_rate DECIMAL(18,6),
  date DATE NOT NULL,
  description VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);
CREATE TABLE IF NOT EXISTS asset_revaluations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT NOT NULL,
  revaluation_date DATE NOT NULL,
  new_value DECIMAL(18,2) NOT NULL,
  reason VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);
CREATE TABLE IF NOT EXISTS depr_policies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT NOT NULL,
  method ENUM('SLM','DB') NOT NULL,
  useful_life INT NOT NULL,
  residual_value DECIMAL(18,2) DEFAULT 0,
  start_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);
CREATE TABLE IF NOT EXISTS depr_journal (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT NOT NULL,
  period VARCHAR(7) NOT NULL,
  expense DECIMAL(18,2) NOT NULL,
  accum DECIMAL(18,2) NOT NULL,
  nbv DECIMAL(18,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);

-- Add more tables as needed for your system
