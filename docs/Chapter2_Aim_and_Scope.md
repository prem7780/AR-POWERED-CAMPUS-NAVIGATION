# Chapter 2: AIM & SCOPE

## 2.1 Aim of Project

The core aim of this project is to **democratize spatial information**. We aim to replace the cognitive load of reading a 2D map and translating it to the 3D world with a direct, intuitive interface: "Point and Know."

By integrating Artificial Intelligence, the project aims to move beyond simple "Navigation" (getting from A to B) to "Exploration" (understanding the environment). The system serves as a digital concierge, answering questions like "What is this building?", "What is happening here?", and "How do I get to the library?" through a single, unified interface.

## 2.2 Scope of Project

The scope is divided into Functional (User features) and Technical (Backend/Architecture) domains.

### 2.2.1 Functional Scope

The application serves two distinct user roles: The **Public User** (Student/Visitor) and the **Administrator**.

#### For Students/Visitors:
*   **AR Scanner:** Real-time camera view with floating UI cards indicating the direction and distance of nearby buildings.
*   **Visual Search:** Ability to capture a photo of a landmark to receive a detailed, AI-generated description and history.
*   **Interactive Map:** A 2D fallback map view for overview planning and manual browsing of locations.
*   **Event Integration:** A chronological list of campus events that, when clicked, initiates navigation to the specific venue.
*   **Chat Assistant:** A text-based AI agent capable of answering general queries about the campus.
*   **Indoor Guidance:** Step-by-step textual and visual instructions for navigating complex interiors (e.g., finding a specific lab).

#### For Administrators:
*   **Secure Authentication:** A PIN/Password protected entry point to the management backend.
*   **POI Management:** A dashboard to Add, Edit, or Delete Points of Interest. This includes defining coordinates, categories (Academic, Facility, etc.), and descriptions.
*   **Event Scheduling:** Tools to create time-sensitive events linked to specific POIs.
*   **Data Filtering:** Search and filter capabilities to manage large datasets of campus locations.

### 2.2.2 Technical Scope

The project is built on a modern, lightweight web stack designed for performance on mobile devices.

*   **Frontend Framework:** React 19 with TypeScript. This provides component modularity and type safety, reducing runtime errors.
*   **Styling:** Tailwind CSS. Used for rapid UI development and ensuring responsiveness across different screen sizes (mobile-first approach).
*   **Sensors & APIs:**
    *   **Geolocation API:** To determine user position (Lat/Lng).
    *   **DeviceOrientation API:** To determine compass heading (Alpha/Beta/Gamma) for AR overlays.
    *   **MediaDevices API:** To access the camera stream for the video feed.
*   **Artificial Intelligence:**
    *   **Google GenAI SDK:** specifically the `gemini-3-flash-preview` model. This is used for both image analysis (Vision) and the Chat Assistant (Text).
*   **State Management:** React Context/Hooks for managing live sensor data and application state.
*   **Deployment Environment:** Static hosting (e.g., Vercel/Netlify) requiring only HTTPS (mandatory for Camera/GPS access).

**Out of Scope:**
*   Full 6-DoF (Degrees of Freedom) tracking or SLAM (Simultaneous Localization and Mapping) which typically requires native ARKit/ARCore. We utilize 3-DoF (Rotational) AR based on sensors.
*   User account creation for students (the app is designed for anonymous public use to reduce friction).
