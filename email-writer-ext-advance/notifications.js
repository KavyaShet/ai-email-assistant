// Optional: Add error handling and user feedback
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 16px;
        background: ${type === 'error' ? '#f28b82' : '#34a853'};
        color: white;
        border-radius: 4px;
        z-index: 10000;
        font-family: 'Google Sans', Roboto, Arial, sans-serif;
        font-size: 14px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Usage example in your button click handler:
// showNotification('Reply generated successfully!', 'success');
// showNotification('Failed to generate reply. Please try again.', 'error');
