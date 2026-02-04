# Chapter 5: IMPLEMENTATION

## 5.1 Tools and Technologies Used

The implementation utilizes a robust, modern frontend stack to ensure performance and developer experience.

*   **Core Framework: React 19**
    *   Utilizes the latest Concurrent features and Hooks (`useState`, `useEffect`, `useMemo`, `useCallback`) for efficient state management without external libraries like Redux.
*   **Language: TypeScript**
    *   Ensures type safety, critical for handling geolocation coordinates (numbers) and API responses (complex JSON objects).
*   **Styling: Tailwind CSS**
    *   Utility-first CSS framework allowing for "Glassmorphism" effects (backdrops, blurs) essential for the AR Overlay UI to ensure text is readable over camera feeds.
*   **Icons: Lucide React**
    *   Lightweight, vector-based icons for UI elements (Camera, Map, Settings).
*   **AI Integration: Google GenAI SDK**
    *   `@google/genai`: The official client library for interacting with Gemini models.
*   **Markdown Rendering: `react-markdown`**
    *   Used to safely render the rich text responses from the AI.

## 5.2 Module Implementation

### 5.2.1 User Management (Authentication)
*   **Module:** `LoginScreen.tsx`
*   **Implementation:** A secure overlay that intercepts access to the Admin Dashboard.
*   **Logic:** It implements a simulated asynchronous verification (using `setTimeout`) to mimic a server request. The secure code is validated, and upon success, the `App.tsx` state switches `currentView` to `ADMIN`.

### 5.2.2 Feedback / POI Management
*   **Module:** `AdminDashboard.tsx` (POIs Tab)
*   **Implementation:** Provides a form to input Building Name, Description, Category, Heading, and Distance.
*   **Logic:** Utilizes local state to simulate CRUD operations. When a POI is added, it is pushed to the `pois` array in the main `App` component. This immediately updates the AR Overlay, demonstrating the "Real-time" nature of the system.
*   **Search/Filter:** Implemented using Javascript's `.filter()` method to allow admins to quickly find specific locations by name or category.

### 5.2.3 Grievance / Event Management
*   **Module:** `AdminDashboard.tsx` (Events Tab)
*   **Implementation:** Allows scheduling of events linked to locations.
*   **Logic:** Events serve as temporal metadata for POIs. When a student views the `EventsList`, they can click "Navigate", which performs a reverse lookup of the `locationName` against the `pois` database to set the navigation target.

### 5.2.4 Anonymous Forms / AR Scanning Module
*   **Module:** `services/geminiService.ts` & `CameraFeed.tsx`
*   **Implementation:** This is the core "Anonymous" interaction. Users do not need to log in to scan.
*   **Privacy Logic:** The image is captured in memory (RAM), sent to the API, analyzed, and then discarded. No image data is persisted on any server database, satisfying privacy requirements for anonymous usage.

### 5.2.5 Admin Dashboard Module
*   **Implementation:** A responsive, tabbed interface.
*   **Key Feature:** Integration of the `Search` and `Filter` components. The dashboard dynamically renders lists based on the `searchTerm` state, providing instant feedback.

### 5.2.6 Super Admin Module
*(Represented by the underlying codebase structure)*
*   **Logic:** The architecture allows for the `pois` and `events` arrays to be fetched from a remote database (Supabase/Firebase) in the future, which would constitute the "Super Admin" backend control.

### 5.2.7 Analytics and Reports
*   **Implementation:** The Admin Dashboard displays counters (e.g., "Existing Locations (12)").
*   **Future Scope:** Implementing specific tracking for "Most Scanned Building" would involve sending an analytics event whenever `identifyLandmark` is called successfully.
