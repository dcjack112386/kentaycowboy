# Kentay Cowboy Artist Website - HTML/JavaScript Version

A pure HTML/JavaScript version of the Kentay Cowboy country rap artist website with orange/brown styling, fan interactions, and booking capabilities.

## Features

- **Pure HTML/CSS/JavaScript** - No build process required
- **Responsive Design** - Works on desktop and mobile
- **Interactive Pages**:
  - Home page with hero section and news
  - About page with artist biography
  - Music page with player and discography
  - Videos page with music video gallery
  - Tour dates with upcoming shows
  - Merchandise store
  - Fan blog with message board
  - Booking request form
- **Newsletter Signup** - Collect email addresses
- **Country Theme** - Orange and brown color palette
- **Modern UI** - Uses Tailwind CSS and Lucide icons

## How to Run Locally

### Option 1: Simple File Opening
1. Download all files from the `public` folder
2. Open `index.html` in any modern web browser
3. The website will work immediately - no setup required!

### Option 2: Local Web Server (Recommended)
For the best experience, especially if you plan to test forms or make modifications:

#### Using Python (if installed):
```bash
# Navigate to the public folder
cd public

# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Open browser to http://localhost:8000
```

#### Using Node.js (if installed):
```bash
# Install a simple server globally
npm install -g http-server

# Navigate to public folder and run
cd public
http-server

# Open browser to displayed URL (usually http://localhost:8080)
```

#### Using PHP (if installed):
```bash
cd public
php -S localhost:8000

# Open browser to http://localhost:8000
```

## File Structure

```
public/
├── index.html          # Main HTML file with all pages
├── styles.css          # Custom CSS with country theme
├── scripts.js          # JavaScript functionality
└── README.md          # This file
```

## Features Explanation

### Data Storage
- All data is stored in browser memory (JavaScript variables)
- Fan messages, newsletter signups, and booking requests are saved during the session
- Data resets when you refresh the page (perfect for testing)

### Interactive Elements
- **Newsletter Signup**: Collects emails and shows success messages
- **Fan Messages**: Visitors can write messages that appear on the fan blog
- **Music Player**: Interactive player controls (demo only)
- **Booking Form**: Complete booking request form with validation
- **Mobile Navigation**: Responsive menu for mobile devices

### Styling
- Uses Tailwind CSS via CDN for rapid styling
- Custom country theme with orange/brown colors
- Wood pattern backgrounds and country-style fonts
- Professional card-based layout

## Customization

### Colors
Edit the CSS variables in `styles.css` to change the color scheme:
```css
:root {
  --country-orange: hsl(32, 95%, 44%);
  --country-brown: hsl(30, 69%, 40%);
  /* ... other colors */
}
```

### Content
- Modify page content in the JavaScript functions in `scripts.js`
- Update images by changing the Unsplash URLs to your own images
- Add new pages by creating new functions and updating the navigation

### Functionality
- All interactive features are in `scripts.js`
- Easy to modify form handling, data storage, and page navigation
- No complex build process - just edit and refresh!

## Why HTML/JavaScript?

This version is perfect for:
- **Easy Local Development** - No Node.js, build tools, or complex setup
- **Quick Testing** - Just open in browser and see changes immediately
- **Learning** - Clear, readable code structure
- **Deployment** - Can be hosted on any static file server
- **Debugging** - Use browser developer tools easily

## Browser Support

Works in all modern browsers including:
- Chrome/Edge/Safari (latest versions)
- Firefox (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Next Steps

If you want to add real backend functionality:
1. Keep this HTML/CSS/JavaScript structure
2. Replace the in-memory data storage with API calls to your backend
3. Add real form submissions to your server
4. Integrate with actual music streaming services
5. Connect to a real database for persistent data

The clean separation between frontend and backend makes this easy to extend!