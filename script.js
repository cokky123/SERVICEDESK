document.addEventListener('DOMContentLoaded', () => {
    const ticketListUI = document.getElementById('ticket-list');
    const ticketPreviewUI = document.getElementById('ticket-preview');
    const workspaceUI = document.getElementById('workspace');
    const statsCompletedUI = document.getElementById('stats-completed');
    const statsTotalUI = document.getElementById('stats-total');
    const backButton = document.getElementById('back-to-list-btn');

    const gameState = {
        tickets: new Map(),
        activeTicketId: null,
        stats: {
            completed: 0,
            total: 0,
        }
    };

    const TICKET_GENERATION_INTERVAL = 10000; // 10 sekund
    const MAX_TICKETS = 15;

    function generateTicket() {
        if (gameState.tickets.size >= MAX_TICKETS) return;

        let template = problemTemplates[Math.floor(Math.random() * problemTemplates.length)];
        const user = USERS[Math.floor(Math.random() * USERS.length)];

        let title = template.title;
        let description = template.description.replace(/\[USER_NAME\]/g, user.name);
        let problem = { ...template };

        // --- Dynamic Placeholder Logic ---
        if (description.includes('[TARGET_APP]')) {
            const userApps = user.permissions.apps;
            const potentialApps = APPLICATIONS.filter(app => !userApps.includes(app));
            if (potentialApps.length > 0) {
                const targetApp = potentialApps[Math.floor(Math.random() * potentialApps.length)];
                description = description.replace(/\[TARGET_APP\]/g, targetApp);
                title = title.replace(/\[TARGET_APP\]/g, targetApp);
                if (problem.requiredAction) {
                    problem.requiredAction.target = targetApp;
                }
            } else {
                // Fallback if user has all apps, find a different ticket
                return generateTicket();
            }
        }

        if (description.includes('[TARGET_ROOM]')) {
            const userRooms = user.permissions.rooms;
            const potentialRooms = ROOMS.filter(room => !userRooms.includes(room));
            if (potentialRooms.length > 0) {
                const targetRoom = potentialRooms[Math.floor(Math.random() * potentialRooms.length)];
                description = description.replace(/\[TARGET_ROOM\]/g, targetRoom);
                title = title.replace(/\[TARGET_ROOM\]/g, targetRoom);
                if (problem.requiredAction) {
                    problem.requiredAction.target = targetRoom;
                }
            } else {
                 // Fallback if user has all rooms, find a different ticket
                return generateTicket();
            }
        }
        
        // Add other placeholders like [PRINTER_MODEL], [GROUP_NAME] etc. here in the future

        const newTicket = {
            id: `TICKET-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            user: {
                id: user.id,
                name: user.name,
                department: user.department,
                desktopId: user.desktopId
            },
            problem: { ...problem, title, description },
            status: 'Nowy',
            createdAt: new Date()
        };

        gameState.tickets.set(newTicket.id, newTicket);
        gameState.stats.total++;
        renderTicketList();
        updateStats();
    }

    function renderTicketList() {
        ticketListUI.innerHTML = '';
        gameState.tickets.forEach(ticket => {
            const ticketElement = document.createElement('div');
            ticketElement.classList.add('ticket-item');
            ticketElement.dataset.ticketId = ticket.id;
            ticketElement.innerHTML = `
                <span class="ticket-id">${ticket.id.split('-')[1]}</span>
                <span class="ticket-title">${ticket.problem.title}</span>
                <span class="ticket-user">${ticket.user.name}</span>
                <span class="ticket-time">${formatTime(ticket.createdAt)}</span>
            `;
            ticketListUI.appendChild(ticketElement);
        });
    }

    function formatTime(date) {
        return date.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
    }

    function updateStats() {
        statsCompletedUI.textContent = gameState.stats.completed;
        statsTotalUI.textContent = gameState.stats.total;
    }

    function showTicketPreview(ticketId) {
        const ticket = gameState.tickets.get(ticketId);
        if (!ticket) return;

        gameState.activeTicketId = ticketId;

        ticketPreviewUI.innerHTML = `
            <h3>${ticket.problem.title}</h3>
            <div class="ticket-details">
                <p><strong>Zgłaszający:</strong> ${ticket.user.name} (${ticket.user.department})</p>
                <p><strong>ID Komputera:</strong> ${ticket.user.desktopId}</p>
                <p><strong>Data:</strong> ${ticket.createdAt.toLocaleString('pl-PL')}</p>
            </div>
            <div class="ticket-description">
                <p>${ticket.problem.description}</p>
            </div>
            <div class="ticket-actions">
                <button id="accept-ticket-btn" class="action-btn accept">Akceptuj</button>
                <button id="reject-ticket-btn" class="action-btn reject">Odrzuć</button>
            </div>
        `;
        ticketPreviewUI.classList.add('active');
    }

    function hideTicketPreview() {
        gameState.activeTicketId = null;
        ticketPreviewUI.classList.remove('active');
        ticketPreviewUI.innerHTML = '<p class="no-preview">Wybierz ticket, aby zobaczyć podgląd.</p>';
    }

    function acceptTicket(ticketId) {
        document.getElementById('ticket-dashboard').style.display = 'none';
        document.getElementById('workspace-view').style.display = 'flex';
        const ticket = gameState.tickets.get(ticketId);
        renderWorkspace(ticket);
    }

    function rejectTicket(ticketId) {
        gameState.tickets.delete(ticketId);
        hideTicketPreview();
        renderTicketList();
    }

    function renderWorkspace(ticket) {
        const tool = ticket.problem.type;
        workspaceUI.innerHTML = ''; // Clear previous content

        switch (tool) {
            case 'user-management':
                renderUserManagementPanel(ticket.user);
                break;
            // Add other cases for 'software', 'hardware', 'network', 'server' later
            default:
                workspaceUI.innerHTML = `<p>Narzędzie dla typu "${tool}" nie zostało jeszcze zaimplementowane.</p>`;
                break;
        }
    }

    function renderUserManagementPanel(user) {
        const userData = USERS.find(u => u.id === user.id);
        if (!userData) {
            workspaceUI.innerHTML = `<p class="error">Błąd: Nie znaleziono użytkownika w bazie danych.</p>`;
            return;
        }

        const ticket = gameState.tickets.get(gameState.activeTicketId);
        const requiredAction = ticket ? ticket.problem.requiredAction : null;

        const permissionsList = userData.permissions.apps.map(app => `<li>${app}</li>`).join('');
        const roomsList = userData.permissions.rooms.map(room => `<li>${room}</li>`).join('');

        let permissionManagerHTML = '';
        if (requiredAction && (requiredAction.type === 'add-app-permission' || requiredAction.type === 'add-room-access')) {
            let options = [];
            let targetType = '';

            if (requiredAction.type === 'add-app-permission') {
                targetType = 'app';
                const userApps = userData.permissions.apps;
                options = APPLICATIONS.filter(app => !userApps.includes(app));
            } else { // add-room-access
                targetType = 'room';
                const userRooms = userData.permissions.rooms;
                options = ROOMS.filter(room => !userRooms.includes(room));
            }

            const optionsHTML = options.map(opt => `<option value="${opt}">${opt}</option>`).join('');

            permissionManagerHTML = `
                <div class="permission-manager">
                    <h4>Zarządzanie uprawnieniami</h4>
                    <p>Wymagane działanie: Nadaj dostęp do <strong>${requiredAction.target}</strong></p>
                    <div class="permission-controls">
                        <select id="permission-select" data-type="${targetType}">
                            <option value="">Wybierz uprawnienie...</option>
                            ${optionsHTML}
                        </select>
                        <button class="user-action-btn" data-action="grant-permission">Nadaj</button>
                    </div>
                </div>
            `;
        }

        workspaceUI.innerHTML = `
            <div class="user-management-panel">
                <div class="user-details-grid">
                    <div class="detail-item"><strong>Imię i nazwisko:</strong><span>${userData.name}</span></div>
                    <div class="detail-item"><strong>User ID:</strong><span>${userData.id}</span></div>
                    <div class="detail-item"><strong>Desktop ID:</strong><span>${userData.desktopId}</span></div>
                    <div class="detail-item"><strong>Adres IP:</strong><span>${userData.ipAddress}</span></div>
                    <div class="detail-item"><strong>Dział:</strong><span>${userData.department}</span></div>
                    <div class="detail-item"><strong>Status:</strong><span class="${userData.status === 'Aktywne' ? 'success' : 'error'}">${userData.status}</span></div>
                </div>
                <div class="user-permissions">
                    <div class="permission-block"><h4>Uprawnienia do aplikacji:</h4><ul>${permissionsList}</ul></div>
                    <div class="permission-block"><h4>Dostęp do pokoi:</h4><ul>${roomsList}</ul></div>
                </div>
                ${permissionManagerHTML}
                <div class="user-actions">
                    <h4>Akcje ogólne:</h4>
                    <button class="user-action-btn" data-action="reset-password">Resetuj hasło</button>
                    <button class="user-action-btn" data-action="unlock-account">Odblokuj konto</button>
                    <button class="user-action-btn" data-action="verify-2fa">Weryfikuj 2FA</button>
                </div>
            </div>`;
    }

    function solveTicket(ticketId) {
        showFeedbackMessage('Użytkownik: "Dziękuję, teraz działa!"', 'success');
        gameState.stats.completed++;
        gameState.tickets.delete(ticketId);
        updateStats();
        setTimeout(() => {
            document.getElementById('workspace-view').style.display = 'none';
            document.getElementById('ticket-dashboard').style.display = 'flex';
            hideTicketPreview();
            renderTicketList();
        }, 2000);
    }

    function showFeedbackMessage(message, type = 'info') {
        const feedbackElement = document.createElement('div');
        feedbackElement.className = `feedback-message ${type}`;
        feedbackElement.textContent = message;
        document.body.appendChild(feedbackElement);
        setTimeout(() => {
            feedbackElement.remove();
        }, 3900);
    }

    function handleWorkspaceClick(e) {
        if (!e.target.matches('.user-action-btn')) return;

        const action = e.target.dataset.action;
        const ticket = gameState.tickets.get(gameState.activeTicketId);
        if (!ticket) return;
        
        const requiredAction = ticket.problem.requiredAction;

        if (action === 'grant-permission') {
            const select = document.getElementById('permission-select');
            const selectedValue = select.value;

            if (!selectedValue) {
                showFeedbackMessage('Wybierz uprawnienie z listy.', 'warning');
                return;
            }

            if (requiredAction && (requiredAction.type === 'add-app-permission' || requiredAction.type === 'add-room-access') && selectedValue === requiredAction.target) {
                solveTicket(gameState.activeTicketId);
            } else {
                showFeedbackMessage(`Użytkownik: "To nie jest to, o co prosiłem."`, 'error');
            }
            return;
        }

        if (ticket.problem.solution.includes(action)) {
            solveTicket(gameState.activeTicketId);
        } else {
            showFeedbackMessage(`Użytkownik: "Niestety, to nie pomogło."`, 'error');
        }
    }

    // --- Event Listeners ---
    ticketListUI.addEventListener('click', (e) => {
        const ticketItem = e.target.closest('.ticket-item');
        if (ticketItem) {
            showTicketPreview(ticketItem.dataset.ticketId);
        }
    });

    ticketPreviewUI.addEventListener('click', (e) => {
        if (e.target.id === 'accept-ticket-btn') {
            acceptTicket(gameState.activeTicketId);
        }
        if (e.target.id === 'reject-ticket-btn') {
            rejectTicket(gameState.activeTicketId);
        }
    });

    backButton.addEventListener('click', () => {
        document.getElementById('workspace-view').style.display = 'none';
        document.getElementById('ticket-dashboard').style.display = 'flex';
        hideTicketPreview();
    });

    workspaceUI.addEventListener('click', handleWorkspaceClick);

    // --- Game Loop ---
    setInterval(generateTicket, TICKET_GENERATION_INTERVAL);
    generateTicket(); // Initial ticket
    updateStats();
});