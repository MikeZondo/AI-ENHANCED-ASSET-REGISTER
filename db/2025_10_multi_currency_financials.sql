-- Add multi-currency and financial fields to assets
ALTER TABLE assets
  ADD COLUMN acquisition_cost_local DECIMAL(12,2),
  ADD COLUMN acquisition_currency_code VARCHAR(3),
  ADD COLUMN base_cost_usd DECIMAL(12,2),
  ADD COLUMN depreciation_method VARCHAR(20),
  ADD COLUMN useful_life_years INT,
  ADD COLUMN salvage_value DECIMAL(12,2);

-- Create currency_rates table
CREATE TABLE IF NOT EXISTS currency_rates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  from_currency VARCHAR(3),
  to_currency VARCHAR(3),
  rate_value DECIMAL(12,6),
  rate_date DATE
);

-- Create financial_journal table
CREATE TABLE IF NOT EXISTS financial_journal (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_id INT,
  transaction_type VARCHAR(32),
  amount_local DECIMAL(12,2),
  currency_code VARCHAR(3),
  amount_base_usd DECIMAL(12,2),
  conversion_rate DECIMAL(12,6),
  transaction_date DATE,
  FOREIGN KEY (asset_id) REFERENCES assets(id)
);
