# 🎬 MovieMania - Movie Ticket Booking Website

A modern, responsive movie ticket booking website with a sleek dark theme and interactive user interface. Built with HTML, CSS, and JavaScript.

## ✨ Features

### 🎯 Core Functionality

- **Movie Browsing** - Explore currently running and favorite movies
- **Advanced Search** - Filter movies by title in real-time
- **Booking System** - Complete ticket booking with seat selection
- **Theater Selection** - Choose from multiple cinema locations
- **Date & Time Selection** - Pick your preferred showtime
- **Seat Visualization** - Interactive theater seat grid with real-time feedback
- **Booking Confirmation** - Detailed confirmation page with ticket details
- **Feedback System** - User feedback form for suggestions and complaints

### 🎨 Design Features

- **Dark Theme** - Modern dark mode with cyan and purple accents
- **Responsive Layout** - Fully optimized for desktop, tablet, and mobile
- **Smooth Animations** - Elegant transitions and entrance effects
- **Interactive Elements** - Hover effects and visual feedback
- **Premium UI/UX** - Professional gradients, shadows, and spacing

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Custom CSS with responsive design
- **Storage**: LocalStorage for booking persistence
- **Icons**: Unicode emojis for visual appeal

## 📁 Project Structure

```
MovieWebsite/
├── index.html                 # Main website page
├── confirmation.html          # Booking confirmation page
├── style.css                  # Comprehensive styling
├── script.js                  # JavaScript functionality
├── README.md                  # This file
└── images/                    # Movie poster images
    ├── Thamma.jpg
    ├── Kantara.jpg
    ├── movie1.jpeg
    ├── movie2.jpg
    ├── movie3.webp
    └── movie4.jpg
```

## 🎬 Sections & Components

### Header

- Logo with branding
- Real-time search bar to filter movies

### Hero Section

- Featured movie banner
- Large call-to-action button
- Responsive image with overlay text

### Movie Sections

- **Now Running** - Currently available movies
- **Favorite** - Popular/favorite movies
- Interactive movie cards with booking buttons

### Booking Modal

- Clean, centered modal interface
- Theater location selection
- Date picker
- Show time selection
- Interactive seat grid (8x5)
- Real-time price calculation
- Booking summary with total

### Seat Selection

- Color-coded seat states:
  - 🟦 Blue - Available seats
  - 🟪 Purple - Selected seats
  - 🟩 Gray - Booked seats
- Legend showing seat types
- Theater-style grid layout
- Smooth hover animations

### Testimonials Section

- Customer reviews and ratings
- Responsive card layout

### Feedback Section

- Feedback form with validation
- Contact information collection
- Message submission

### Footer

- Copyright information
- Social media links

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required

### Installation

1. Clone or download the project files
2. Ensure all image files are in the `images/` folder
3. Open `index.html` in your web browser

```bash
# Simply open in browser
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

## 📖 Usage Guide

### Searching Movies

1. Click the search bar at the top
2. Type a movie title
3. Results filter automatically

### Booking Tickets

1. Click "Book Now" on any movie
2. Select theater location from dropdown
3. Pick a date using the date picker
4. Choose your preferred show time
5. Click on seats to select (multiple seats allowed)
6. View total price in real-time
7. Click "Confirm Booking" to proceed
8. Review booking details on confirmation page

### Seat Selection

- Available seats are blue - click to select
- Selected seats turn purple with glow effect
- Booked seats are grayed out (non-interactive)
- Selected seats scale up on hover
- Use legend to understand seat states

### Submitting Feedback

1. Scroll to feedback section
2. Enter your name and email
3. Write your feedback message
4. Click "Submit Feedback"
5. Confirmation message appears

## 🎨 Color Scheme

| Color      | Hex Code | Usage                      |
| ---------- | -------- | -------------------------- |
| Cyan       | #00bfff  | Primary accent, highlights |
| Purple     | #8a2be2  | Secondary accent, labels   |
| Dark Gray  | #1b1b1b  | Card backgrounds           |
| Light Gray | #d4d4d4  | Text content               |
| Very Dark  | #0a0a0a  | Page background            |

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 500px

## ✨ CSS Features

### Animations

- `fadeIn` - Fade entrance animation
- `slideUp` - Slide up entrance animation
- `slideDown` - Slide down entrance animation
- Cubic-bezier timing functions for natural motion

### Effects

- Gradient backgrounds (linear and radial)
- Box shadows with layering
- Backdrop filter blur
- Text shadows for depth
- Inset shadows for dimension

### Interactive States

- Hover effects on buttons and cards
- Focus states on form inputs
- Active states on seats
- Smooth transitions (0.3s - 0.6s)

## 🔧 Customization

### Change Colors

Edit the CSS color variables in `style.css`:

- Primary accent: `#00bfff` (cyan)
- Secondary accent: `#8a2be2` (purple)

### Modify Movies

Edit the movie grid in `index.html`:

```html
<div class="movie-card">
  <img src="images/your-image.jpg" alt="Movie Title" />
  <h3>Movie Title</h3>
  <button class="btn" onclick="openBooking('Movie Title')">Book Now</button>
</div>
```

### Add More Seats

Change the seat generation in `script.js`:

```javascript
for (let i = 1; i <= 40; i++) {  // Change 40 to desired number
```

### Update Theater Options

Edit the theater dropdown in `index.html`:

```html
<select id="theater" class="booking-select">
  <option>Your Theater 1</option>
  <option>Your Theater 2</option>
  <option>Your Theater 3</option>
</select>
```

## 💾 Data Persistence

Booking data is stored in browser's LocalStorage:

- Persists across browser sessions
- Transferred to confirmation page
- Can be cleared by browser cache

## 🐛 Browser Compatibility

| Browser | Support    |
| ------- | ---------- |
| Chrome  | ✅ Full    |
| Firefox | ✅ Full    |
| Safari  | ✅ Full    |
| Edge    | ✅ Full    |
| Opera   | ✅ Full    |
| IE 11   | ⚠️ Limited |

## 📚 Code Structure

### JavaScript Functions

| Function                 | Purpose                     |
| ------------------------ | --------------------------- |
| `openBooking(movieName)` | Opens booking modal         |
| `closeBooking()`         | Closes booking modal        |
| `generateSeats()`        | Creates seat grid           |
| `toggleSeat(seat)`       | Selects/deselects seats     |
| `updatePrice()`          | Updates total price         |
| `confirmBooking()`       | Confirms and saves booking  |
| `submitFeedback(e)`      | Handles feedback submission |

### CSS Sections

- **Global Styles** - Base styles and typography
- **Header** - Navigation and branding
- **Hero Section** - Featured movie banner
- **Movie Grid** - Movie card layouts
- **Modal** - Booking modal styling
- **Seat Selection** - Theater seat grid
- **Booking Form** - Input fields and selections
- **Confirmation** - Confirmation page styling
- **Footer** - Bottom navigation
- **Responsive** - Mobile and tablet adjustments

## 🎯 Performance

- **Lightweight** - No external dependencies
- **Fast Loading** - Optimized CSS and JavaScript
- **Smooth Animations** - GPU-accelerated transforms
- **Efficient Storage** - LocalStorage for quick data access

## 🔐 Features & Security Notes

- Form validation for date and seat selection
- LocalStorage used for client-side data only
- No sensitive data transmitted
- Input sanitization on feedback form

## 🚀 Future Enhancements

- Backend integration for real ticket booking
- User authentication and accounts
- Payment gateway integration
- Email confirmation system
- Ticket QR code generation
- Admin panel for managing movies and theaters
- Real-time seat availability updates
- Booking history and cancellation

## 📞 Support

For issues or questions:

1. Check the code comments
2. Review the feature sections above
3. Test in different browsers
4. Clear cache and reload

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Development

### Tested On

- Chrome 120+
- Firefox 121+
- Safari 17+
- Edge 120+

### Last Updated

November 17, 2025

### Version

1.0.0

---

**Enjoy your movie ticket booking experience with MovieMania! 🎬🍿**
