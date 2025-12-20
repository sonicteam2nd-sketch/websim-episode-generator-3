// State management for interactive story mode
let conversationHistory = [];
let generationInProgress = false;
let isCurrentSessionInteractive = false;

export function getConversationHistory() {
    return conversationHistory;
}

export function clearConversationHistory() {
    conversationHistory.length = 0;
}

export function setConversationHistory(history) {
    conversationHistory = history;
}

export function pushToConversationHistory(message) {
    conversationHistory.push(message);
}

export function popConversationHistory() {
    if (conversationHistory.length > 0) {
        return conversationHistory.pop();
    }
    return null;
}

export function isGenerationInProgress() {
    return generationInProgress;
}

export function setGenerationInProgress(status) {
    generationInProgress = status;
}

export function isInteractiveSessionActive() {
    return isCurrentSessionInteractive;
}

export function setIsInteractiveSessionActive(status) {
    isCurrentSessionInteractive = status;
}