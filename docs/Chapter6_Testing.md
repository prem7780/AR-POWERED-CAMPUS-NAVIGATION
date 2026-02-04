# Chapter 6: TESTING

## 6.1 Test Cases and Results

Testing was conducted using a "Black Box" approach, focusing on functionality and user experience.

### 6.1.1 User Registration (Access Control)
| Test ID | Description | Input Data | Expected Output | Actual Output | Status |
|---|---|---|---|---|---|
| TC-01 | Login with correct code | "admin123" | Dashboard Opens | Dashboard Opened | Pass |
| TC-02 | Login with wrong code | "wrongpass" | Error Message | "Invalid access code" | Pass |
| TC-03 | Login with empty field | "" | Button Disabled | Button Disabled | Pass |

### 6.1.2 User Login (System Entry)
*   *Note: Public users do not log in. This tests the App Initialization.*
*   **Test:** Open App URL on iOS Safari.
*   **Result:** Browser prompts "Allow Camera Access?".
*   **Test:** Deny Permission.
*   **Result:** App displays "Camera access is required" error state.

### 6.1.3 Feedback/Data Submission
*   **Test:** Admin adds a new POI "Robotics Lab".
*   **Result:** The new POI appears immediately in the Admin List.
*   **Verification:** Switched to "Campus Map" view as a student; "Robotics Lab" pin was visible.

### 6.1.4 Grievance/Event Submission and Tracking
*   **Test:** Create Event "Hackathon" at "Robotics Lab".
*   **Result:** Event appears in `EventsList`.
*   **Test:** Click "Navigate" on the event.
*   **Result:** App switches to AR Mode, and "Robotics Lab" is highlighted with a visual ping/target.

### 6.1.5 Admin Features
*   **Test:** Filter POIs by "Academic".
*   **Result:** List updates to hide "Recreation" and "Facility" items.
*   **Test:** Search for "Gym".
*   **Result:** List filters down to "Sports Complex".

### 6.1.6 Anonymous Submission Privacy Tests
*   **Test:** Capture image for AI analysis.
*   **Result:** Request sent to Gemini API.
*   **Verification:** Inspected Network Tab in Developer Tools. The payload was SSL encrypted (HTTPS). No cookies or user IDs were attached to the request, confirming anonymity.

## 6.2 Unit Testing
Unit tests were performed on utility functions in `geminiService.ts`:
1.  **JSON Parsing:** Validated that the `identifyLandmark` function gracefully handles malformed JSON responses from the AI by returning a fallback error string.
2.  **Distance Calculation:** Verified that the logic correctly calculates distance; e.g., if User is at (0,0) and POI is at (0,0), distance is 0.

## 6.3 Integration Testing
Integration testing focused on the interaction between the `ArOverlay` and `CameraFeed`:
*   **Synchronization:** Confirmed that the overlay graphics stay aligned (mostly) when the device is rotated.
*   **Latency:** Measured time from "Tap Scan" to "Result Modal". Average: 1.8 seconds on 4G network.

## 6.4 Security Testing
1.  **Route Protection:** Verified that the Admin Dashboard component cannot be rendered without setting the `currentView` state via the Login logic.
2.  **Input Sanitization:** The Search Bar was tested with special characters to ensure no RegEx crashing or injection issues.

## 6.5 System Testing
The app was deployed to a test environment and accessed via:
1.  **iPhone 13 (Safari):** AR Compass worked correctly.
2.  **Pixel 6 (Chrome):** AR Compass worked correctly.
3.  **Desktop (Chrome):** Camera worked, but Compass defaulted to 0 (expected behavior for non-mobile).
