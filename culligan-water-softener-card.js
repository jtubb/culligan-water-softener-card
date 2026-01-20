/**
 * Culligan Water Softener Card
 * ISA-101 compliant Lovelace card for Home Assistant
 *
 * Displays water softener status, salt level, flow rate, and controls
 */

class CulliganWaterSoftenerCard extends HTMLElement {

  // ISA-101 Color Standards
  static get ISA_COLORS() {
    return {
      normal: '#808080',      // Gray - Normal operation
      abnormal: '#0088cc',    // Blue - Abnormal but acceptable
      warning: '#cc8800',     // Amber - Requires attention
      alarm: '#cc0000',       // Red - Immediate action needed
      background: '#d4d4d4',
      panelBg: '#e8e8e8',
      darkBg: '#b8b8b8',
      border: '#999999',
      text: '#1a1a1a',
      textDim: '#666666',
      white: '#ffffff'
    };
  }

  static get styles() {
    const c = CulliganWaterSoftenerCard.ISA_COLORS;
    return `
      :host {
        --isa-normal: ${c.normal};
        --isa-abnormal: ${c.abnormal};
        --isa-warning: ${c.warning};
        --isa-alarm: ${c.alarm};
      }

      .card-container {
        background: ${c.background};
        border: 1px solid ${c.border};
        border-radius: 4px;
        font-family: 'Segoe UI', Arial, sans-serif;
        color: ${c.text};
        overflow: hidden;
      }

      /* Header */
      .header {
        background: ${c.darkBg};
        padding: 12px 16px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid ${c.border};
      }

      .title {
        font-size: 14px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: ${c.text};
      }

      .status-badge {
        padding: 4px 10px;
        border-radius: 3px;
        font-size: 11px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: ${c.white};
      }

      .status-normal { background: var(--isa-normal); }
      .status-abnormal { background: var(--isa-abnormal); }
      .status-warning { background: var(--isa-warning); }
      .status-alarm {
        background: var(--isa-alarm);
        animation: alarm-flash 1s infinite;
      }

      @keyframes alarm-flash {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.6; }
      }

      /* Content */
      .content {
        padding: 12px 16px;
      }

      /* Primary Display - Salt Level */
      .primary-display {
        background: ${c.panelBg};
        border: 1px solid ${c.border};
        border-radius: 3px;
        padding: 12px;
        margin-bottom: 12px;
      }

      .primary-label {
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: ${c.textDim};
        margin-bottom: 6px;
      }

      .primary-value-row {
        display: flex;
        align-items: baseline;
        gap: 4px;
        margin-bottom: 8px;
      }

      .primary-value {
        font-size: 32px;
        font-weight: 700;
        line-height: 1;
      }

      .primary-unit {
        font-size: 14px;
        color: ${c.textDim};
      }

      .primary-secondary {
        font-size: 12px;
        color: ${c.textDim};
      }

      /* Progress Bar */
      .progress-container {
        background: ${c.darkBg};
        border-radius: 2px;
        height: 20px;
        position: relative;
        overflow: hidden;
        margin-top: 8px;
      }

      .progress-bar {
        height: 100%;
        transition: width 0.5s ease, background-color 0.3s ease;
      }

      .progress-text {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 11px;
        font-weight: 600;
        color: ${c.text};
        text-shadow: 0 0 3px ${c.white};
      }

      /* Stats Grid */
      .stats-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 8px;
        margin-bottom: 12px;
      }

      .stat-card {
        background: ${c.panelBg};
        border: 1px solid ${c.border};
        border-radius: 3px;
        padding: 10px;
      }

      .stat-label {
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: ${c.textDim};
        margin-bottom: 4px;
      }

      .stat-value-row {
        display: flex;
        align-items: baseline;
        gap: 3px;
      }

      .stat-value {
        font-size: 18px;
        font-weight: 700;
      }

      .stat-unit {
        font-size: 11px;
        color: ${c.textDim};
      }

      /* Flow Indicator */
      .flow-indicator {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .flow-icon {
        width: 24px;
        height: 24px;
        fill: var(--isa-normal);
      }

      .flow-icon.active {
        fill: var(--isa-abnormal);
        animation: flow-pulse 1s infinite;
      }

      @keyframes flow-pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
      }

      /* Status Row */
      .status-row {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
        margin-bottom: 12px;
      }

      .status-item {
        background: ${c.panelBg};
        border: 1px solid ${c.border};
        border-radius: 3px;
        padding: 8px;
        text-align: center;
      }

      .status-item-label {
        font-size: 9px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: ${c.textDim};
        margin-bottom: 4px;
      }

      .status-item-value {
        font-size: 12px;
        font-weight: 600;
      }

      /* Controls */
      .controls {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }

      .control-btn {
        flex: 1;
        min-width: 100px;
        padding: 10px 12px;
        border: 1px solid ${c.border};
        border-radius: 3px;
        font-size: 11px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        cursor: pointer;
        transition: all 0.2s ease;
        color: ${c.white};
      }

      .control-btn:hover {
        filter: brightness(1.1);
      }

      .control-btn:active {
        filter: brightness(0.9);
      }

      .btn-regen {
        background: var(--isa-abnormal);
      }

      .btn-sync {
        background: var(--isa-normal);
      }

      .btn-regen-now {
        background: var(--isa-warning);
      }

      /* Clickable elements */
      .clickable {
        cursor: pointer;
        transition: filter 0.2s ease;
      }

      .clickable:hover {
        filter: brightness(0.95);
      }

      .clickable:active {
        filter: brightness(0.9);
      }

      /* Footer */
      .footer {
        background: ${c.darkBg};
        padding: 8px 16px;
        border-top: 1px solid ${c.border};
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 10px;
        color: ${c.textDim};
      }

      .footer-item {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      /* Battery indicator */
      .battery-container {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .battery-icon {
        width: 20px;
        height: 10px;
        border: 1px solid ${c.textDim};
        border-radius: 2px;
        position: relative;
        display: flex;
        align-items: center;
        padding: 1px;
      }

      .battery-icon::after {
        content: '';
        position: absolute;
        right: -3px;
        width: 2px;
        height: 5px;
        background: ${c.textDim};
        border-radius: 0 1px 1px 0;
      }

      .battery-fill {
        height: 100%;
        border-radius: 1px;
        transition: width 0.3s ease;
      }

      /* Unavailable state */
      .unavailable {
        opacity: 0.5;
        font-style: italic;
      }
    `;
  }

  set hass(hass) {
    this._hass = hass;
    this.updateContent();
  }

  setConfig(config) {
    if (!config.entity_prefix) {
      throw new Error('You need to define entity_prefix');
    }

    this._config = {
      entity_prefix: config.entity_prefix,
      title: config.title || 'Water Softener',
      salt_warning: config.salt_warning || 30,
      salt_alarm: config.salt_alarm || 15,
      capacity_warning: config.capacity_warning || 25,
      capacity_alarm: config.capacity_alarm || 10,
      show_controls: config.show_controls !== false,
      ...config
    };

    this.render();
  }

  render() {
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' });
    }

    this.shadowRoot.innerHTML = `
      <style>${CulliganWaterSoftenerCard.styles}</style>
      <div class="card-container">
        <div class="header">
          <span class="title">${this._config.title}</span>
          <span class="status-badge status-normal" id="main-status">--</span>
        </div>
        <div class="content">
          <!-- Salt Level Primary Display -->
          <div class="primary-display clickable" data-entity="salt_level" id="salt-display">
            <div class="primary-label">Salt Level</div>
            <div class="primary-value-row">
              <span class="primary-value" id="salt-value">--</span>
              <span class="primary-unit">lbs</span>
            </div>
            <div class="primary-secondary" id="salt-secondary">-- / -- lbs capacity</div>
            <div class="progress-container">
              <div class="progress-bar" id="salt-bar" style="width: 0%; background: var(--isa-normal);"></div>
              <span class="progress-text" id="salt-percent">--%</span>
            </div>
          </div>

          <!-- Stats Grid -->
          <div class="stats-grid">
            <div class="stat-card clickable" data-entity="current_flow">
              <div class="stat-label">Current Flow</div>
              <div class="flow-indicator">
                <svg class="flow-icon" id="flow-icon" viewBox="0 0 24 24">
                  <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6M12,8A4,4 0 0,0 8,12A4,4 0 0,0 12,16A4,4 0 0,0 16,12A4,4 0 0,0 12,8Z"/>
                </svg>
                <div class="stat-value-row">
                  <span class="stat-value" id="flow-value">--</span>
                  <span class="stat-unit">GPM</span>
                </div>
              </div>
            </div>
            <div class="stat-card clickable" data-entity="soft_water_remaining">
              <div class="stat-label">Soft Water Remaining</div>
              <div class="stat-value-row">
                <span class="stat-value" id="capacity-value">--</span>
                <span class="stat-unit">gal</span>
              </div>
            </div>
            <div class="stat-card clickable" data-entity="water_usage_today">
              <div class="stat-label">Usage Today</div>
              <div class="stat-value-row">
                <span class="stat-value" id="usage-value">--</span>
                <span class="stat-unit">gal</span>
              </div>
            </div>
            <div class="stat-card clickable" data-entity="days_until_regeneration">
              <div class="stat-label">Days Until Regen</div>
              <div class="stat-value-row">
                <span class="stat-value" id="regen-days-value">--</span>
                <span class="stat-unit">days</span>
              </div>
            </div>
          </div>

          <!-- Status Row -->
          <div class="status-row">
            <div class="status-item clickable" data-entity="water_hardness">
              <div class="status-item-label">Hardness</div>
              <div class="status-item-value" id="hardness-value">-- GPG</div>
            </div>
            <div class="status-item clickable" data-entity="regeneration_time" data-type="text">
              <div class="status-item-label">Regen Time</div>
              <div class="status-item-value" id="regen-time-value">--</div>
            </div>
            <div class="status-item clickable" data-entity="total_regenerations">
              <div class="status-item-label">Total Regens</div>
              <div class="status-item-value" id="total-regens-value">--</div>
            </div>
          </div>

          <!-- Controls -->
          <div class="controls" id="controls" style="display: ${this._config.show_controls ? 'flex' : 'none'}">
            <button class="control-btn btn-regen" id="btn-regen-next">Regen Next</button>
            <button class="control-btn btn-regen-now" id="btn-regen-now">Regen Now</button>
            <button class="control-btn btn-sync" id="btn-sync-time">Sync Time</button>
          </div>
        </div>
        <div class="footer">
          <div class="footer-item clickable" data-entity="firmware_version" data-type="text">
            <span id="firmware-value">--</span>
          </div>
          <div class="footer-item clickable" data-entity="device_time" data-type="text">
            <span id="device-time-value">--</span>
          </div>
          <div class="footer-item battery-container clickable" data-entity="battery">
            <div class="battery-icon">
              <div class="battery-fill" id="battery-fill" style="width: 100%; background: var(--isa-normal);"></div>
            </div>
            <span id="battery-value">--%</span>
          </div>
        </div>
      </div>
    `;

    this.addEventListeners();
  }

  addEventListeners() {
    // Control buttons
    const btnRegenNext = this.shadowRoot.getElementById('btn-regen-next');
    const btnRegenNow = this.shadowRoot.getElementById('btn-regen-now');
    const btnSyncTime = this.shadowRoot.getElementById('btn-sync-time');

    if (btnRegenNext) {
      btnRegenNext.addEventListener('click', () => this.callService('button', 'press', 'regenerate_next'));
    }
    if (btnRegenNow) {
      btnRegenNow.addEventListener('click', () => this.callService('button', 'press', 'regenerate_now'));
    }
    if (btnSyncTime) {
      btnSyncTime.addEventListener('click', () => this.callService('button', 'press', 'sync_time'));
    }

    // Clickable elements for history view
    const clickables = this.shadowRoot.querySelectorAll('.clickable[data-entity]');
    clickables.forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const entitySuffix = el.dataset.entity;
        const entityType = el.dataset.type === 'text' ? 'sensor' : 'sensor';
        this.showMoreInfo(entityType, entitySuffix);
      });
    });
  }

  showMoreInfo(domain, entitySuffix) {
    const entityId = `${domain}.${this._config.entity_prefix}_${entitySuffix}`;

    // Fire the hass-more-info event to open the entity's history dialog
    const event = new CustomEvent('hass-more-info', {
      detail: { entityId },
      bubbles: true,
      composed: true
    });
    this.dispatchEvent(event);
  }

  callService(domain, service, entitySuffix) {
    const entityId = `${domain}.${this._config.entity_prefix}_${entitySuffix}`;
    this._hass.callService(domain, service, { entity_id: entityId });
  }

  getEntityState(suffix, defaultValue = null) {
    const entityId = `sensor.${this._config.entity_prefix}_${suffix}`;
    const state = this._hass.states[entityId];
    if (!state || state.state === 'unavailable' || state.state === 'unknown') {
      return defaultValue;
    }
    return state.state;
  }

  getBinaryState(suffix) {
    const entityId = `binary_sensor.${this._config.entity_prefix}_${suffix}`;
    const state = this._hass.states[entityId];
    if (!state || state.state === 'unavailable' || state.state === 'unknown') {
      return null;
    }
    return state.state === 'on';
  }

  getTextState(suffix, defaultValue = '--') {
    const entityId = `sensor.${this._config.entity_prefix}_${suffix}`;
    const state = this._hass.states[entityId];
    if (!state || state.state === 'unavailable' || state.state === 'unknown') {
      return defaultValue;
    }
    return state.state;
  }

  getSaltLevel(percent) {
    if (percent === null) return 0;
    if (percent <= this._config.salt_alarm) return 3;  // Alarm
    if (percent <= this._config.salt_warning) return 2; // Warning
    return 0; // Normal
  }

  getCapacityLevel(remaining) {
    // This would need total capacity to calculate percentage
    // For now, use absolute thresholds
    if (remaining === null) return 0;
    if (remaining <= this._config.capacity_alarm) return 3;
    if (remaining <= this._config.capacity_warning) return 2;
    return 0;
  }

  getLevelColor(level) {
    const colors = CulliganWaterSoftenerCard.ISA_COLORS;
    switch (level) {
      case 3: return colors.alarm;
      case 2: return colors.warning;
      case 1: return colors.abnormal;
      default: return colors.normal;
    }
  }

  getLevelClass(level) {
    switch (level) {
      case 3: return 'status-alarm';
      case 2: return 'status-warning';
      case 1: return 'status-abnormal';
      default: return 'status-normal';
    }
  }

  updateContent() {
    if (!this._hass || !this._config || !this.shadowRoot) return;

    // Get sensor values
    // Entity names match ESPHome config: "${friendly_name} Sensor Name" -> entity_prefix_sensor_name
    const saltLevel = parseFloat(this.getEntityState('salt_level', 0));           // brine_level sensor
    const saltPercent = parseFloat(this.getEntityState('salt_level_percent', 0)); // brine_salt_percent sensor
    const saltCapacity = parseFloat(this.getEntityState('brine_tank_capacity', 0));
    const currentFlow = parseFloat(this.getEntityState('current_flow', 0));
    const softWaterRemaining = parseFloat(this.getEntityState('soft_water_remaining', 0));
    const usageToday = parseFloat(this.getEntityState('water_usage_today', 0));
    const daysUntilRegen = parseFloat(this.getEntityState('days_until_regeneration', 0)); // days_until_regen sensor
    const hardness = parseFloat(this.getEntityState('water_hardness', 0));
    const totalRegens = parseFloat(this.getEntityState('total_regenerations', 0));
    const batteryLevel = parseFloat(this.getEntityState('battery', 0));           // battery_level sensor

    // Text sensors
    const regenTime = this.getTextState('regeneration_time', '--');               // regen_time sensor
    const firmware = this.getTextState('firmware_version', '--');
    const deviceTime = this.getTextState('device_time', '--');

    // Binary sensors
    const isRegenerating = this.getBinaryState('regenerating');
    const isBypass = this.getBinaryState('bypass_active');

    // Determine main status
    let mainStatus = 'Ready';
    let mainStatusClass = 'status-normal';

    if (isRegenerating) {
      mainStatus = 'Regenerating';
      mainStatusClass = 'status-abnormal';
    } else if (isBypass) {
      mainStatus = 'Bypass';
      mainStatusClass = 'status-warning';
    } else if (saltPercent <= this._config.salt_alarm) {
      mainStatus = 'Low Salt';
      mainStatusClass = 'status-alarm';
    } else if (saltPercent <= this._config.salt_warning) {
      mainStatus = 'Salt Warning';
      mainStatusClass = 'status-warning';
    }

    // Update main status
    const statusBadge = this.shadowRoot.getElementById('main-status');
    statusBadge.textContent = mainStatus;
    statusBadge.className = `status-badge ${mainStatusClass}`;

    // Update salt level
    const saltLevelEl = this.shadowRoot.getElementById('salt-value');
    saltLevelEl.textContent = isNaN(saltLevel) ? '--' : saltLevel.toFixed(0);

    const saltSecondary = this.shadowRoot.getElementById('salt-secondary');
    saltSecondary.textContent = `${saltPercent.toFixed(0)}% / ${saltCapacity.toFixed(0)} lbs capacity`;

    const saltBar = this.shadowRoot.getElementById('salt-bar');
    const saltPercentDisplay = Math.min(100, Math.max(0, saltPercent));
    saltBar.style.width = `${saltPercentDisplay}%`;
    saltBar.style.background = this.getLevelColor(this.getSaltLevel(saltPercent));

    const saltPercentEl = this.shadowRoot.getElementById('salt-percent');
    saltPercentEl.textContent = `${saltPercent.toFixed(0)}%`;

    // Update flow
    const flowValue = this.shadowRoot.getElementById('flow-value');
    flowValue.textContent = isNaN(currentFlow) ? '--' : currentFlow.toFixed(2);

    const flowIcon = this.shadowRoot.getElementById('flow-icon');
    if (currentFlow > 0) {
      flowIcon.classList.add('active');
    } else {
      flowIcon.classList.remove('active');
    }

    // Update other stats
    this.shadowRoot.getElementById('capacity-value').textContent =
      isNaN(softWaterRemaining) ? '--' : softWaterRemaining.toFixed(0);
    this.shadowRoot.getElementById('usage-value').textContent =
      isNaN(usageToday) ? '--' : usageToday.toFixed(0);
    this.shadowRoot.getElementById('regen-days-value').textContent =
      isNaN(daysUntilRegen) ? '--' : daysUntilRegen.toFixed(0);

    // Update status row
    this.shadowRoot.getElementById('hardness-value').textContent =
      isNaN(hardness) ? '-- GPG' : `${hardness.toFixed(0)} GPG`;
    this.shadowRoot.getElementById('regen-time-value').textContent = regenTime;
    this.shadowRoot.getElementById('total-regens-value').textContent =
      isNaN(totalRegens) ? '--' : totalRegens.toFixed(0);

    // Update footer
    this.shadowRoot.getElementById('firmware-value').textContent = firmware;
    this.shadowRoot.getElementById('device-time-value').textContent = deviceTime;
    this.shadowRoot.getElementById('battery-value').textContent =
      isNaN(batteryLevel) ? '--%' : `${batteryLevel.toFixed(0)}%`;

    const batteryFill = this.shadowRoot.getElementById('battery-fill');
    batteryFill.style.width = `${Math.min(100, Math.max(0, batteryLevel))}%`;
    let batteryColor = CulliganWaterSoftenerCard.ISA_COLORS.normal;
    if (batteryLevel <= 25) batteryColor = CulliganWaterSoftenerCard.ISA_COLORS.alarm;
    else if (batteryLevel <= 50) batteryColor = CulliganWaterSoftenerCard.ISA_COLORS.warning;
    batteryFill.style.background = batteryColor;
  }

  getCardSize() {
    return 6;
  }

  static getConfigElement() {
    return document.createElement('culligan-water-softener-card-editor');
  }

  static getStubConfig() {
    return {
      entity_prefix: 'water_softener',
      title: 'Water Softener',
      salt_warning: 30,
      salt_alarm: 15,
      show_controls: true
    };
  }
}

// Card Editor
class CulliganWaterSoftenerCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this.render();
  }

  render() {
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' });
    }

    this.shadowRoot.innerHTML = `
      <style>
        .form-group {
          margin-bottom: 16px;
        }
        label {
          display: block;
          margin-bottom: 4px;
          font-weight: 500;
        }
        input, select {
          width: 100%;
          padding: 8px;
          border: 1px solid #ccc;
          border-radius: 4px;
          box-sizing: border-box;
        }
        .checkbox-group {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .checkbox-group input {
          width: auto;
        }
      </style>
      <div class="form-group">
        <label>Entity Prefix</label>
        <input type="text" id="entity_prefix" value="${this._config.entity_prefix || ''}" placeholder="water_softener">
      </div>
      <div class="form-group">
        <label>Title</label>
        <input type="text" id="title" value="${this._config.title || 'Water Softener'}">
      </div>
      <div class="form-group">
        <label>Salt Warning Threshold (%)</label>
        <input type="number" id="salt_warning" value="${this._config.salt_warning || 30}" min="0" max="100">
      </div>
      <div class="form-group">
        <label>Salt Alarm Threshold (%)</label>
        <input type="number" id="salt_alarm" value="${this._config.salt_alarm || 15}" min="0" max="100">
      </div>
      <div class="form-group checkbox-group">
        <input type="checkbox" id="show_controls" ${this._config.show_controls !== false ? 'checked' : ''}>
        <label for="show_controls">Show Control Buttons</label>
      </div>
    `;

    this.shadowRoot.querySelectorAll('input').forEach(input => {
      input.addEventListener('change', () => this._valueChanged());
    });
  }

  _valueChanged() {
    const config = {
      ...this._config,
      entity_prefix: this.shadowRoot.getElementById('entity_prefix').value,
      title: this.shadowRoot.getElementById('title').value,
      salt_warning: parseInt(this.shadowRoot.getElementById('salt_warning').value),
      salt_alarm: parseInt(this.shadowRoot.getElementById('salt_alarm').value),
      show_controls: this.shadowRoot.getElementById('show_controls').checked
    };

    const event = new CustomEvent('config-changed', {
      detail: { config },
      bubbles: true,
      composed: true
    });
    this.dispatchEvent(event);
  }
}

// Register the card
customElements.define('culligan-water-softener-card', CulliganWaterSoftenerCard);
customElements.define('culligan-water-softener-card-editor', CulliganWaterSoftenerCardEditor);

// Register with Home Assistant
window.customCards = window.customCards || [];
window.customCards.push({
  type: 'culligan-water-softener-card',
  name: 'Culligan Water Softener Card',
  description: 'ISA-101 compliant card for Culligan water softeners',
  preview: true,
  documentationURL: 'https://github.com/jtubb/esphome-culligan-water-softener'
});

console.info(
  '%c CULLIGAN-WATER-SOFTENER-CARD %c v1.0.0 ',
  'color: white; background: #0088cc; font-weight: bold;',
  'color: #0088cc; background: white; font-weight: bold;'
);
