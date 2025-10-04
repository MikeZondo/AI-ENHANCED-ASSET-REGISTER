import React, { useState, useEffect } from 'react';
import { listUsers, deleteUser } from '@/lib/userApi';
import { registerUser, inviteUser, login, enable2FA, verify2FA, logout } from '@/lib/authApi';
import { createRole, setRolePermissions, assignRoleToUser } from '@/lib/rbacApi';
import { searchAuditLogs } from '@/lib/auditApi';
import { configureComplianceProfile, runComplianceCheck, backupNow, scheduleBackup, dataExport, dataPurge } from '@/lib/complianceApi';

const Security = () => {
  // Admin user management
  const [users, setUsers] = useState<any[]>([]);
  const [deleteMsg, setDeleteMsg] = useState('');
  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await listUsers();
        setUsers(res);
      } catch {}
    }
    fetchUsers();
  }, []);
  async function handleDeleteUser(id: number) {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await deleteUser(id);
      setDeleteMsg('User deleted');
      setUsers(users.filter(u => u.id !== id));
    } catch {
      setDeleteMsg('Delete failed');
    }
  }

  // Auth states
  const [reg, setReg] = useState({ username: '', password: '', email: '' });
  const [regResult, setRegResult] = useState<any>(null);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteResult, setInviteResult] = useState<any>(null);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginResult, setLoginResult] = useState<any>(null);
  const [twofaCode, setTwofaCode] = useState('');
  const [twofaResult, setTwofaResult] = useState<any>(null);

  // RBAC states
  const [role, setRole] = useState({ name: '', description: '' });
  const [roleResult, setRoleResult] = useState<any>(null);
  const [roleId, setRoleId] = useState('');
  const [perms, setPerms] = useState('');
  const [permResult, setPermResult] = useState<any>(null);
  const [userId, setUserId] = useState('');
  const [assignResult, setAssignResult] = useState<any>(null);

  // Audit
  const [auditParams, setAuditParams] = useState({ user: '', entity: '', from: '', to: '' });
  const [auditLogs, setAuditLogs] = useState<any[]>([]);

  // Compliance
  const [compliance, setCompliance] = useState({ name: '', config: '' });
  const [complianceResult, setComplianceResult] = useState<any>(null);
  const [complianceScope, setComplianceScope] = useState('asset');
  const [complianceCheck, setComplianceCheck] = useState<any>(null);
  const [backupMsg, setBackupMsg] = useState('');
  const [exportMsg, setExportMsg] = useState('');
  const [purgeMsg, setPurgeMsg] = useState('');
  const [error, setError] = useState('');

  // Handlers (all async functions for actions)
  async function handleRegister() {
    setError(''); setRegResult(null);
    try {
      const res = await registerUser(reg);
      setRegResult(res);
    } catch (e) { setError('Registration failed'); }
  }
  async function handleInvite() {
    setError(''); setInviteResult(null);
    try {
      const res = await inviteUser({ email: inviteEmail });
      setInviteResult(res);
    } catch (e) { setError('Invite failed'); }
  }
  async function handleLogin() {
    setError(''); setLoginResult(null);
    try {
      const res = await login(loginData);
      setLoginResult(res);
    } catch (e) { setError('Login failed'); }
  }
  async function handleEnable2FA() {
    setError(''); setTwofaResult(null);
    try {
      const res = await enable2FA();
      setTwofaResult(res);
    } catch (e) { setError('2FA enable failed'); }
  }
  async function handleVerify2FA() {
    setError(''); setTwofaResult(null);
    try {
      const res = await verify2FA({ code: twofaCode });
      setTwofaResult(res);
    } catch (e) { setError('2FA verify failed'); }
  }
  async function handleLogout() {
    setError('');
    try { await logout(); setLoginResult(null); } catch (e) { setError('Logout failed'); }
  }
  async function handleCreateRole() {
    setError(''); setRoleResult(null);
    try {
      const res = await createRole(role);
      setRoleResult(res);
    } catch (e) { setError('Role create failed'); }
  }
  async function handleSetPerms() {
    setError(''); setPermResult(null);
    try {
      const permsArr = perms.split(',').map(p => Number(p.trim())).filter(Boolean);
      const res = await setRolePermissions(Number(roleId), permsArr);
      setPermResult(res);
    } catch (e) { setError('Set perms failed'); }
  }
  async function handleAssignRole() {
    setError(''); setAssignResult(null);
    try {
      const res = await assignRoleToUser(Number(userId), Number(roleId));
      setAssignResult(res);
    } catch (e) { setError('Assign role failed'); }
  }
  async function handleAuditSearch() {
    setError(''); setAuditLogs([]);
    try {
      const params: any = {};
      if (auditParams.user) params.user = Number(auditParams.user);
      if (auditParams.entity) params.entity = auditParams.entity;
      if (auditParams.from) params.from = auditParams.from;
      if (auditParams.to) params.to = auditParams.to;
      const res = await searchAuditLogs(params);
      setAuditLogs(res.logs || []);
    } catch (e) { setError('Audit search failed'); }
  }
  async function handleComplianceProfile() {
    setError(''); setComplianceResult(null);
    try {
      const config = compliance.config ? JSON.parse(compliance.config) : {};
      const res = await configureComplianceProfile({ name: compliance.name, config });
      setComplianceResult(res);
    } catch (e) { setError('Compliance profile failed'); }
  }
  async function handleComplianceCheck() {
    setError(''); setComplianceCheck(null);
    try {
      const res = await runComplianceCheck(complianceScope as 'asset'|'period');
      setComplianceCheck(res);
    } catch (e) { setError('Compliance check failed'); }
  }
  async function handleBackupNow() {
    setError(''); setBackupMsg('');
    try {
      const res = await backupNow();
      setBackupMsg(res.message || 'Backup started');
    } catch (e) { setError('Backup failed'); }
  }
  async function handleScheduleBackup() {
    setError(''); setBackupMsg('');
    try {
      const res = await scheduleBackup();
      setBackupMsg(res.message || 'Backup scheduled');
    } catch (e) { setError('Schedule backup failed'); }
  }
  async function handleExport() {
    setError(''); setExportMsg('');
    try {
      const res = await dataExport();
      setExportMsg(res.message || 'Export started');
    } catch (e) { setError('Export failed'); }
  }
  async function handlePurge() {
    setError(''); setPurgeMsg('');
    try {
      const res = await dataPurge();
      setPurgeMsg(res.message || 'Purge started');
    } catch (e) { setError('Purge failed'); }
  }

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold mb-4">Security & Compliance</h1>
      {error && <div className="text-red-500 mb-2">{error}</div>}

      {/* Admin: User Management (only for admin) */}
      {localStorage.getItem('username') === 'admin' && (
        <div className="bg-white p-4 rounded shadow mb-4">
          <h2 className="font-bold mb-2">User Management (Admin Only)</h2>
          {deleteMsg && <div className="text-green-700 mb-2">{deleteMsg}</div>}
          <table className="min-w-max text-xs border">
            <thead><tr><th>ID</th><th>Username</th><th>Action</th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.username}</td>
                  <td>
                    <button className="bg-red-600 text-white px-2 py-1 rounded" onClick={() => handleDeleteUser(u.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* User Registration & Invite */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Register User</h2>
        <input placeholder="Username" value={reg.username} onChange={e => setReg({ ...reg, username: e.target.value })} className="border p-2 rounded mr-2" />
        <input placeholder="Password" type="password" value={reg.password} onChange={e => setReg({ ...reg, password: e.target.value })} className="border p-2 rounded mr-2" />
        <input placeholder="Email" value={reg.email} onChange={e => setReg({ ...reg, email: e.target.value })} className="border p-2 rounded mr-2" />
        <button onClick={handleRegister} className="bg-blue-600 text-white px-4 py-2 rounded">Register</button>
        {regResult && <div className="mt-2 text-green-700">Success</div>}
      </div>
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Invite User</h2>
        <input placeholder="Email" value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} className="border p-2 rounded mr-2" />
        <button onClick={handleInvite} className="bg-blue-600 text-white px-4 py-2 rounded">Invite</button>
        {inviteResult && <div className="mt-2 text-green-700">Success</div>}
      </div>

      {/* Login & 2FA */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Login</h2>
        <input placeholder="Username" value={loginData.username} onChange={e => setLoginData({ ...loginData, username: e.target.value })} className="border p-2 rounded mr-2" />
        <input placeholder="Password" type="password" value={loginData.password} onChange={e => setLoginData({ ...loginData, password: e.target.value })} className="border p-2 rounded mr-2" />
        <button onClick={handleLogin} className="bg-blue-600 text-white px-4 py-2 rounded">Login</button>
        <button onClick={handleLogout} className="bg-gray-600 text-white px-4 py-2 rounded ml-2">Logout</button>
        {loginResult && <div className="mt-2 text-green-700">Login Success</div>}
      </div>
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Two-Factor Authentication (2FA)</h2>
        <button onClick={handleEnable2FA} className="bg-blue-600 text-white px-4 py-2 rounded mr-2">Enable 2FA</button>
        <input placeholder="2FA Code" value={twofaCode} onChange={e => setTwofaCode(e.target.value)} className="border p-2 rounded mr-2" />
        <button onClick={handleVerify2FA} className="bg-blue-600 text-white px-4 py-2 rounded">Verify 2FA</button>
        {twofaResult && <div className="mt-2 text-green-700">2FA Success</div>}
      </div>

      {/* RBAC */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Create Role</h2>
        <input placeholder="Role Name" value={role.name} onChange={e => setRole({ ...role, name: e.target.value })} className="border p-2 rounded mr-2" />
        <input placeholder="Description" value={role.description} onChange={e => setRole({ ...role, description: e.target.value })} className="border p-2 rounded mr-2" />
        <button onClick={handleCreateRole} className="bg-blue-600 text-white px-4 py-2 rounded">Create</button>
        {roleResult && <div className="mt-2 text-green-700">Success</div>}
      </div>
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Set Role Permissions</h2>
        <input placeholder="Role ID" value={roleId} onChange={e => setRoleId(e.target.value)} className="border p-2 rounded mr-2 w-24" />
        <input placeholder="Perm IDs (comma separated)" value={perms} onChange={e => setPerms(e.target.value)} className="border p-2 rounded mr-2 w-48" />
        <button onClick={handleSetPerms} className="bg-blue-600 text-white px-4 py-2 rounded">Set</button>
        {permResult && <div className="mt-2 text-green-700">Success</div>}
      </div>
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Assign Role to User</h2>
        <input placeholder="User ID" value={userId} onChange={e => setUserId(e.target.value)} className="border p-2 rounded mr-2 w-24" />
        <input placeholder="Role ID" value={roleId} onChange={e => setRoleId(e.target.value)} className="border p-2 rounded mr-2 w-24" />
        <button onClick={handleAssignRole} className="bg-blue-600 text-white px-4 py-2 rounded">Assign</button>
        {assignResult && <div className="mt-2 text-green-700">Success</div>}
      </div>

      {/* Audit Logs */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Search Audit Logs</h2>
        <input placeholder="User ID" value={auditParams.user} onChange={e => setAuditParams({ ...auditParams, user: e.target.value })} className="border p-2 rounded mr-2 w-24" />
        <input placeholder="Entity" value={auditParams.entity} onChange={e => setAuditParams({ ...auditParams, entity: e.target.value })} className="border p-2 rounded mr-2 w-24" />
        <input type="date" value={auditParams.from} onChange={e => setAuditParams({ ...auditParams, from: e.target.value })} className="border p-2 rounded mr-2" />
        <input type="date" value={auditParams.to} onChange={e => setAuditParams({ ...auditParams, to: e.target.value })} className="border p-2 rounded mr-2" />
        <button onClick={handleAuditSearch} className="bg-blue-600 text-white px-4 py-2 rounded">Search</button>
        {auditLogs.length > 0 && (
          <div className="mt-2 overflow-x-auto">
            <table className="min-w-max text-xs border">
              <thead><tr><th>ID</th><th>User</th><th>Action</th><th>Entity</th><th>Entity ID</th><th>Time</th></tr></thead>
              <tbody>
                {auditLogs.map((log, idx) => (
                  <tr key={idx}>
                    <td>{log.id}</td>
                    <td>{log.user_id}</td>
                    <td>{log.action}</td>
                    <td>{log.entity}</td>
                    <td>{log.entity_id}</td>
                    <td>{log.created_at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Compliance & Governance */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Configure Compliance Profile</h2>
        <input placeholder="Profile Name" value={compliance.name} onChange={e => setCompliance({ ...compliance, name: e.target.value })} className="border p-2 rounded mr-2" />
        <input placeholder="Config (JSON)" value={compliance.config} onChange={e => setCompliance({ ...compliance, config: e.target.value })} className="border p-2 rounded mr-2 w-64" />
        <button onClick={handleComplianceProfile} className="bg-blue-600 text-white px-4 py-2 rounded">Configure</button>
        {complianceResult && <div className="mt-2 text-green-700">Success</div>}
      </div>
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Run Compliance Check</h2>
        <select value={complianceScope} onChange={e => setComplianceScope(e.target.value)} className="border p-2 rounded mr-2">
          <option value="asset">Asset</option>
          <option value="period">Period</option>
        </select>
        <button onClick={handleComplianceCheck} className="bg-blue-600 text-white px-4 py-2 rounded">Check</button>
        {complianceCheck && <div className="mt-2 text-green-700">No issues</div>}
      </div>
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Backup & Data Governance</h2>
        <button onClick={handleBackupNow} className="bg-blue-600 text-white px-4 py-2 rounded mr-2">Backup Now</button>
        <button onClick={handleScheduleBackup} className="bg-blue-600 text-white px-4 py-2 rounded mr-2">Schedule Backup</button>
        <button onClick={handleExport} className="bg-blue-600 text-white px-4 py-2 rounded mr-2">Export Data</button>
        <button onClick={handlePurge} className="bg-red-600 text-white px-4 py-2 rounded">Purge Data</button>
        {backupMsg && <div className="mt-2 text-green-700">{backupMsg}</div>}
        {exportMsg && <div className="mt-2 text-green-700">{exportMsg}</div>}
        {purgeMsg && <div className="mt-2 text-green-700">{purgeMsg}</div>}
      </div>
    </div>
  );
};

export default Security;
