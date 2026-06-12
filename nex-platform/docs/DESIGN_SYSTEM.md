# NEX Design System: The Glass Architecture

## Aesthetic Goal
The NEX UI is designed to feel **weightless, futuristic, and premium**. We utilize "Glassmorphism" to create depth and focus on content.

## Color Palette
- **Deep Space (Background)**: `#050505` (True black for OLED)
- **Stellar Blue (Primary)**: `#007AFF` / `#00C2FF` (Gradients)
- **Glass (Surfaces)**: `rgba(255, 255, 255, 0.05)` with Background Blur
- **Vibrant Success**: `#34C759`
- **Cautionary Ember**: `#FF3B30`

## Typography
- **Primary Font**: San Francisco / Inter
- **Display**: Tracking -2% for a modern, tight feel.
- **Hierarchy**: Bold headers with subtle, low-contrast secondary text.

## Interaction Principles
- **Soft Transitions**: No hard jumps. Use Framer Motion for "spring" physics.
- **Contextual UI**: Buttons and tools appear only when relevant to the conversation or task.
- **Tactile Feedback**: Subtle haptics and visual depth changes on press.

## Components
- **The Glass Card**: The universal container. Semi-transparent, blurred, with a subtle 1px border.
- **The Node Avatar**: Circular, with a status glow indicating network activity.
- **The Exchange Feed**: A vertical timeline of all interactions (messages + transactions).
