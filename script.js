// Get DOM elements
const enableBtn = document.getElementById('enableBtn');
const sendBtn = document.getElementById('sendBtn');
const status = document.getElementById('status');

// Check if browser supports notifications
if (!('Notification' in window)) {
    showStatus('Your browser does not support notifications.', 'error');
    enableBtn.disabled = true;
} else {
    // Check current permission status
    checkPermissionStatus();
}

// Function to check and update permission status
function checkPermissionStatus() {
    if (Notification.permission === 'granted') {
        enableBtn.textContent = 'Notifications Enabled ✓';
        enableBtn.disabled = true;
        sendBtn.disabled = false;
        showStatus('Notifications are enabled! Click "Send Notification" to test.', 'success');
    } else if (Notification.permission === 'denied') {
        enableBtn.disabled = true;
        sendBtn.disabled = true;
        showStatus('Notifications are blocked. Please enable them in your browser settings.', 'error');
    } else {
        showStatus('Click "Enable Notifications" to request permission.', 'info');
    }
}

// Enable Notifications button click handler
enableBtn.addEventListener('click', async () => {
    try {
        const permission = await Notification.requestPermission();
        
        if (permission === 'granted') {
            enableBtn.textContent = 'Notifications Enabled ✓';
            enableBtn.disabled = true;
            sendBtn.disabled = false;
            showStatus('Notifications enabled! Now you can send notifications.', 'success');
        } else if (permission === 'denied') {
            enableBtn.disabled = true;
            sendBtn.disabled = true;
            showStatus('Permission denied. Notifications are blocked.', 'error');
        } else {
            showStatus('Permission request was dismissed.', 'info');
        }
    } catch (error) {
        showStatus('Error requesting permission: ' + error.message, 'error');
    }
});

// Send Notification button click handler
sendBtn.addEventListener('click', () => {
    if (Notification.permission === 'granted') {
        // Create and show notification
        const notification = new Notification('👋 Hey there!', {
            body: 'This is a notification from the Notification Clicker!',
            icon: '🔔',
            badge: '🔔',
            tag: 'notification-clicker',
            requireInteraction: false
        });

        // Optional: Handle notification click
        notification.onclick = () => {
            window.focus();
            notification.close();
        };

        showStatus('Notification sent! Check your notifications.', 'success');
    } else {
        showStatus('Notifications are not enabled. Please enable them first.', 'error');
    }
});

// Function to show status messages
function showStatus(message, type = 'info') {
    status.textContent = message;
    status.className = 'status ' + type;
}

