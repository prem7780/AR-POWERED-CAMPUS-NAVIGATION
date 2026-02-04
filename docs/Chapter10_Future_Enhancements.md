# Chapter 10: FUTURE ENHANCEMENTS

## 10.1 Proposed Features for Future Development

While the current system offers a robust foundation, several enhancements could further elevate the experience:

1.  **True 6-DoF Tracking (SLAM):**
    Currently, markers float based on compass heading (3-DoF). Future versions could utilize the **WebXR Device API** to implement Simultaneous Localization and Mapping (SLAM). This would allow markers to stick to specific physical surfaces (e.g., a poster on a wall) rather than just floating in a general direction.

2.  **Indoor Positioning System (IPS):**
    GPS signals are weak indoors. We propose integrating **Wi-Fi RTT (Round Trip Time)** or **Bluetooth Low Energy (BLE) Beacons** to provide precise "Blue Dot" navigation inside complex library or laboratory buildings.

3.  **Gamification:**
    To increase student engagement, a "Campus Scavenger Hunt" module could be added. Students could scan specific landmarks to unlock digital badges or rewards, encouraging exploration of the campus.

4.  **Social AR:**
    Allowing students to leave "Digital Graffiti" or notes at specific locations (e.g., "Best coffee here" floating over the cafeteria) visible to their friends.

5.  **Multi-Language Support:**
    Using the Gemini API's translation capabilities to automatically translate POI descriptions and navigation instructions into the user's native language, making the campus welcoming to international students.

6.  **Offline Capability:**
    Implementing advanced Service Workers to cache not just the app shell, but also the map tiles and POI database, allowing the app to function in campus "dead zones" where cellular signal is lost.
