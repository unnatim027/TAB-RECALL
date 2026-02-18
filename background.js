// Tab Recall - Background Service Worker

const REMINDER_CHECK_INTERVAL = 30000; // Check every 30 seconds (faster)
const STORAGE_KEY = 'tabrecall_tabs';
const REMINDERS_KEY = 'tabrecall_reminders';

// Check for due reminders
async function checkReminders() {
  const now = Date.now();
  
  try {
    const result = await chrome.storage.local.get(REMINDERS_KEY);
    const reminders = result[REMINDERS_KEY] || {};
    
    const remindersToDelete = [];
    
    for (const [id, reminder] of Object.entries(reminders)) {
      if (reminder.scheduledTime && reminder.scheduledTime <= now) {
        // Show notification
        await showReminderNotification(reminder.tab);
        
        // Mark for deletion
        remindersToDelete.push(id);
        
        // Update tab to remove reminder
        await removeReminderFromTab(reminder.tab.id);
      }
    }
    
    // Remove triggered reminders
    for (const id of remindersToDelete) {
      delete reminders[id];
    }
    
    // Save updated reminders
    if (remindersToDelete.length > 0) {
      await chrome.storage.local.set({ [REMINDERS_KEY]: reminders });
    }
    
  } catch (e) {
    console.error('Error checking reminders:', e);
  }
}

// Show notification for a reminder
async function showReminderNotification(tab) {
  const title = '⏰ Tab Recall Reminder';
  const message = `${tab.title}\n\n${tab.reason}`;
  
  // Create notification without custom icon (use default)
  try {
    await chrome.notifications.create({
      type: 'basic',
      iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiB2aWV3Qm94PSIwIDAgMTI4IDEyOCI+PHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIHJ4PSIyNCIgZmlsbD0iIzBkMTExNyIvPjxjaXJjbGUgY3g9IjY0IiBjeT0iNjQiIHI9IjMyIiBmaWxsPSIjNThhNmZmIi8+PHBhdGggZD0iTTU2IDUyaDI0bC04LTggMTIgMTJsOC04IiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjMiIGZpbGw9Im5vbmUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvc3ZnPg==',
      title: title,
      message: message,
      priority: 2,
      requireInteraction: true
    });
    
    // Also show badge to indicate reminder
    chrome.action.setBadgeText({ text: '!' });
    chrome.action.setBadgeBackgroundColor({ color: '#f78166' });
    
    // Clear badge after 10 seconds
    setTimeout(() => {
      chrome.action.setBadgeText({ text: '' });
    }, 10000);
    
    console.log('Notification shown for:', tab.title);
  } catch (e) {
    console.error('Error showing notification:', e);
  }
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

// Handle notification click - open the tab
chrome.notifications.onClicked.addListener(async (notificationId) => {
  // Get all reminders and find the one that was clicked
  const result = await chrome.storage.local.get(REMINDERS_KEY);
  const reminders = result[REMINDERS_KEY] || {};
  
  for (const [id, reminder] of Object.entries(reminders)) {
    if (reminder.tab && reminder.tab.url) {
      await chrome.tabs.create({ url: reminder.tab.url });
      break;
    }
  }
  
  // Clear the notification
  chrome.notifications.clear(notificationId);
});

// Keep service worker alive with alarms
chrome.alarms.create('checkReminders', { periodInMinutes: 0.5 });

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'checkReminders') {
    checkReminders();
  }
});

// Also check on startup
chrome.runtime.onStartup.addListener(() => {
  checkReminders();
});

// Handle extension installation/update
chrome.runtime.onInstalled.addListener(() => {
  console.log('Tab Recall extension installed');
  checkReminders();
});

// Initial check (in case service worker was killed)
checkReminders();
