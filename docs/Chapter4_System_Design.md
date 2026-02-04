# Chapter 4: SYSTEM DESIGN

## 4.1 System Analysis Methods

### 4.1.1 Use Case Diagram

The system involves three primary actors: **User (Student/Visitor)**, **Admin**, and the **AI Service**.

*   **User Actions:**
    *   *View AR Overlay:* Points camera to see labels.
    *   *Scan Landmark:* Captures image for analysis.
    *   *Browse Events:* Checks schedule and clicks "Navigate".
    *   *Chat:* Asks questions to the AI assistant.
*   **Admin Actions:**
    *   *Login:* Authenticates via secure code.
    *   *Manage POIs:* Creates/Updates building coordinates.
    *   *Manage Events:* Schedules activities.
*   **AI Service:**
    *   *Process Image:* Returns markdown description.
    *   *Generate Directions:* Returns indoor navigation steps.

### 4.1.2 Data Flow Diagram (DFD)

**Level 0 (Context):**
Input (Camera/Sensors) -> [AR Campus System] -> Output (Overlay/Information).

**Level 1 (Decomposition):**
1.  **Sensor Input:** `navigator.geolocation` provides `(lat, lng)`. `deviceorientation` provides `(alpha, beta)`.
2.  **Position Processing:** The `ArOverlay` component compares User `(lat, lng)` with POI `(lat, lng)`.
3.  **Rendering Engine:**
    *   If `(POI_Bearing - User_Heading)` is within `FOV` (+/- 30 deg): Render Marker.
    *   Scale marker size based on `Distance`.
4.  **Vision Pipeline:**
    *   User captures frame -> `<canvas>` extraction.
    *   Base64 conversion -> API Request to Gemini.
    *   Response (JSON) -> Parse -> Display `AnalysisResult`.

## 4.2 System Design Method

### 4.2.1 Class Diagram / Component Architecture

Since this is a React functional application, we describe the Component Hierarchy:

*   **`App` (Root):** Manages Global State (`currentView`, `pois`, `events`, `userLocation`).
    *   **`CameraFeed`:** Handles `getUserMedia` stream.
    *   **`ArOverlay`:** Handles trigonometry logic and visual markers.
    *   **`CampusMap`:** 2D List/Grid view of locations.
    *   **`AdminDashboard`:** Forms for CRUD operations.
    *   **`Services/GeminiService`:** Static class/module for API interaction.
        *   `identifyLandmark(image): Promise<string>`
        *   `getIndoorDirections(start, end): Promise<Steps>`

### 4.2.2 Sequence Diagram (Landmark Identification)

1.  **User** -> clicks "Scan" button.
2.  **App** -> signals `CameraFeed` to capture frame.
3.  **CameraFeed** -> draws video frame to hidden Canvas -> exports Base64/JPEG.
4.  **App** -> calls `GeminiService.identifyLandmark(base64)`.
5.  **GeminiService** -> POST request to Google API Endpoint.
6.  **Google API** -> processes image -> returns text description.
7.  **GeminiService** -> returns formatted Markdown.
8.  **App** -> sets `AnalysisResult` state -> renders Modal.
9.  **User** -> reads description.

### 4.2.3 Activity Diagrams

#### 4.2.3.1 Student/User Activity Diagram
1.  **Start App**
2.  **Permission Request:** "Allow Camera?" & "Allow Location?"
    *   *If Denied:* Show Error Screen.
    *   *If Allowed:* Proceed.
3.  **Main Loop:**
    *   **State A (AR View):** Update Compass -> Update Overlay -> Wait for Interaction.
    *   **State B (Map View):** Show List -> Select Item -> Switch to State A (Navigation).
4.  **Capture:** User taps Scan -> Wait for Analysis -> View Result.

#### 4.2.3.2 Admin Activity Diagram
1.  **Access:** User clicks "Staff Login".
2.  **Auth:** User enters Code.
    *   *Validation:* Check against hardcoded hash/string.
3.  **Dashboard:**
    *   *Action:* Select Tab (POI vs Events).
    *   *Action:* Click "Add New".
    *   *Action:* Fill Form -> Click Save.
4.  **System:** Update State Array -> Trigger Re-render of lists.

#### 4.2.3.3 Super Admin Activity Diagram
*(Note: In the current version, Super Admin is merged with Admin, but theoretically represents database-level access).*
1.  **Login** -> **Select Campus** (Multi-tenant support) -> **Manage Admins** -> **View Global Analytics**.

### 4.2.4 Component Diagram

*   **`services/geminiService.ts`**: The bridge to external AI.
*   **`components/ArOverlay.tsx`**: The core "Engine" of the AR experience. Contains complex math logic.
*   **`components/AdminDashboard.tsx`**: The "Control Plane" for data entry.
*   **`types.ts`**: The "Data Contract" ensuring TypeScript interfaces (`POI`, `CampusEvent`) are consistent across the app.
