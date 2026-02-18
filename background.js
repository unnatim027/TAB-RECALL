// Tab Recall - Background Service Worker

const REMINDER_CHECK_INTERVAL = 60000; // Check every minute
const STORAGE_KEY = 'tabrecall_tabs';
const REMINDERS_KEY = 'tabrecall_reminders';

// Check for due reminders
async function checkReminders() {
  const now = Date.now();
  
  try {
    const result = await chrome.storage.local.get(REMINDERS_KEY);
    const reminders = result[REMINDERS_KEY] || {};
    
    for (const [id, reminder] of Object.entries(reminders)) {
      if (reminder.scheduledTime && reminder.scheduledTime <= now) {
        // Show notification
        await showReminderNotification(reminder.tab);
        
        // Remove from reminders
        delete reminders[id];
        
        // Update tab to remove reminder
        await removeReminderFromTab(reminder.tab.id);
      }
    }
    
    // Save updated reminders
    await chrome.storage.local.set({ [REMINDERS_KEY]: reminders });
    
  } catch (e) {
    console.error('Error checking reminders:', e);
  }
}

// Show notification for a reminder
async function showReminderNotification(tab) {
  const title = '⏰ Tab Recall Reminder';
  const message = `${tab.title}\n\n${tab.reason}`;
  const icon = 'icons/icon128.png';
  
  // Create notification
  await chrome.notifications.create({
    type: 'basic',
    iconUrl: icon,
    title: title,
    message: message,
    priority: 2,
    requireInteraction: true
  });
  
  // Also show an badge to indicate reminder
  chrome.action.setBadgeText({ text: '!' });
  chrome.action.setBadgeBackgroundColor({ color: '#f78166' });
  
  // Clear badge after 5 seconds
  setTimeout(() => {
    chrome.action.setBadgeText({ text: '' });
  }, 5000);
}

// Remove reminder from saved tab
async function removeReminderFromTab(tabId) {
  const result = await chrome.storage.local.get(STORAGE_KEY);
  const tabs = result[STORAGE_KEY] || [];
  
  const updatedTabs = tabs.map(tab => {
    if (tab.id === tabId) {
      return { ...tab, reminderAt: null };
    }
    return tab;
  });
  
  await chrome.storage.local.set({ [STORAGE_KEY]: updatedTabs });
}

// Handle notification click
chrome.notifications.onClicked.addListener((notificationId) => {
  // Could handle notification click to open the tab
  console.log('Notification clicked:', notificationId);
});

// Check for reminders periodically
setInterval(checkReminders, REMINDER_CHECK_INTERVAL);

// Also check immediately on startup
checkReminders();

// Handle extension installation
chrome.runtime.onInstalled.addListener(() => {
  console.log('Tab Recall extension installed');
  checkReminders();
});
