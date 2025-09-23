console.log("Email Writer Extension - Content Script Loaded");


function createToneSelector() {
    const container = document.createElement('div');
    container.style.cssText = `
        display: inline-block;
        margin-right: 8px;
        position: relative;
    `;

    const select = document.createElement('select');
    select.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3 tone-selector';
    select.style.cssText = `
        margin-right: 8px;
        margin-left: 4px;
        border-top-right-radius: 4px !important;
        border-bottom-right-radius: 4px !important;
        border-top-left-radius: 4px !important;
        border-bottom-left-radius: 4px !important;
        position: relative;
        z-index: 1;
        min-width: 100px;
        padding: 0 8px;
        font-size: 13px;
        cursor: pointer;
    `;

    const tones = [
        { value: 'professional', label: 'Professional' },
        { value: 'friendly', label: 'Friendly' },
        { value: 'casual', label: 'Casual' },
        { value: 'formal', label: 'Formal' },
        { value: 'enthusiastic', label: 'Enthusiastic' },
        { value: 'apologetic', label: 'Apologetic' },
        { value: 'persuasive', label: 'Persuasive' },
        { value: 'concise', label: 'Concise' },
        { value: 'custom', label: 'Custom...' }
    ];

    tones.forEach(tone => {
        const option = document.createElement('option');
        option.value = tone.value;
        option.textContent = tone.label;
        if (tone.value === 'professional') {
            option.selected = true;
        }
        select.appendChild(option);
    });

    const customInput = document.createElement('input');
    customInput.type = 'text';
    customInput.placeholder = 'Enter custom tone...';
    customInput.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3 custom-tone-input';
    customInput.style.cssText = `
        margin-right: 8px;
        margin-left: 4px;
        border-top-right-radius: 4px !important;
        border-bottom-right-radius: 4px !important;
        border-top-left-radius: 4px !important;
        border-bottom-left-radius: 4px !important;
        position: relative;
        z-index: 1;
        display: none;
        width: 150px;
        padding: 0 8px;
        font-size: 13px;
    `;

    select.addEventListener('change', () => {
        if (select.value === 'custom') {
            customInput.style.display = 'inline-block';
            customInput.focus();
        } else {
            customInput.style.display = 'none';
        }
    });

    container.appendChild(select);
    container.appendChild(customInput);
    return { container, select, customInput };
}

function createAIButton() {
    const button = document.createElement('div');
    // Use the exact same classes as Gmail's Send button
    button.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3';
    button.style.cssText = `
        margin-right: 12px; 
        margin-left: 4px;
        border-top-right-radius: 4px !important;
        border-bottom-right-radius: 4px !important;
        border-top-left-radius: 4px !important;
        border-bottom-left-radius: 4px !important;
        position: relative;
        z-index: 1;
    `;
    // button.style.marginRight = '12px';
    button.innerHTML = '<span class="CJ">AI Reply</span>';
    button.setAttribute('role', 'button');
    button.setAttribute('data-tooltip', 'Generate AI Reply');
    button.setAttribute('tabindex', '0');
    button.setAttribute('aria-label', 'Generate AI Reply');
    return button;
} function getEmailContent() {
    const selectors = ['.h7', '.a3s.aiL', '.gmail_quote', '[role="presentation"]'];
    for (const selector of selectors) {
        const content = document.querySelector(selector);
        if (content) {
            return content.innerHTML.trim();
        }
    }
    return null;
}
function findComposeToolbar() {
    // Look for the bottom toolbar with Send button
    // const sendButtonRow = document.querySelector('.btC, .gU.Up, [role="button"][data-tooltip*="Send"]')?.closest('.btC, .gU.Up, .aDh');
    // if (sendButtonRow) {
    //     return sendButtonRow;
    // }

    // Alternative selectors for compose toolbar
    const selectors = ['.aDh', '.btC', '[role="dialog"]', 'gU.Up', '.aoI'];
    for (const selector of selectors) {
        const toolbar = document.querySelector(selector);
        if (toolbar) {
            return toolbar;
        }
    }
    return null;
}
function injectButton() {
    const existingButton = document.querySelector('.ai-reply-button');
    const existingToneSelector = document.querySelector('.tone-selector-container');
    if (existingButton) {
        existingButton.remove();
    }
    if (existingToneSelector) {
        existingToneSelector.remove();
    }

    // Find the Send button specifically to position our button next to it
    const sendButton = document.querySelector('[role="button"][data-tooltip*="Send"], .T-I.J-J5-Ji.aoO.v7.T-I-atl.L3');
    if (!sendButton) {
        console.log("Send button not found.");
        return;
    }

    console.log("Send button found, creating AI button and tone selector.");
    const { container: toneContainer, select: toneSelect, customInput: customToneInput } = createToneSelector();
    toneContainer.classList.add('tone-selector-container');

    const button = createAIButton();
    button.classList.add('ai-reply-button');

    button.addEventListener('click', async () => {
        try {
            button.innerHTML = '<span class="CJ">Generating...</span>';
            button.disabled = true;

            // Get the selected tone
            let selectedTone = toneSelect.value;
            if (selectedTone === 'custom') {
                selectedTone = customToneInput.value.trim();
                if (!selectedTone) {
                    alert('Please enter a custom tone');
                    button.innerHTML = '<span class="CJ">AI Reply</span>';
                    button.disabled = false;
                    return;
                }
            }

            // Get user settings
            const settings = await chrome.storage.sync.get(['apiUrl', 'apiKey']);
            const apiUrl = settings.apiUrl || 'http://localhost:8080';
            const apiKey = settings.apiKey;

            if (!apiUrl) {
                alert('Please configure your API URL in the extension settings first.');
                button.innerHTML = '<span class="CJ">AI Reply</span>';
                button.disabled = false;
                return;
            }

            const emailContent = getEmailContent();
            
            const headers = {
                "Content-Type": "application/json"
            };
            
            if (apiKey) {
                headers['Authorization'] = `Bearer ${apiKey}`;
            }

            const response = await fetch(`${apiUrl}/api/email/generate`, {
                method: "POST",
                headers: headers,
                body: JSON.stringify({
                    emailContent: emailContent,
                    tone: selectedTone
                })
            });
            if (!response.ok) {
                throw new Error("API request failed");
            }

            const generatedReply = await response.text();
            console.log('Generated reply received:', generatedReply.substring(0, 50) + '...');

            // Try multiple selectors for the compose box
            const composeSelectors = [
                '[role="textbox"][g_editable="true"]',
                '[aria-label="Message Body"]',
                '.editable[g_editable="true"]',
                '.Am.Al.editable',
                'div[contenteditable="true"][role="textbox"]'
            ];

            let composeBox = null;
            for (const selector of composeSelectors) {
                composeBox = document.querySelector(selector);
                if (composeBox) {
                    console.log('Compose box found with selector:', selector);
                    break;
                }
            }

            if (composeBox) {
                console.log('Compose box element:', composeBox);
                composeBox.focus();

                // Try multiple insertion methods
                if (document.execCommand('insertText', false, generatedReply)) {
                    console.log('Reply inserted using execCommand');
                } else {
                    console.log('execCommand failed, trying innerHTML');
                    composeBox.innerHTML += generatedReply;
                    console.log('Reply inserted using innerHTML');
                }
            }
            else {
                console.log("ComposeBox was not found with any selector");
                console.log("Available textboxes:", document.querySelectorAll('[role="textbox"]'));
                console.log("Available contenteditable:", document.querySelectorAll('[contenteditable="true"]'));
            }
        } catch (error) {
            console.error(error);
            alert("Failed to generate reply");
        } finally {
            button.innerHTML = '<span class="CJ">AI Reply</span>';
            button.disabled = false;
        }
    });

    // Insert the tone selector and button into the toolbar
    const toolbar = document.querySelector('.btC');
    if (toolbar) {
        toolbar.insertBefore(toneContainer, toolbar.firstChild);
        toolbar.insertBefore(button, toneContainer.nextSibling);
    }
}
const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);
        const hasComposeElements = addedNodes.some(node =>
            node.nodeType === Node.ELEMENT_NODE &&
            (node.matches('.aDh, .btC, [role="dialog"]') ||
                node.querySelector('.aDh, .btC, [role="dialog"]'))
        );
        if (hasComposeElements) {
            console.log("Compose window detected.");
            setTimeout(injectButton, 500);
        }
    }
});
observer.observe(document.body, { childList: true, subtree: true });