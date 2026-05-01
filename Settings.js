// filepath: src/components/Settings.js
import React, { useState } from 'react';

const Settings = () => {
  const [settings, setSettings] = useState({
    organizationName: 'Indian Army Ration Division',
    headquarters: 'Army Headquarters, New Delhi',
    contactEmail: 'ration@indianarmy.nic.in',
    contactPhone: '+91-11-23017761',
    lowStockThreshold: 20,
    currency: 'INR',
    dateFormat: 'DD-MM-YYYY',
    autoBackup: true,
    emailNotifications: true,
    smsNotifications: false,
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === 'checkbox' ? checked : value
    });
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="settings">
      <div className="page-header">
        <h2>⚙️ Application Settings</h2>
      </div>

      <div className="settings-grid">
        <div className="settings-section">
          <h3>🏢 Organization Details</h3>
          <div className="settings-card">
            <div className="form-group">
              <label>Organization Name</label>
              <input
                type="text"
                name="organizationName"
                value={settings.organizationName}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Headquarters</label>
              <input
                type="text"
                name="headquarters"
                value={settings.headquarters}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Contact Email</label>
              <input
                type="email"
                name="contactEmail"
                value={settings.contactEmail}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Contact Phone</label>
              <input
                type="tel"
                name="contactPhone"
                value={settings.contactPhone}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3>📊 Inventory Settings</h3>
          <div className="settings-card">
            <div className="form-group">
              <label>Low Stock Threshold (%)</label>
              <input
                type="number"
                name="lowStockThreshold"
                value={settings.lowStockThreshold}
                onChange={handleChange}
                min="0"
                max="100"
              />
            </div>
            <div className="form-group">
              <label>Currency</label>
              <select name="currency" value={settings.currency} onChange={handleChange}>
                <option value="INR">INR (Indian Rupee)</option>
                <option value="USD">USD (US Dollar)</option>
                <option value="EUR">EUR (Euro)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Date Format</label>
              <select name="dateFormat" value={settings.dateFormat} onChange={handleChange}>
                <option value="DD-MM-YYYY">DD-MM-YYYY</option>
                <option value="MM-DD-YYYY">MM-DD-YYYY</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              </select>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3>🔔 Notification Settings</h3>
          <div className="settings-card">
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="autoBackup"
                  checked={settings.autoBackup}
                  onChange={handleChange}
                />
                <span>Enable Automatic Backup</span>
              </label>
            </div>
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="emailNotifications"
                  checked={settings.emailNotifications}
                  onChange={handleChange}
                />
                <span>Email Notifications</span>
              </label>
            </div>
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="smsNotifications"
                  checked={settings.smsNotifications}
                  onChange={handleChange}
                />
                <span>SMS Notifications</span>
              </label>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3>🔐 Security Settings</h3>
          <div className="settings-card">
            <div className="form-group">
              <label>Session Timeout (minutes)</label>
              <input type="number" defaultValue="30" min="5" max="120" />
            </div>
            <div className="form-group checkbox-group">
              <label>
                <input type="checkbox" defaultChecked />
                <span>Force Password Change Every 90 Days</span>
              </label>
            </div>
            <div className="form-group checkbox-group">
              <label>
                <input type="checkbox" defaultChecked />
                <span>Enable Two-Factor Authentication</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="settings-actions">
        <button className="btn-primary" onClick={handleSave}>
          💾 Save Settings
        </button>
        <button className="btn-secondary" onClick={() => window.location.reload()}>
          ↺ Reset to Defaults
        </button>
        {saved && <span className="save-success">✓ Settings saved successfully!</span>}
      </div>
    </div>
  );
};

export default Settings;