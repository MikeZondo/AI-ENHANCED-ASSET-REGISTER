-- Asset Lifecycle Management Schema

-- Asset Categories
CREATE TABLE IF NOT EXISTS asset_categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

-- Asset Suppliers
CREATE TABLE IF NOT EXISTS asset_suppliers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  contact_info VARCHAR(255)
);

-- Asset Locations
CREATE TABLE IF NOT EXISTS asset_locations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  address VARCHAR(255)
);

-- Assets
CREATE TABLE IF NOT EXISTS assets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  item_name VARCHAR(100) NOT NULL,
  category VARCHAR(100),
  serial_no VARCHAR(100),
  supplier VARCHAR(100),
  purchase_date DATE,
  cost DECIMAL(12,2),
  cost_currency VARCHAR(8) DEFAULT 'USD',
  cost_converted DECIMAL(12,2),
  cost_converted_currency VARCHAR(8),
  warranty_end DATE,
  location VARCHAR(100),
  status VARCHAR(32) DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Asset Warranties
CREATE TABLE IF NOT EXISTS asset_warranties (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT,
  warranty_end DATE,
  details TEXT,
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);

-- Asset Documents
CREATE TABLE IF NOT EXISTS asset_documents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT,
  filename VARCHAR(255),
  type VARCHAR(50),
  hash VARCHAR(128),
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);

-- Asset Assignments (Custodians)
CREATE TABLE IF NOT EXISTS asset_assignments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT,
  user_id INT,
  assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (asset_id) REFERENCES assets(id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Asset Events (history, status changes, etc.)
CREATE TABLE IF NOT EXISTS asset_events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT,
  event_type VARCHAR(50),
  event_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  details TEXT,
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);

-- Asset Transfers
CREATE TABLE IF NOT EXISTS asset_transfers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT,
  from_location INT,
  to_location INT,
  reason TEXT,
  approver_id INT,
  transfer_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (asset_id) REFERENCES assets(id),
  FOREIGN KEY (from_location) REFERENCES asset_locations(id),
  FOREIGN KEY (to_location) REFERENCES asset_locations(id),
  FOREIGN KEY (approver_id) REFERENCES users(id)
);

-- Maintenance Schedules
CREATE TABLE IF NOT EXISTS maintenance_schedules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT,
  cadence VARCHAR(50),
  tasks TEXT,
  sla VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);

-- Maintenance Logs
CREATE TABLE IF NOT EXISTS maintenance_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT,
  schedule_id INT,
  log_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  details TEXT,
  FOREIGN KEY (asset_id) REFERENCES assets(id),
  FOREIGN KEY (schedule_id) REFERENCES maintenance_schedules(id)
);

-- Disposal Requests
CREATE TABLE IF NOT EXISTS disposal_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT,
  method VARCHAR(32),
  reason TEXT,
  est_value DECIMAL(12,2),
  status VARCHAR(32) DEFAULT 'PENDING',
  requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);

-- Disposals
CREATE TABLE IF NOT EXISTS disposals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  request_id INT,
  date DATE,
  proceeds DECIMAL(12,2),
  buyer VARCHAR(100),
  documents TEXT,
  FOREIGN KEY (request_id) REFERENCES disposal_requests(id)
);

-- Audit Campaigns
CREATE TABLE IF NOT EXISTS audit_campaigns (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  closed_at TIMESTAMP NULL
);

-- Audit Scans
CREATE TABLE IF NOT EXISTS audit_scans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  campaign_id INT,
  asset_id INT,
  observed_location INT,
  scan_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (campaign_id) REFERENCES audit_campaigns(id),
  FOREIGN KEY (asset_id) REFERENCES assets(id),
  FOREIGN KEY (observed_location) REFERENCES asset_locations(id)
);

-- Alert Rules
CREATE TABLE IF NOT EXISTS alert_rules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type VARCHAR(50),
  asset_id INT,
  rule_details TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);

-- Notifications
CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- User Preferences
CREATE TABLE IF NOT EXISTS user_preferences (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  preferences TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
