-- QR Code Center tables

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
