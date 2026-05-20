// ========================================
// FOCUS AREAS DATA
// ========================================

const focusAreas = [
    {
        icon: "🤝",
        title: "Community Conflicts",
        description: "Mediation and dialogue to resolve land, resource, and inter-group disputes peacefully."
    },
    {
        icon: "🚫",
        title: "Hate Speech",
        description: "Monitoring and countering hate speech before it leads to violence. Media literacy training."
    },
    {
        icon: "🧒",
        title: "Youth Prevention",
        description: "Creating jobs, mentorship programs, and positive alternatives to prevent radicalization."
    },
    {
        icon: "🎉",
        title: "Social Cohesion",
        description: "Sports, cultural festivals, and shared projects that bring different communities together."
    },
    {
        icon: "💬",
        title: "Dialogue & Reconciliation",
        description: "Healing circles, restorative justice, and victim-offender forgiveness workshops."
    },
    {
        icon: "📡",
        title: "Early Warning",
        description: "Community monitors, risk dashboards, and rapid response protocols to prevent violence."
    }
];

// ========================================
// LOAD FOCUS AREAS CARDS
// ========================================

function loadCards() {
    const container = document.getElementById('cardsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    for (let i = 0; i < focusAreas.length; i++) {
        const area = focusAreas[i];
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-icon">${area.icon}</div>
            <h3>${area.title}</h3>
            <p>${area.description}</p>
        `;
        container.appendChild(card);
    }
}

// ========================================
// EARLY WARNING SYSTEM VARIABLES
// ========================================

let hateLevel = 25;
let tensionLevel = 30;
let misinfoLevel = 15;

// Update all displays
function updateEWS() {
    // Update text values
    document.getElementById('hateValue').innerText = hateLevel;
    document.getElementById('tensionValue').innerText = tensionLevel;
    document.getElementById('misinfoValue').innerText = misinfoLevel;
    
    // Update bars
    document.getElementById('hateBar').style.width = hateLevel + '%';
    document.getElementById('tensionBar').style.width = tensionLevel + '%';
    document.getElementById('misinfoBar').style.width = misinfoLevel + '%';
    
    // Calculate average risk
    let avgRisk = (hateLevel + tensionLevel + misinfoLevel) / 3;
    let riskBox = document.getElementById('riskBox');
    
    if (avgRisk < 35) {
        riskBox.innerHTML = '✅ LOW RISK - Community is peaceful and calm';
        riskBox.className = 'risk-box risk-low';
    } else if (avgRisk < 65) {
        riskBox.innerHTML = '⚠️ MEDIUM RISK - Tensions rising. Peace teams monitoring.';
        riskBox.className = 'risk-box risk-medium';
    } else {
        riskBox.innerHTML = '🔴 HIGH RISK - DANGER! Immediate intervention needed.';
        riskBox.className = 'risk-box risk-high';
    }
}

// Simulate crisis - increases all risk levels randomly
function simulateCrisis() {
    hateLevel = Math.min(95, hateLevel + Math.floor(Math.random() * 15) + 5);
    tensionLevel = Math.min(95, tensionLevel + Math.floor(Math.random() * 12) + 3);
    misinfoLevel = Math.min(90, misinfoLevel + Math.floor(Math.random() * 10) + 2);
    updateEWS();
    showMessage('⚠️ ALERT: Tension simulation triggered! Peace team notified.', 'warning');
}

// Reset all risk levels to baseline
function resetRisk() {
    hateLevel = 25;
    tensionLevel = 30;
    misinfoLevel = 15;
    updateEWS();
    showMessage('✅ Risk levels reset to normal. Community is safe.', 'success');
}

// ========================================
// MESSAGE SYSTEM
// ========================================

function showMessage(msg, type) {
    const msgDiv = document.getElementById('formMessage');
    if (msgDiv) {
        msgDiv.innerHTML = msg;
        msgDiv.style.backgroundColor = type === 'warning' ? '#fff3cd' : '#d4edda';
        msgDiv.style.color = type === 'warning' ? '#856404' : '#155724';
        setTimeout(() => {
            msgDiv.innerHTML = '';
            msgDiv.style.backgroundColor = 'transparent';
        }, 4000);
    }
}

// ========================================
// REPORT MANAGEMENT SYSTEM
// ========================================

// Load reports from localStorage
function loadReports() {
    const reports = JSON.parse(localStorage.getItem('peaceReports') || '[]');
    return reports;
}

// Save reports to localStorage
function saveReports(reports) {
    localStorage.setItem('peaceReports', JSON.stringify(reports));
}

// Update report status
function updateReportStatus(reportId, newStatus) {
    let reports = loadReports();
    const reportIndex = reports.findIndex(r => r.id == reportId);
    
    if (reportIndex !== -1) {
        reports[reportIndex].status = newStatus;
        saveReports(reports);
        displayReports();
        updateReportStats();
        showMessage(`Report #${reportId} status updated to ${newStatus}`, 'success');
    }
}

// Delete a report
function deleteReport(reportId) {
    if (confirm('Are you sure you want to delete this report?')) {
        let reports = loadReports();
        reports = reports.filter(r => r.id != reportId);
        saveReports(reports);
        displayReports();
        updateReportStats();
        updateImpactStats();
        showMessage(`Report #${reportId} deleted`, 'success');
    }
}

// Display all reports in the table
function displayReports() {
    const reports = loadReports();
    const tbody = document.getElementById('reportsTableBody');
    
    if (reports.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No reports yet. Submit one above!</td></tr>';
        return;
    }
    
    tbody.innerHTML = '';
    
    for (let i = 0; i < reports.length; i++) {
        const report = reports[i];
        const row = tbody.insertRow();
        
        let statusClass = 'status-pending';
        let statusText = report.status || 'Pending';
        
        if (statusText === 'In Progress') {
            statusClass = 'status-progress';
        } else if (statusText === 'Resolved') {
            statusClass = 'status-resolved';
        }
        
        row.innerHTML = `
            <td>${report.id}</td>
            <td><strong>${escapeHtml(report.title)}</strong><br><small>${escapeHtml(report.description.substring(0, 50))}...</small></td>
            <td>${report.category}</td>
            <td>${report.date}</td>
            <td><span class="status-badge ${statusClass}">${statusText}</span></td>
            <td>
                <button class="action-btn" onclick="updateReportStatus(${report.id}, 'Pending')">Pending</button>
                <button class="action-btn" onclick="updateReportStatus(${report.id}, 'In Progress')">Working</button>
                <button class="action-btn" onclick="updateReportStatus(${report.id}, 'Resolved')">Resolved</button>
                <button class="action-btn delete-btn" onclick="deleteReport(${report.id})">Delete</button>
            </td>
        `;
    }
}

// Update report statistics display
function updateReportStats() {
    const reports = loadReports();
    const pending = reports.filter(r => (r.status || 'Pending') === 'Pending').length;
    const inProgress = reports.filter(r => r.status === 'In Progress').length;
    const resolved = reports.filter(r => r.status === 'Resolved').length;
    
    const statsDiv = document.getElementById('reportStats');
    if (statsDiv) {
        statsDiv.innerHTML = `Total Reports: ${reports.length} | Pending: ${pending} | In Progress: ${inProgress} | Resolved: ${resolved}`;
    }
}

// Update impact stats
function updateImpactStats() {
    const reports = loadReports();
    const totalElement = document.getElementById('totalReportsCount');
    if (totalElement) {
        totalElement.innerText = reports.length;
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Setup report form submission
function setupReportForm() {
    const form = document.getElementById('reportForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('reportTitle').value.trim();
        const description = document.getElementById('reportDesc').value;
        const category = document.getElementById('reportCategory').value;
        
        if (title === '') {
            showMessage('Please describe what happened', 'warning');
            return;
        }
        
        // Create new report
        const reports = loadReports();
        const newReport = {
            id: Date.now(),
            title: title,
            description: description,
            category: category,
            date: new Date().toLocaleString(),
            status: 'Pending'
        };
        
        reports.unshift(newReport);
        saveReports(reports);
        
        showMessage('✅ Report submitted successfully! Our team will respond within 24 hours.', 'success');
        form.reset();
        
        // Update displays
        displayReports();
        updateReportStats();
        updateImpactStats();
        
        // Update risk levels based on report type
        if (category === 'Hate Speech') {
            hateLevel = Math.min(95, hateLevel + 5);
            updateEWS();
        } else if (category === 'Community Conflict') {
            tensionLevel = Math.min(95, tensionLevel + 8);
            updateEWS();
        } else if (category === 'Misinformation') {
            misinfoLevel = Math.min(90, misinfoLevel + 4);
            updateEWS();
        } else if (category === 'Radicalization') {
            hateLevel = Math.min(95, hateLevel + 3);
            tensionLevel = Math.min(95, tensionLevel + 3);
            updateEWS();
        }
    });
}

// ========================================
// SMOOTH SCROLLING
// ========================================

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ========================================
// INITIALIZE EVERYTHING ON PAGE LOAD
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    loadCards();
    updateEWS();
    setupReportForm();
    displayReports();
    updateReportStats();
    updateImpactStats();
    console.log('PeaceBuilders website loaded successfully!');
});