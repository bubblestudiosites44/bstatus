// Mock data for components
const components = [
    { name: 'Bubble Messages', status: 'operational', uptime: '99.97%' },
    { name: 'Bubble Music', status: 'operational', uptime: '99.98%' },
    { name: 'Bubble Maps', status: 'operational', uptime: '99.96%' },
    { name: 'Bubble Classroom', status: 'operational', uptime: '99.92%' },
    { name: 'Bubble Classroom Login', status: 'operational', uptime: '99.99%' },
    { name: 'BubbleAI', status: 'operational', uptime: '99.97%' },
];

// Mock data for incidents
const incidents = [
    {
        title: 'Scheduled Maintenance',
        date: 'January 15, 2024',
        description: 'Regular maintenance on database servers. All systems restored at 02:30 UTC.',
        status: 'resolved',
    },
    {
        title: 'Brief API Latency',
        date: 'January 10, 2024',
        description: 'Experienced elevated latency on API endpoints for approximately 12 minutes.',
        status: 'resolved',
    },
    {
        title: 'Editor Performance',
        date: 'December 28, 2023',
        description: 'Minor performance degradation in the visual editor. Issue resolved.',
        status: 'resolved',
    },
];

function formatTime() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes} UTC`;
}

function renderComponents() {
    const container = document.getElementById('componentList');
    container.innerHTML = components.map(comp => `
        <div class="component-item">
            <div class="component-info">
                <h4>${comp.name}</h4>
                <p>Uptime: ${comp.uptime}</p>
            </div>
            <div class="component-status">
                <div class="status-badge ${comp.status}"></div>
                <span>${comp.status.charAt(0).toUpperCase() + comp.status.slice(1)}</span>
            </div>
        </div>
    `).join('');
}

function renderIncidents() {
    const container = document.getElementById('incidentsList');
    if (incidents.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary);">No recent incidents.</p>';
        return;
    }
    container.innerHTML = incidents.map(incident => `
        <div class="incident-item">
            <div class="incident-header">
                <h4>${incident.title}</h4>
                <span class="incident-date">${incident.date}</span>
            </div>
            <p class="incident-description">${incident.description}</p>
            <div class="incident-status">${incident.status}</div>
        </div>
    `).join('');
}

function generateUptimeChart() {
    const container = document.getElementById('uptimeChart');
    const days = 30;
    let html = '';
    
    for (let i = 0; i < days; i++) {
        const status = Math.random() > 0.995 ? 'down' : Math.random() > 0.98 ? 'partial' : '';
        html += `<div class="uptime-day ${status}" title="Day ${i + 1}"></div>`;
    }
    
    container.innerHTML = html;
}

function updateLastUpdated() {
    document.getElementById('lastUpdated').textContent = formatTime();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderComponents();
    renderIncidents();
    generateUptimeChart();
    updateLastUpdated();

    // Update status overview
    const statusOverview = document.querySelector('.status-overview');
    const statusIndicator = statusOverview.querySelector('.status-indicator');
    statusIndicator.className = 'status-indicator operational';
    statusIndicator.innerHTML = `
        <div class="status-dot"></div>
        <div>
            <h2>All Systems Operational</h2>
            <p>All services are running normally</p>
        </div>
    `;
    
    // Update time every minute
    setInterval(updateLastUpdated, 60000);
});

