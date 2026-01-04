# 🏆 Professional Metal Price Tracker (INR)

A real-time, high-performance React Native application built with **Expo Router** to track precious metal prices specifically for the Indian market. This project was developed as part of a technical assignment for **Simplify Money**.

## 🌟 Key Features

* **Real-time Data Integration**: Fetches live market data for Gold, Silver, Platinum, and Palladium using the **GoldAPI.io** REST interface.
* **INR Localization**: Global ounce prices are automatically converted to **Indian Rupees (INR)** and displayed per **10 Grams (Tola)** for local relevance.
* **Smart Throttling Management**: Implements a sequential fetching logic with a **2-second delay** between requests to prevent API rate-limiting (429 errors).
* **Detailed Analytics Dashboard**: Includes a dedicated details page for each metal showing **Day High, Day Low, Open Price, and Previous Close**.
* **Weight-Based Breakdown**: Provides a quick reference table for common investment weights: **1g, 8g (1 Pavan), 10g, and 100g**.
* **API Usage Monitor**: Features a built-in **Quota Counter** to track monthly API request limits (100 requests/month) directly within the app.
* **Premium UI/UX**: Includes a clean design with **fade-in animations**, individual loading states for each asset, and a responsive layout.

## 🛠️ Tech Stack

* **Framework**: React Native with Expo (SDK 50+)
* **Navigation**: Expo Router (File-based routing)
* **API**: [GoldAPI.io](https://www.goldapi.io/)
* **Language**: TypeScript
* **Styling**: StyleSheet API with Flexbox for responsive design

## 🚀 Getting Started

1.  **Clone the repository**:
    ```bash
    git clone [https://github.com/your-username/Metal-Price-Tracker.git](https://github.com/your-username/Metal-Price-Tracker.git)
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Setup API Key**:
    Replace the `apiKey` variable in `app/(tabs)/index.tsx` with your unique key from GoldAPI.io.
4.  **Run the app**:
    ```bash
    npx expo start
    ```
    Scan the QR code with **Expo Go** on your Android or iOS device.

## 📸 Screenshots

| Landing Page | Details View | API Counter |
| :--- | :--- | :--- |
| ![Landing](https://github.com/user-attachments/assets/5fdfed13-0f3a-424a-966a-e33f6e343fc9) | ![Details](https://github.com/user-attachments/assets/13ff9bcc-cf38-48d1-9a48-ef339a15cc52) | ![Counter](https://github.com/user-attachments/assets/ce6014df-fc59-40ba-a84e-bf1a452b3507) |

## ⚖️ Disclaimer

This app is for educational and reference purposes only. Pricing data is fetched from public APIs and may vary from actual local market rates.

---
Developed with ❤️ by Ankit Chaudhary
