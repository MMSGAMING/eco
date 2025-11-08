// Application State Management
const AppState = {
  currentPage: 'dashboard',
  theme: 'light',
  devices: [
    { id: 1, name: 'HVAC System', category: 'Climate Control', status: 'active', powerConsumption: 3500, costPerHour: 1.25 },
    { id: 2, name: 'Smart Thermostat', category: 'Climate Control', status: 'active', powerConsumption: 0.5, costPerHour: 0.02 },
    { id: 3, name: 'LED Lighting System', category: 'Lighting', status: 'active', powerConsumption: 250, costPerHour: 0.09 },
    { id: 4, name: 'Water Heater', category: 'Appliances', status: 'inactive', powerConsumption: 0, costPerHour: 0 },
    { id: 5, name: 'Refrigerator', category: 'Kitchen', status: 'active', powerConsumption: 150, costPerHour: 0.05 },
    { id: 6, name: 'Washing Machine', category: 'Appliances', status: 'inactive', powerConsumption: 0, costPerHour: 0 },
    { id: 7, name: 'Electric Vehicle Charger', category: 'Transportation', status: 'active', powerConsumption: 1200, costPerHour: 0.43 },
    { id: 8, name: 'Server Room', category: 'IT', status: 'active', powerConsumption: 800, costPerHour: 0.29 },
    { id: 9, name: 'Pool Pump', category: 'Outdoor', status: 'inactive', powerConsumption: 0, costPerHour: 0 },
    { id: 10, name: 'EV Smart Charger', category: 'EV Charging', status: 'active', powerConsumption: 600, costPerHour: 0.21 }
  ],
  realTimeData: {
    currentPower: 6535,
    currentCost: 2.33,
    dailyUsage: 156.4,
    estimatedMonthlyCost: 187.50,
    carbonFootprint: 62.5,
    savingsPotential: 18.5
  },
  alerts: [
    { id: 1, timestamp: '2025-11-07T22:28:15Z', severity: 'high', title: 'HVAC Anomaly Detected', description: 'HVAC power consumption 15% above predicted range', acknowledged: false },
    { id: 2, timestamp: '2025-11-07T22:15:30Z', severity: 'medium', title: 'Unusual Lighting Pattern', description: 'Lights on during low occupancy hours', acknowledged: false },
    { id: 3, timestamp: '2025-11-07T22:00:00Z', severity: 'low', title: 'EV Charger Status', description: 'Charger will complete in 45 minutes', acknowledged: true },
    { id: 4, timestamp: '2025-11-07T21:45:00Z', severity: 'medium', title: 'Peak Hour Warning', description: 'Energy consumption approaching peak pricing time', acknowledged: false },
    { id: 5, timestamp: '2025-11-07T21:30:00Z', severity: 'low', title: 'Device Idle Time', description: 'Water heater idle for more than 2 hours', acknowledged: true }
  ],
  predictions: {
    forecast: [
      { date: '2025-11-07', predicted: 145.6, confidence: 95 },
      { date: '2025-11-08', predicted: 152.3, confidence: 92 },
      { date: '2025-11-09', predicted: 148.9, confidence: 89 },
      { date: '2025-11-10', predicted: 158.7, confidence: 87 },
      { date: '2025-11-11', predicted: 162.4, confidence: 85 },
      { date: '2025-11-12', predicted: 155.2, confidence: 88 },
      { date: '2025-11-13', predicted: 149.8, confidence: 90 }
    ],
    recommendations: [
      { title: 'Optimize HVAC Schedule', savings: 12.5, difficulty: 'Easy' },
      { title: 'Install Motion Sensors', savings: 18.3, difficulty: 'Medium' },
      { title: 'Upgrade to Smart Lighting', savings: 22.5, difficulty: 'Medium' },
      { title: 'Add Insulation', savings: 35.0, difficulty: 'Hard' }
    ]
  },
  historicalData: [
    { day: 'Nov 1', consumption: 142.5 },
    { day: 'Nov 2', consumption: 148.2 },
    { day: 'Nov 3', consumption: 151.3 },
    { day: 'Nov 4', consumption: 145.7 },
    { day: 'Nov 5', consumption: 155.8 },
    { day: 'Nov 6', consumption: 149.3 },
    { day: 'Nov 7', consumption: 156.4 }
  ]
};

// Charts Storage
const charts = {};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initThemeToggle();
  initDashboard();
  initDevicesPage();
  initPredictionsPage();
  initAlertsPage();
  initCustomCursor();
  startRealTimeUpdates();
});

// Navigation
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('data-page');
      navigateToPage(page);
    });
  });
  
  // Handle alert page links
  document.querySelectorAll('[data-page="alerts"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateToPage('alerts');
    });
  });
}

function navigateToPage(page) {
  // Update navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-page') === page) {
      link.classList.add('active');
    }
  });
  
  // Update pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const targetPage = document.getElementById(`${page}Page`);
  if (targetPage) {
    targetPage.classList.add('active');
    AppState.currentPage = page;
    
    // Initialize page-specific content
    if (page === 'analytics') initAnalyticsPage();
    if (page === 'devices') renderDevices();
    if (page === 'predictions') renderPredictions();
    if (page === 'alerts') renderAlerts();
  }
}

// Theme Toggle
function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  
  themeToggle.addEventListener('click', () => {
    AppState.theme = AppState.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', AppState.theme);
    themeIcon.textContent = AppState.theme === 'light' ? '🌙' : '☀️';
    showToast(`Switched to ${AppState.theme} mode`);
  });
}

// Dashboard Initialization
function initDashboard() {
  createPowerGauge();
  createCostPieChart();
  createHourlyChart();
  renderTopDevices();
  renderRecentAlerts();
  updateDashboardStats();
}

// Power Gauge Chart
function createPowerGauge() {
  const ctx = document.getElementById('powerGauge');
  if (!ctx) return;
  
  const data = {
    datasets: [{
      data: [AppState.realTimeData.currentPower, 5000 - AppState.realTimeData.currentPower],
      backgroundColor: ['#0FA3B1', '#E5E7EB'],
      borderWidth: 0,
      circumference: 180,
      rotation: 270
    }]
  };
  
  charts.powerGauge = new Chart(ctx, {
    type: 'doughnut',
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: true,
      cutout: '75%',
      plugins: {
        legend: { display: false },
        tooltip: { enabled: false }
      }
    }
  });
}

// Cost Pie Chart
function createCostPieChart() {
  const ctx = document.getElementById('costPieChart');
  if (!ctx) return;
  
  charts.costPie = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['HVAC', 'Lighting', 'Appliances', 'Other'],
      datasets: [{
        data: [55, 15, 20, 10],
        backgroundColor: ['#0FA3B1', '#FFC185', '#B4413C', '#ECEBD5']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { padding: 15, font: { size: 12 } }
        }
      }
    }
  });
}

// Hourly Chart
function createHourlyChart() {
  const ctx = document.getElementById('hourlyChart');
  if (!ctx) return;
  
  const hours = Array.from({length: 24}, (_, i) => `${i}:00`);
  const data = hours.map(() => Math.random() * 8 + 4);
  
  charts.hourly = new Chart(ctx, {
    type: 'line',
    data: {
      labels: hours,
      datasets: [{
        label: 'Power (kW)',
        data: data,
        borderColor: '#0FA3B1',
        backgroundColor: 'rgba(15, 163, 177, 0.1)',
        fill: true,
        tension: 0.4,
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(0, 0, 0, 0.05)' }
        },
        x: {
          grid: { display: false }
        }
      }
    }
  });
}

// Render Top Devices
function renderTopDevices() {
  const container = document.getElementById('topDevicesList');
  if (!container) return;
  
  const activeDevices = AppState.devices
    .filter(d => d.status === 'active')
    .sort((a, b) => b.powerConsumption - a.powerConsumption)
    .slice(0, 5);
  
  container.innerHTML = activeDevices.map(device => `
    <div class="device-item">
      <div class="device-info">
        <div class="device-name">${device.name}</div>
        <div class="device-power">${device.category}</div>
      </div>
      <div class="device-value">${device.powerConsumption}W</div>
    </div>
  `).join('');
}

// Render Recent Alerts
function renderRecentAlerts() {
  const container = document.getElementById('recentAlertsList');
  if (!container) return;
  
  const recentAlerts = AppState.alerts
    .filter(a => !a.acknowledged)
    .slice(0, 3);
  
  container.innerHTML = recentAlerts.map(alert => `
    <div class="alert-item ${alert.severity}">
      <div class="alert-header">
        <span class="alert-title">${alert.title}</span>
        <span class="alert-time">${formatTime(alert.timestamp)}</span>
      </div>
      <div class="alert-description">${alert.description}</div>
    </div>
  `).join('');
  
  // Update notification badge
  const badge = document.getElementById('notificationBadge');
  if (badge) {
    badge.textContent = recentAlerts.length;
  }
}

// Update Dashboard Stats
function updateDashboardStats() {
  const elements = {
    todayUsage: document.getElementById('todayUsage'),
    monthlyCost: document.getElementById('monthlyCost'),
    carbonFootprint: document.getElementById('carbonFootprint'),
    savingsPotential: document.getElementById('savingsPotential'),
    currentPower: document.getElementById('currentPower'),
    currentCost: document.getElementById('currentCost')
  };
  
  if (elements.todayUsage) elements.todayUsage.textContent = `${AppState.realTimeData.dailyUsage} kWh`;
  if (elements.monthlyCost) elements.monthlyCost.textContent = `$${AppState.realTimeData.estimatedMonthlyCost}`;
  if (elements.carbonFootprint) elements.carbonFootprint.textContent = `${AppState.realTimeData.carbonFootprint} kg`;
  if (elements.savingsPotential) elements.savingsPotential.textContent = `${AppState.realTimeData.savingsPotential}%`;
  if (elements.currentPower) elements.currentPower.textContent = AppState.realTimeData.currentPower;
  if (elements.currentCost) elements.currentCost.textContent = `$${AppState.realTimeData.currentCost}`;
}

// Analytics Page
function initAnalyticsPage() {
  createHistoricalChart();
  createPredictionComparisonChart();
}

function createHistoricalChart() {
  const ctx = document.getElementById('historicalChart');
  if (!ctx || charts.historical) return;
  
  charts.historical = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: AppState.historicalData.map(d => d.day),
      datasets: [{
        label: 'Energy Consumption (kWh)',
        data: AppState.historicalData.map(d => d.consumption),
        backgroundColor: '#0FA3B1',
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(0, 0, 0, 0.05)' }
        },
        x: {
          grid: { display: false }
        }
      }
    }
  });
}

function createPredictionComparisonChart() {
  const ctx = document.getElementById('predictionComparisonChart');
  if (!ctx || charts.predictionComparison) return;
  
  charts.predictionComparison = new Chart(ctx, {
    type: 'line',
    data: {
      labels: AppState.historicalData.map(d => d.day),
      datasets: [
        {
          label: 'Actual',
          data: AppState.historicalData.map(d => d.consumption),
          borderColor: '#0FA3B1',
          backgroundColor: 'rgba(15, 163, 177, 0.1)',
          tension: 0.4
        },
        {
          label: 'Predicted',
          data: AppState.historicalData.map(d => d.consumption + (Math.random() * 10 - 5)),
          borderColor: '#FFC185',
          backgroundColor: 'rgba(255, 193, 133, 0.1)',
          borderDash: [5, 5],
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { padding: 15, font: { size: 12 } }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(0, 0, 0, 0.05)' }
        },
        x: {
          grid: { display: false }
        }
      }
    }
  });
}

// Devices Page
function initDevicesPage() {
  renderDevices();
  initDeviceSearch();
  initCategoryFilter();
}

function renderDevices() {
  const container = document.getElementById('devicesGrid');
  if (!container) return;
  
  container.innerHTML = AppState.devices.map(device => `
    <div class="device-card">
      <div class="device-card-header">
        <div class="device-status ${device.status}"></div>
        <label class="toggle">
          <input type="checkbox" ${device.status === 'active' ? 'checked' : ''} 
                 onchange="toggleDevice(${device.id})">
          <span class="toggle-slider"></span>
        </label>
      </div>
      <div class="device-card-body">
        <div class="device-category">${device.category}</div>
        <div class="device-name">${device.name}</div>
      </div>
      <div class="device-card-footer">
        <div class="device-consumption">
          <strong>${device.powerConsumption}W</strong>
        </div>
        <div class="device-consumption">
          $${device.costPerHour.toFixed(2)}/hr
        </div>
      </div>
    </div>
  `).join('');
}

function toggleDevice(deviceId) {
  const device = AppState.devices.find(d => d.id === deviceId);
  if (device) {
    device.status = device.status === 'active' ? 'inactive' : 'active';
    if (device.status === 'inactive') {
      device.powerConsumption = 0;
      device.costPerHour = 0;
    } else {
      // Restore power consumption (simplified)
      const originalPower = [3500, 0.5, 250, 4500, 150, 1800, 1200, 800, 500, 600];
      const originalCost = [1.25, 0.02, 0.09, 1.61, 0.05, 0.64, 0.43, 0.29, 0.18, 0.21];
      device.powerConsumption = originalPower[device.id - 1];
      device.costPerHour = originalCost[device.id - 1];
    }
    renderDevices();
    updateRealTimePower();
    showToast(`${device.name} ${device.status === 'active' ? 'turned on' : 'turned off'}`);
  }
}

window.toggleDevice = toggleDevice;

function initDeviceSearch() {
  const searchInput = document.getElementById('deviceSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      const cards = document.querySelectorAll('.device-card');
      cards.forEach((card, index) => {
        const device = AppState.devices[index];
        const matches = device.name.toLowerCase().includes(query) || 
                       device.category.toLowerCase().includes(query);
        card.style.display = matches ? 'block' : 'none';
      });
    });
  }
}

function initCategoryFilter() {
  const filterSelect = document.getElementById('categoryFilter');
  if (filterSelect) {
    filterSelect.addEventListener('change', (e) => {
      const category = e.target.value;
      const cards = document.querySelectorAll('.device-card');
      cards.forEach((card, index) => {
        const device = AppState.devices[index];
        const matches = category === 'all' || device.category === category;
        card.style.display = matches ? 'block' : 'none';
      });
    });
  }
}

// Predictions Page
function initPredictionsPage() {
  renderPredictions();
  initScenarioControls();
}

function renderPredictions() {
  createForecastChart();
  renderRecommendations();
}

function createForecastChart() {
  const ctx = document.getElementById('forecastChart');
  if (!ctx || charts.forecast) return;
  
  const forecast = AppState.predictions.forecast;
  
  charts.forecast = new Chart(ctx, {
    type: 'line',
    data: {
      labels: forecast.map(f => new Date(f.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
      datasets: [
        {
          label: 'Predicted Consumption (kWh)',
          data: forecast.map(f => f.predicted),
          borderColor: '#0FA3B1',
          backgroundColor: 'rgba(15, 163, 177, 0.1)',
          fill: true,
          tension: 0.4,
          borderWidth: 3
        },
        {
          label: 'Upper Bound',
          data: forecast.map(f => f.predicted + (f.predicted * (100 - f.confidence) / 100)),
          borderColor: '#E5E7EB',
          backgroundColor: 'transparent',
          borderDash: [5, 5],
          pointRadius: 0,
          tension: 0.4
        },
        {
          label: 'Lower Bound',
          data: forecast.map(f => f.predicted - (f.predicted * (100 - f.confidence) / 100)),
          borderColor: '#E5E7EB',
          backgroundColor: 'transparent',
          borderDash: [5, 5],
          pointRadius: 0,
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { padding: 15, font: { size: 12 } }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(0, 0, 0, 0.05)' }
        },
        x: {
          grid: { display: false }
        }
      }
    }
  });
}

function renderRecommendations() {
  const container = document.getElementById('recommendationsList');
  if (!container) return;
  
  container.innerHTML = AppState.predictions.recommendations.map(rec => `
    <div class="recommendation-item">
      <div class="recommendation-header">
        <div class="recommendation-title">${rec.title}</div>
        <div class="recommendation-savings">$${rec.savings}/month</div>
      </div>
      <div class="recommendation-difficulty">Difficulty: ${rec.difficulty}</div>
    </div>
  `).join('');
}

function initScenarioControls() {
  const thermostatSlider = document.getElementById('thermostatSlider');
  const shutdownSlider = document.getElementById('shutdownSlider');
  const thermostatValue = document.getElementById('thermostatValue');
  const shutdownValue = document.getElementById('shutdownValue');
  const scenarioSavings = document.getElementById('scenarioSavings');
  
  if (thermostatSlider) {
    thermostatSlider.addEventListener('input', (e) => {
      const value = e.target.value;
      thermostatValue.textContent = `${value > 0 ? '+' : ''}${value}°F`;
      updateScenarioSavings();
    });
  }
  
  if (shutdownSlider) {
    shutdownSlider.addEventListener('input', (e) => {
      const value = e.target.value;
      shutdownValue.textContent = `${value} hour${value !== '1' ? 's' : ''}`;
      updateScenarioSavings();
    });
  }
}

function updateScenarioSavings() {
  const thermostat = parseInt(document.getElementById('thermostatSlider')?.value || 0);
  const shutdown = parseInt(document.getElementById('shutdownSlider')?.value || 0);
  const savings = (Math.abs(thermostat) * 2.5) + (shutdown * 1.2);
  const savingsElement = document.getElementById('scenarioSavings');
  if (savingsElement) {
    savingsElement.textContent = `$${savings.toFixed(2)}/day`;
  }
}

// Alerts Page
function initAlertsPage() {
  renderAlerts();
  initAlertFilters();
  initClearAlerts();
}

function renderAlerts() {
  const container = document.getElementById('alertsFeed');
  if (!container) return;
  
  container.innerHTML = AppState.alerts.map(alert => `
    <div class="alert-item ${alert.severity} ${alert.acknowledged ? 'acknowledged' : ''}" 
         onclick="acknowledgeAlert(${alert.id})">
      <div class="alert-header">
        <div>
          <span class="severity-badge ${alert.severity}">${alert.severity}</span>
          <span class="alert-title">${alert.title}</span>
        </div>
        <span class="alert-time">${formatTime(alert.timestamp)}</span>
      </div>
      <div class="alert-description">${alert.description}</div>
      ${alert.acknowledged ? '<div style="margin-top: 8px; font-size: 12px; color: var(--color-success);">✓ Acknowledged</div>' : ''}
    </div>
  `).join('');
}

function acknowledgeAlert(alertId) {
  const alert = AppState.alerts.find(a => a.id === alertId);
  if (alert && !alert.acknowledged) {
    alert.acknowledged = true;
    renderAlerts();
    renderRecentAlerts();
    showToast('Alert acknowledged');
  }
}

window.acknowledgeAlert = acknowledgeAlert;

function initAlertFilters() {
  const filterButtons = document.querySelectorAll('[data-severity]');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const severity = btn.getAttribute('data-severity');
      const alerts = document.querySelectorAll('.alert-item');
      alerts.forEach((alert, index) => {
        const alertData = AppState.alerts[index];
        const matches = severity === 'all' || alertData.severity === severity;
        alert.style.display = matches ? 'block' : 'none';
      });
    });
  });
}

function initClearAlerts() {
  const clearBtn = document.getElementById('clearAlertsBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      AppState.alerts.forEach(alert => alert.acknowledged = true);
      renderAlerts();
      renderRecentAlerts();
      showToast('All alerts cleared');
    });
  }
}

// Real-time Updates
function startRealTimeUpdates() {
  setInterval(() => {
    updateRealTimePower();
  }, 3000);
}

function updateRealTimePower() {
  // Calculate total power from active devices
  const totalPower = AppState.devices
    .filter(d => d.status === 'active')
    .reduce((sum, d) => sum + d.powerConsumption, 0);
  
  // Add some variation
  const variation = (Math.random() - 0.5) * 200;
  AppState.realTimeData.currentPower = Math.round(totalPower + variation);
  AppState.realTimeData.currentCost = (AppState.realTimeData.currentPower * 0.00036).toFixed(2);
  
  // Update UI
  updateDashboardStats();
  
  // Update gauge chart
  if (charts.powerGauge) {
    charts.powerGauge.data.datasets[0].data = [
      AppState.realTimeData.currentPower,
      5000 - AppState.realTimeData.currentPower
    ];
    charts.powerGauge.update('none');
  }
}

// Utility Functions
function formatTime(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = Math.floor((now - date) / 1000 / 60);
  
  if (diff < 1) return 'Just now';
  if (diff < 60) return `${diff}m ago`;
  if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
  return date.toLocaleDateString();
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }
}

function showLoading() {
  const overlay = document.getElementById('loadingOverlay');
  if (overlay) overlay.classList.add('active');
}

function hideLoading() {
  const overlay = document.getElementById('loadingOverlay');
  if (overlay) overlay.classList.remove('active');
}

// Export functionality
function exportData() {
  const data = JSON.stringify(AppState, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `energy-data-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Data exported successfully');
}

window.exportData = exportData;

/* ======================== Custom Cursor JS ======================== */
function initCustomCursor() {
  // Create cursor elements
  const cursor = document.createElement('div');
  cursor.id = 'custom-cursor';
  cursor.className = '';

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';

  cursor.appendChild(ring);
  cursor.appendChild(dot);
  document.body.appendChild(cursor);

  // Immediate follow: position cursor directly on mousemove (no glide)
  window.addEventListener('mousemove', (e) => {
    // Position using translate3d to keep it on the GPU layer
    cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  }, { passive: true });

  // Interactive element hover detection: enlarge cursor
  const interactiveSelector = 'a, button, .btn, .nav-link, .device-card, .link-primary, .toggle, input[type=range], .device-item, .stat-card, .card, .alert-item';

  document.addEventListener('mouseover', (e) => {
    const el = e.target.closest ? e.target.closest(interactiveSelector) : null;
    if (el) cursor.classList.add('cursor--hover');
  });

  document.addEventListener('mouseout', (e) => {
    const el = e.target.closest ? e.target.closest(interactiveSelector) : null;
    if (el) cursor.classList.remove('cursor--hover');
  });

  // Click animation removed by request (no visual change on mousedown/up)

  // Hide cursor when leaving window
  window.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });
  window.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
  });
}

/* ===================== End Custom Cursor JS ===================== */