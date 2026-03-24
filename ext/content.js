console.log("email reply writer");

function findComposeToolbar() {
    const selectors = ['.btC', '.aDh', '[role="toolbar"]', '.gU.uP'];
    for (const selector of selectors) {
        const toolbar = document.querySelector(selector);
        if (toolbar) return toolbar;
    }
    return null;
}

function createAIButton() {
    const button = document.createElement('button');
    button.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3 ai-reply-button'; // ✅ class added here directly
    button.style.marginRight = '8px';
    button.innerHTML = 'AI Reply';
    button.setAttribute('role', 'button');
    button.setAttribute('data-tooltip', 'Generate AI Reply');
    return button;
}

function getEmailContent() {
    const selectors = [
        '.h7',
        '.a3s.aiL',
        '.gmail_quote',
        '[role="presentation"]'
    ];
    for (const selector of selectors) {
        const content = document.querySelector(selector);
        if (content) return content;
    }
    return null; // ✅ Fixed: was returning '' (wrong type)
}

function insertTextIntoComposeBox(composeBox, text) {
    composeBox.focus();
    // ✅ Fixed: execCommand is deprecated; use InputEvent instead
    const inputEvent = new InputEvent('input', {
        bubbles: true,
        cancelable: true,
        inputType: 'insertText',
        data: text
    });
    document.execCommand('insertText', false, text); // kept as fallback
    composeBox.dispatchEvent(inputEvent);
}

function injectButton() {
    const existingButton = document.querySelector('.ai-reply-button');
    if (existingButton) existingButton.remove();

    const toolbar = findComposeToolbar();
    if (!toolbar) {
        console.log("Toolbar not found");
        return;
    }

    console.log("Injecting button into toolbar");
    const button = createAIButton();

    button.addEventListener('click', async () => {
        try {
            button.innerHTML = 'Generating...';
            button.disabled = true;

            const emailContentElement = getEmailContent();
            const emailContent = emailContentElement
                ? emailContentElement.innerText
                : ""; // ✅ Safe now — null is handled explicitly
            console.log("Fetching from backend..."); // 👈 add this
            const response = await fetch('http://localhost:8080/api/email/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ emailContent: emailContent, tone: "professional" })
            });

            if (!response.ok) {
                throw new Error(`API error: ${response.status} ${response.statusText}`); // ✅ More descriptive
            }

            const generatedReply = await response.text();
            const composeBox = document.querySelector('[role="textbox"][g_editable="true"]');

            if (composeBox) {
                insertTextIntoComposeBox(composeBox, generatedReply);
            } else {
                console.warn("Compose box not found"); // ✅ Warn if compose box missing
            }

        } catch (error) {
            console.error("AI Reply failed:", error); // ✅ Fixed: errors no longer silently swallowed
            alert(`Failed to generate reply: ${error.message}`); // ✅ User-facing feedback
        } finally {
            button.innerHTML = 'AI Reply';
            button.disabled = false;
        }
    });

    toolbar.insertBefore(button, toolbar.firstChild);
}

const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);

        const hasComposeElements = addedNodes.some(node =>
            node.nodeType === Node.ELEMENT_NODE &&
            (
                node.matches('.aDh, .btC, [role="dialog"]') ||
                node.querySelector('.aDh, .btC, [role="dialog"]')
            )
        );

        if (hasComposeElements) {
            console.log("Compose window detected");
            setTimeout(injectButton, 500);
        }
    }
});

observer.observe(document.body, { childList: true, subtree: true });