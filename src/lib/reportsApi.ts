// API helpers for Reports Dashboard endpoints
import axios from 'axios';

// Asset Lifecycle Reports
export const getAssetRegister = () => axios.get('/api/reports/asset-register').then(r => r.data);
export const getAssetMovement = () => axios.get('/api/reports/asset-movement').then(r => r.data);
export const getAssetStatus = () => axios.get('/api/reports/asset-status').then(r => r.data);
export const getMaintenance = () => axios.get('/api/reports/maintenance').then(r => r.data);
export const getWarrantyExpiry = () => axios.get('/api/reports/warranty-expiry').then(r => r.data);
export const getAssetUtilization = () => axios.get('/api/reports/asset-utilization').then(r => r.data);

// QR Code & Audit Reports
export const getAuditVerification = () => axios.get('/api/reports/audit-verification').then(r => r.data);
export const getScanActivity = () => axios.get('/api/reports/scan-activity').then(r => r.data);
export const getDiscrepancy = () => axios.get('/api/reports/discrepancy').then(r => r.data);
export const getQRIntegrity = () => axios.get('/api/reports/qr-integrity').then(r => r.data);

// Financial & Depreciation Reports
export const getDepreciationSchedule = () => axios.get('/api/reports/depreciation-schedule').then(r => r.data);
export const getBookValue = () => axios.get('/api/reports/book-value').then(r => r.data);
export const getAcquisitionCapex = () => axios.get('/api/reports/acquisition-capex').then(r => r.data);
export const getDisposalProceeds = () => axios.get('/api/reports/disposal-proceeds').then(r => r.data);
export const getMultiCurrency = () => axios.get('/api/reports/multi-currency').then(r => r.data);
export const getFinancialCompliance = () => axios.get('/api/reports/financial-compliance').then(r => r.data);

// Security & Compliance Reports
export const getUserAccess = () => axios.get('/api/reports/user-access').then(r => r.data);
export const getAuditTrail = () => axios.get('/api/reports/audit-trail').then(r => r.data);
export const getRolePermissions = () => axios.get('/api/reports/role-permissions').then(r => r.data);
export const getComplianceChecklist = () => axios.get('/api/reports/compliance-checklist').then(r => r.data);
export const getBackupProtection = () => axios.get('/api/reports/backup-protection').then(r => r.data);

// AI Insights Reports
export const getPredictiveMaintenance = () => axios.get('/api/reports/predictive-maintenance').then(r => r.data);
export const getAssetClassification = () => axios.get('/api/reports/asset-classification').then(r => r.data);
export const getOptimalDisposal = () => axios.get('/api/reports/optimal-disposal').then(r => r.data);
export const getAnomalyDetection = () => axios.get('/api/reports/anomaly-detection').then(r => r.data);
export const getBudgetForecast = () => axios.get('/api/reports/budget-forecast').then(r => r.data);

// Operational Efficiency Reports
export const getTurnaroundTime = () => axios.get('/api/reports/turnaround-time').then(r => r.data);
export const getMobileUsage = () => axios.get('/api/reports/mobile-usage').then(r => r.data);
export const getSync = () => axios.get('/api/reports/sync').then(r => r.data);
export const getComplianceSummary = () => axios.get('/api/reports/compliance-summary').then(r => r.data);

// Export and Schedule
export const exportReport = (report: string, format: 'xlsx'|'pdf' = 'xlsx') => axios.get(`/api/reports/${report}/export?format=${format}`, { responseType: 'blob' }).then(r => r.data);
export const scheduleReport = (report: string, data: { frequency: string, emails: string[] }) => axios.post(`/api/reports/${report}/schedule`, data).then(r => r.data);
