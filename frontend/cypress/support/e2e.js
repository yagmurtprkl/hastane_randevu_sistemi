// support/e2e.js – adds a red cursor overlay and a log overlay for Cypress video recordings

// Create cursor element
Cypress.on('window:before:load', (win) => {
    const doc = win.document;
    if (!doc.getElementById('demo-cursor')) {
        const cursor = doc.createElement('div');
        cursor.id = 'demo-cursor';
        Object.assign(cursor.style, {
            position: 'fixed',
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255,0,0,0.5)',
            border: '2px solid red',
            zIndex: '99999',
            pointerEvents: 'none',
            transition: 'all 0.3s cubic-bezier(0.25,1,0.5,1)',
            top: '50%',
            left: '50%',
        });
        doc.body.appendChild(cursor);
    }

    // Log overlay
    if (!doc.getElementById('demo-log-overlay')) {
        const logBox = doc.createElement('div');
        logBox.id = 'demo-log-overlay';
        Object.assign(logBox.style, {
            position: 'fixed',
            bottom: '20px',
            left: '20px',
            backgroundColor: 'rgba(0,0,0,0.8)',
            color: '#00ff00',
            padding: '12px',
            borderRadius: '6px',
            fontFamily: 'Consolas,Monaco,monospace',
            fontSize: '16px',
            zIndex: '99999',
            maxWidth: '600px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
        });
        logBox.innerText = 'Demo starting...';
        doc.body.appendChild(logBox);
    }
});

// Helper to move cursor to a DOM element
function moveCursor($el) {
    const rect = $el[0].getBoundingClientRect();
    const x = rect.left + rect.width / 2 - 10; // offset for cursor size
    const y = rect.top + rect.height / 2 - 10;
    Cypress.$('#demo-cursor').css({ left: `${x}px`, top: `${y}px` });
}

// Overwrite commands to show cursor and log overlay
Cypress.Commands.overwrite('click', (originalFn, subject, options) => {
    moveCursor(subject);
    const logBox = Cypress.$('#demo-log-overlay');
    if (logBox.length) logBox.text('Click');
    return originalFn(subject, options);
});

Cypress.Commands.overwrite('type', (originalFn, subject, text, options) => {
    moveCursor(subject);
    const logBox = Cypress.$('#demo-log-overlay');
    if (logBox.length) logBox.text(`Type: ${text}`);
    return originalFn(subject, text, options);
});

Cypress.Commands.overwrite('select', (originalFn, subject, value, options) => {
    moveCursor(subject);
    const logBox = Cypress.$('#demo-log-overlay');
    if (logBox.length) logBox.text(`Select: ${value}`);
    return originalFn(subject, value, options);
});

Cypress.Commands.overwrite('log', (originalFn, message) => {
    const logBox = Cypress.$('#demo-log-overlay');
    if (logBox.length) logBox.text(message);
    return originalFn(message);
});
