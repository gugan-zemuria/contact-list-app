# Contact List App

A simple, responsive web application for managing your personal contacts. Built with HTML, CSS, and JavaScript.

## Features

- **Add Contacts**: Store contact names and phone numbers
- **Search Functionality**: Find contacts by name or phone number
- **Delete Contacts**: Remove unwanted contacts with a single click
- **Letter Statistics**: View contact distribution by first letter
- **Local Storage**: All data persists in your browser's local storage
- **Responsive Design**: Works on desktop and mobile devices



## Usage

### Adding a Contact
1. Enter the contact's name in the "Name" field
2. Enter a 10-digit phone number in the "PhoneNumber" field
3. Click the "Add" button

### Searching Contacts
- Use the search box to find contacts by name or phone number
- Results update in real-time as you type

### Removing Contacts
- Click the "remove" button on any contact card to delete it

### Viewing Statistics
- The left sidebar shows how many contacts you have for each letter of the alphabet

## Technical Details

### File Structure
```
├── index.html      # Main HTML structure
├── main.js         # JavaScript functionality
├── style.css       # Styling and layout
└── README.md       # This file
```

### Data Storage
- Uses browser's `localStorage` to persist contact data
- No external database required
- Data remains available between browser sessions

### Input Validation
- Phone numbers must be exactly 10 digits
- Non-numeric characters are automatically filtered from phone input
- Both name and phone number are required fields

## Browser Compatibility

This application works in all modern browsers that support:
- ES6 JavaScript features
- CSS Grid and Flexbox
- Local Storage API
