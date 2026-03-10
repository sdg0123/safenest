const alertPanel = document.querySelector('.alert-panel');
const sensitivitySelect = document.querySelector('.sensitivity');

let alertInterval;
const cameras = ['Front Door', 'Backyard', 'Garage', 'Living Room'];

function triggerSimulatedAlert() {
    if(!alertPanel) return;

    const randomCamera = cameras[Math.floor(Math.random() * cameras.length)];
    const isHighAlert = Math.random() > 0.5;
    
    const alertTypeClass = isHighAlert ? 'alert-high' : 'alert-medium';
    const alertLevelText = isHighAlert ? 'High: Motion Detected!' : 'Medium: Suspicious Activity';
    
    const alertBox = document.createElement('div');
    alertBox.className = `alert-box ${alertTypeClass}`;
    alertBox.innerHTML = `
        <div>
            <strong>${randomCamera}</strong><br>
            <small>${alertLevelText}</small>
        </div>
        <button class="close-btn" onclick="this.parentElement.remove()">×</button>
    `;
    
    alertPanel.appendChild(alertBox);

    let logs = JSON.parse(localStorage.getItem('safeNestLogs')) || [];
    const timestamp = new Date().toLocaleString();
    logs.unshift({ camera: randomCamera, type: alertLevelText, timestamp });
    localStorage.setItem('safeNestLogs', JSON.stringify(logs));

    setTimeout(() => {
        if(alertBox.parentElement) alertBox.remove();
    }, 5000);
}

function setAlertSimulation() {
    clearInterval(alertInterval);
    if(!sensitivitySelect) return;

    let intervalTime = 10000;
    if (sensitivitySelect.value === 'high') intervalTime = 5000;
    if (sensitivitySelect.value === 'low') intervalTime = 20000;

    alertInterval = setInterval(triggerSimulatedAlert, intervalTime);
}

if (sensitivitySelect) {
    sensitivitySelect.addEventListener('change', setAlertSimulation);
    setAlertSimulation();
}
