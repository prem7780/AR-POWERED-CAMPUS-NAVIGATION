# Chapter 3: SYSTEM ANALYSIS

## 3.1 Problem Definition

The "Digital Divide" in campus navigation creates a poor user experience. 
*   **Scenario:** A visiting parent stands in the central quad. They see four brick buildings. They have a paper map, but they don't know which direction is North. They want to find the "Admissions Office".
*   **Current Solution:** They must walk up to each building to read the plaque, or ask a passerby.
*   **Proposed Solution:** They open the CampusAR link. They hold up their phone. An overlay appears above the correct building saying "Admissions Office - 50m".

The problem is defined as a lack of **Immediate Spatial Context**. Information exists, but it is not linked to the user's physical reality.

## 3.2 Feasibility Study

### 3.2.1 Technical Feasibility
The project relies on standard web technologies that have reached maturity:
*   **Camera Access:** Supported by 99% of mobile browsers via `navigator.mediaDevices`.
*   **AI Latency:** The Gemini Flash model is optimized for speed, offering sub-2-second response times, which is acceptable for a "Scan and Analyze" feature.
*   **Compute Power:** Computer Vision logic is offloaded to the Cloud (Google API), meaning the user's phone does not need a high-end processor, making the app accessible on budget devices.

**Conclusion:** The project is technically feasible with high compatibility.

### 3.2.2 Operational Feasibility
*   **Ease of Use:** The interface mimics standard camera apps (Instagram/Snapchat), which users are already familiar with.
*   **Admin Maintenance:** The Dashboard is designed with simple forms. If university staff can fill out a Google Form, they can manage this app. No coding knowledge is required for day-to-day operations.

**Conclusion:** The system fits easily into existing operational workflows.

## 3.3 Functional Requirements

1.  **Sensor Fusion:** The system must simultaneously read GPS, Compass, and Camera data without crashing the browser tab.
2.  **Distance Calculation:** The system must implement the Haversine formula to calculate the distance between the user and stored POIs in real-time.
3.  **Field of View (FOV) Rendering:** The system must calculate which POIs are currently "visible" based on the phone's heading and only render markers for those items (culling off-screen data).
4.  **Data Persistence:** The system must allow the addition of new data (POIs/Events) that persists during the session (and in a production environment, writes to a database).
5.  **Secure Access:** The Admin module must prevent unauthorized access via a code/token mechanism.

## 3.4 Non-Functional Requirements

1.  **Performance:** The AR overlay must render at a minimum of 30 FPS (Frames Per Second) to prevent motion sickness or lag.
2.  **Accuracy:**
    *   GPS Accuracy: Typically 5-10 meters outdoors.
    *   Compass Accuracy: +/- 10 degrees.
    *   AI Confidence: Should identify clear landmarks with >90% relevance.
3.  **Responsiveness:** The UI must adapt to Portrait and Landscape modes and handle dynamic notches/status bars on modern phones.
4.  **Privacy:** The application must request explicit permissions for sensors. It must not store biometric data or video feeds.
5.  **Availability:** The system relies on an internet connection for AI features but should cache static map data for offline viewing of known locations.
