# Properstar Vertical Gallery

![Properstar Vertical Gallery Screenshot](screenshot.jpeg)

Note: this is a vibe coded project.

**Properstar Vertical Gallery** is a high-performance browser extension designed to optimize property browsing on Properstar. Instead of clicking through limited carousels, this tool extracts all property photos into a sleek, scrollable vertical grid—streaming them in real-time as the background collector works.

## ✨ Key Features

* **Real-Time Streaming**: The gallery opens instantly. Images "pop" into the grid one-by-one as they are discovered, so you don't have to wait for the full scan to finish.
* **High-Resolution Upscaling**: Automatically intercepts thumbnail URLs and replaces them with high-quality versions for a crystal-clear viewing experience.
* **Seamless Integration**: Injects a "View all photos" button directly into the Properstar property interface that matches the site's native aesthetic.
* **Interactive Lightbox**: Full-screen viewing mode with smooth transitions and keyboard support (`Arrows` for navigation, `Esc` to close).

---

## 🛠 Installation in Google Chrome

Since this repository is structured as a Chrome Extension, you can load it directly from your local files:

1. **Clone or Download** this repository to your local machine.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. In the top-right corner, toggle **Developer mode** to **ON**.
4. Click the **Load unpacked** button in the top-left toolbar.
5. Select the folder containing this repository (the one containing `manifest.json`).
6. Navigate to any listing on **Properstar**—the "View all photos" button will now be active!

---

## 🛠 Technical Workflow

The extension utilizes an asynchronous "collector" pattern to bypass virtualized carousels without freezing the browser tab:

1. **Injection**: The script monitors the DOM for the Properstar image container and injects the custom trigger button.
2. **Streaming**: Upon clicking, the script opens the modal immediately and triggers a background worker that programmatically "clicks" through the hidden carousel.
3. **Deduplication**: As the worker finds images, it filters them through a `Set` to ensure no duplicates appear in your grid.
4. **Live DOM Insertion**: New images are appended to the vertical grid the millisecond they are found, providing instant visual feedback while the rest of the photos load.

## ⌨️ Keyboard Shortcuts
While the Full-Screen Lightbox is open:
* **Next Image**: `Right Arrow`
* **Previous Image**: `Left Arrow`
* **Close Gallery**: `Escape`

---

## 📜 Development Info
* **Extension Name**: Properstar Vertical Gallery
* **Namespace**: `ps-properstar-gallery`
* **Environment**: Chrome Extension (Manifest v3)
* **Resolution Target**: High-Definition (1200px × 900px)