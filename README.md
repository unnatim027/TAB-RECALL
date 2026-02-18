# Tab Recall - Chrome Extension

A Chrome extension that helps you remember why you opened a tab, with optional reminders!

## Features

- **Save tabs with reasons**: When you open a tab but don't have time to read it yet, save it with a note explaining why you opened it
- **Set reminders**: Choose to be reminded after 15 minutes, 1 hour, 2 hours, 6 hours, or tomorrow
- **Never forget**: Get notified when it's time to revisit your saved tabs
- **Persistent storage**: Your saved tabs are stored locally and persist across browser sessions

## Installation

### Method 1: Load Unpacked Extension (Recommended for Development)

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right corner)
3. Click **Load unpacked**
4. Select the `extension` folder from this project
5. The extension icon will appear in your toolbar

### Method 2: Package as CRX (For Distribution)

1. Go to `chrome://extensions/`
2. Enable Developer mode
3. Click **Pack extension**
4. Select the `extension` folder
5. A `.crx` file will be created in the folder

## Usage

1. **Save a tab**:
   - Click the Tab Recall icon in your toolbar
   - The current tab's info is auto-filled
   - Enter why you're saving this tab
   - Optionally set a reminder time
   - Click "Save Tab"

2. **View saved tabs**:
   - Click the Tab Recall icon
   - All your saved tabs are listed below

3. **Open a tab**:
   - Click the 🔗 button on any saved tab

4. **Delete a tab**:
   - Click the 🗑️ button on any saved tab

5. **Get reminded**:
   - When your reminder time arrives, you'll get a browser notification
   - Click the notification to be taken to the saved tab

## Files

```
extension/
├── manifest.json    # Extension configuration
├── popup.html       # Extension popup UI
├── popup.js         # Popup logic
├── background.js    # Background service worker for notifications
├── icons/
│   └── icon.svg     # Extension icon
└── README.md        # This file
```

## Permissions

- **Storage**: For saving your tabs locally
- **Notifications**: For reminder notifications
- **Tabs**: For accessing current tab information
- **ActiveTab**: For getting details about the active tab

## Privacy

All data is stored locally on your device. No data is sent to any external servers.
