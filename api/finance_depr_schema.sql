-- Asset Costs (acquisition, taxes, etc.)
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

-- Currencies
CREATE TABLE IF NOT EXISTS currencies (
    code VARCHAR(8) PRIMARY KEY,
    name VARCHAR(32) NOT NULL
);

-- FX Rates
CREATE TABLE IF NOT EXISTS fx_rates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    base_currency VARCHAR(8) NOT NULL,
    quote_currency VARCHAR(8) NOT NULL,
    rate DECIMAL(18,6) NOT NULL,
    as_of DATE NOT NULL
);

-- Asset Financial Transactions (capex/opex)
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

-- Asset Revaluations
CREATE TABLE IF NOT EXISTS asset_revaluations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    asset_id INT NOT NULL,
    revaluation_date DATE NOT NULL,
    new_value DECIMAL(18,2) NOT NULL,
    reason VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (asset_id) REFERENCES assets(id)
);

-- Depreciation Policies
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

-- Depreciation Journal (periodic entries)
CREATE TABLE IF NOT EXISTS depr_journal (
    id INT AUTO_INCREMENT PRIMARY KEY,
    asset_id INT NOT NULL,
    period VARCHAR(7) NOT NULL, -- YYYY-MM
    expense DECIMAL(18,2) NOT NULL,
    accum DECIMAL(18,2) NOT NULL,
    nbv DECIMAL(18,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (asset_id) REFERENCES assets(id)
);
