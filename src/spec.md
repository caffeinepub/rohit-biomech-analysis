# Specification

## Summary
**Goal:** Build a cricket biomechanics analysis application that uses AI-powered 33-point skeletal tracking to analyze bowling and batting technique from uploaded or recorded videos, providing color-coded performance metrics and detailed frame-by-frame playback.

**Planned changes:**
- Create dark-themed splash screen displaying "Created by ROHIT YADAV"
- Implement video upload and recording functionality
- Integrate 33-point skeletal tracking (MediaPipe/TensorFlow) for pose estimation
- Build Bowling Engine calculating Release Point (height/angle), High Point detection, and Speed Radar (average/highest speed)
- Build Batting Engine analyzing Head Stability, Bat Speed, Bat Path (arc), and Front Foot Stance with weight transfer
- Create Data Dashboard displaying all metrics with color-coded indicators (Green for good technique, Red for faults)
- Implement custom video player with slow-motion scrubber for frame-by-frame analysis
- Add Export Analysis as PDF Report feature with all metrics and key frame thumbnails
- Apply sleek, professional, dark-themed UI design throughout

**User-visible outcome:** Users can upload or record cricket videos, receive comprehensive biomechanical analysis of bowling and batting technique with AI-powered skeletal tracking, review color-coded performance metrics on an interactive dashboard, scrub through video frame-by-frame with skeletal overlays, and export professional PDF reports of their analysis.
