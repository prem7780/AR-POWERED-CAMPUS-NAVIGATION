# Chapter 7: SCREENSHOTS

*(Note: In a printed report, actual images would be inserted here. Below are descriptions of the implemented screens.)*

## 7.1 Home / Landing Page (AR View)
The primary interface. The background is the live camera feed. A "Glassmorphism" HUD (Heads Up Display) at the top shows the current Compass Heading (e.g., "NE 45°") and a Mini-Radar showing dots representing nearby buildings. At the bottom, a large, glowing "Scan" button invites the user to capture landmarks.

## 7.2 Registration / Login Page
A secure, dark-themed modal overlay. It features a lock icon, a password input field that masks characters, and a "Secure Connection" indicator. The background is dimmed to focus attention on the login form.

## 7.3 Campus Map Page
A 2D graphical representation of the campus. It lists "Nearby Locations" in a scrollable card list below the map visualization. Each card shows the distance (e.g., "120m") and an icon representing the category (Academic vs Facility).

## 7.4 Student/User Dashboard (Navigation)
When a user selects a destination, the AR View updates. A specific marker on the screen pulses (animates), and a line connects the label to the visual anchor point. A "Distance" counter updates in real-time.

## 7.5 Feedback Form Page (POI Entry)
Part of the Admin Dashboard. A structured form allows the admin to input "Building Name", "Category" (Dropdown), "Heading", and "Distance".

## 7.6 Grievance Submission Page (Event Entry)
A form in the Admin Dashboard allowing the creation of events. Fields include Title, Date, Time, and a dropdown to select the Location (linked to existing POIs).

## 7.7 Submission History / Tracking Page
The "Existing Locations" list in the Admin Dashboard. It shows a summary of all data entered into the system, with "Delete" buttons (Trash icon) for management.

## 7.8 Anonymous Form Fill Page (AI Scanner)
The "Analysis Result" modal. After scanning a building, this card slides up from the bottom. It displays the captured image and the AI-generated Markdown description (e.g., "### Science Hall. This building houses the chemistry labs...").

## 7.9 Admin Dashboard
The main control center. It features a Tab switcher ("Locations" vs "Events"), a search bar at the top, and statistics showing the total count of items.

## 7.10 Admin Submission Detail / Response Page
When an Admin successfully adds an item, the list updates instantly with a visual animation (slide-in), confirming the submission.

## 7.11 Analytics Dashboard
The "Mini Radar" in the AR view acts as a real-time visual analytic tool, showing the density of POIs around the user.

## 7.12 Super Admin Dashboard
Conceptually represented by the code structure in `constants.ts`, where the initial mock data is defined, representing the "Global State" of the application.
