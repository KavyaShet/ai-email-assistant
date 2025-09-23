// Options page script for Email Writer Assistant

document.addEventListener('DOMContentLoaded', function () {
    const apiUrlInput = document.getElementById('apiUrl');
    const apiKeyInput = document.getElementById('apiKey');
    const saveButton = document.getElementById('save');
    const testButton = document.getElementById('test');
    const statusDiv = document.getElementById('status');

    // Load saved settings
    chrome.storage.sync.get(['apiUrl', 'apiKey'], function (result) {
        apiUrlInput.value = result.apiUrl || 'http://localhost:8080';
        apiKeyInput.value = result.apiKey || '';
    });

    // Save settings
    saveButton.addEventListener('click', function () {
        const apiUrl = apiUrlInput.value.trim();
        const apiKey = apiKeyInput.value.trim();

        if (!apiUrl) {
            showStatus('Please enter an API URL', 'error');
            return;
        }

        chrome.storage.sync.set({
            apiUrl: apiUrl,
            apiKey: apiKey
        }, function () {
            showStatus('Settings saved successfully!', 'success');
        });
    });

    // Test connection
    testButton.addEventListener('click', async function () {
        const apiUrl = apiUrlInput.value.trim();
        const apiKey = apiKeyInput.value.trim();

        if (!apiUrl) {
            showStatus('Please enter an API URL first', 'error');
            return;
        }

        testButton.textContent = 'Testing...';
        testButton.disabled = true;

        try {
            const headers = {
                'Content-Type': 'application/json'
            };

            if (apiKey) {
                headers['Authorization'] = `Bearer ${apiKey}`;
            }

            const response = await fetch(`${apiUrl}/api/health`, {
                method: 'GET',
                headers: headers
            });

            if (response.ok) {
                showStatus('Connection successful!', 'success');
            } else {
                showStatus(`Connection failed: ${response.status} ${response.statusText}`, 'error');
            }
        } catch (error) {
            showStatus(`Connection failed: ${error.message}`, 'error');
        } finally {
            testButton.textContent = 'Test Connection';
            testButton.disabled = false;
        }
    });

    function showStatus(message, type) {
        statusDiv.textContent = message;
        statusDiv.className = `status ${type}`;
        statusDiv.style.display = 'block';

        setTimeout(() => {
            statusDiv.style.display = 'none';
        }, 5000);
    }
});
