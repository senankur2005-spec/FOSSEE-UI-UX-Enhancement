# FOSSEE Workshop Booking Portal – UI/UX Redesign

This project is a modern UI/UX redesign of the FOSSEE workshop booking portal using React.  
The goal of this redesign was to improve usability, responsiveness, accessibility, and overall user experience while keeping the core functionality intact.

---

## Tech Stack

- React (Vite)
- JavaScript (ES6+)
- CSS (Custom styling)
- HTML5

---

## Project Objective

The original website had:
- Outdated UI
- Table-based layouts
- Poor mobile responsiveness
- Complex and cluttered forms

This redesign focuses on:
- Clean and modern UI
- Mobile-first design
- Improved user flow
- Better accessibility and readability

---

## Key Improvements

- Responsive design for mobile and desktop
- Card-based workshop listing
- Simplified and user-friendly registration form
- Sticky navigation bar for easy access
- Smooth scrolling navigation
- Improved spacing and visual hierarchy
- Real-time form validation feedback
- Auto-selection of workshop from cards (better UX)

---

## Design Principles Used

- **Simplicity** → Reduced clutter and unnecessary fields
- **Consistency** → Uniform layout and styling across components
- **Visual Hierarchy** → Clear headings, spacing, and CTA buttons
- **Accessibility** → Readable fonts, proper contrast, simple forms
- **User Flow Optimization** → Easy navigation from browsing → registration

---

## Responsiveness Strategy

- Mobile-first CSS design
- Flexible grid system using `auto-fit`
- Adaptive layouts for different screen sizes
- Optimized spacing and typography for small screens

---

## Trade-offs Made

- Simplified the form by reducing complexity from the original version
- Did not implement backend authentication (focus was on UI/UX)
- Focused more on usability rather than feature expansion

---

## Challenges Faced

- Converting a complex table-based form into a clean UI
- Ensuring responsiveness across different screen sizes
- Improving user flow without backend changes

**Solution:**
- Broke UI into reusable React components
- Used flexible layout techniques
- Focused on minimal and intuitive design

---

## Before Screenshots

The following screenshots are taken from the original Django-based workshop booking system provided in the repository.

### Login Page
![Before Login](Sreenshots/Before-Log-in.png)

### Registration Page
![Before Register](Screenshots/Before-Registration-form.png)


---

## After Screenshots

The following screenshots show the redesigned UI built using React.

### Desktop View
![After Desktop](Screenshots/After-Home-page.png)

### Registration Form
![After Form](Screenshots/After-Registration-form.png)

### Mobile View
![After Mobile](Screenshots/Mobile-Home-page-1.png)
![After Mobile](Screenshots/Mobile-Home-page-2.png)

### Mobile Form
![After Mobile Form](Screenshots/Mobile_Registration_page.png)

---

## Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/senankur2005-spec/fossee-ui-ux-redesign.git

2. Navigate to project:
cd fossee-ui-ux-redesign

3. Install dependencies:
npm install

4. Run the project:
npm run dev

5. Open in the browser:
http://localhost:5173
