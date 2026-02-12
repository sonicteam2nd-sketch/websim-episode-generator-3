let roleplayHistory = [];
let isAiTyping = false;

export function getRoleplayHistory() {
    return roleplayHistory;
}

export function setRoleplayHistory(history) {
    roleplayHistory = history;
}

export function clearRoleplayHistory() {
    roleplayHistory = [];
}

export function pushToRoleplayHistory(message) {
    roleplayHistory.push(message);
}

export function isAiCurrentlyTyping() {
    return isAiTyping;
}

export function setAiTyping(typing) {
    isAiTyping = typing;
}

export function isSpectatorModeActive() {
    return localStorage.getItem('rp-spectator-active') === 'true';
}

export function setSpectatorModeActive(active) {
    localStorage.setItem('rp-spectator-active', active);
}