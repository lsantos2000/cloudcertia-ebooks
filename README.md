# ☁️ CloudCertia — Cloud Certification eBooks & Pass Guides Store

> An ultra-premium, interactive online bookstore for Cloud Certification eBooks, Study Guides, Exam Practice Question Banks, and Audio Flashcards.

---

## 🌟 Overview

**CloudCertia** is a modern, high-performance web application designed for cloud engineers, solution architects, and DevOps professionals preparing for industry-standard certification exams across **AWS**, **Microsoft Azure**, **Google Cloud Platform (GCP)**, **CNCF (Kubernetes)**, and **HashiCorp (Terraform)**.

Built with clean HTML5, custom Vanilla CSS3 design system with glassmorphism, and modular ES6+ JavaScript.

---

## ✨ Key Features

### ☁️ Comprehensive Cloud Certification Catalog
- **AWS Solutions Architect Associate (SAA-C03)** — High availability, VPC networking, and S3/EBS storage.
- **Microsoft Certified: Azure Solutions Architect Expert (AZ-305)** — Entra ID governance, BCDR, and AKS architecture.
- **Google Cloud Professional Cloud Architect (GCP-PCA)** — Anthos hybrid cloud, BigQuery, and Cloud Spanner.
- **Certified Kubernetes Administrator (CKA)** — Hands-on `kubectl` imperative commands, etcd backup/restore, and RBAC.
- **AWS Certified DevOps Engineer Professional (DOP-C02)** — Multi-region CI/CD CodePipeline & CloudFormation.
- **HashiCorp Certified: Terraform Associate (003)** — HCL syntax, remote backends, and state manipulation.

### 🔍 Exam Filtering & Live Search
- **Filter by Cloud Provider**: One-click pills for AWS, Azure, GCP, Kubernetes, and Terraform.
- **Real-Time Search**: Search by exam code (e.g. `SAA-C03`, `AZ-305`, `CKA`, `TA-003`) or title keyword.
- **Sorting & Range Controls**: Filter by max price ($15–$50), min score rating (4.5+ / 4.8+ Stars), and sort by popularity, rating, or release year.
- **View Toggle**: Switch seamlessly between Grid View and List View layouts.

### 📖 Quick View Modal & Cheat Sheets
- **Exam Cheat Sheets**: Dedicated tab displaying critical architectural rules and key exam takeaways in monospace code format (`Fira Code`).
- **Sample Questions Tab**: Test yourself with real scenario practice exam questions before buying.
- **Multi-Format Packages**:
  - Full eBook Bundle (PDF + EPUB)
  - Kindle / eReader Edition ($14.99)
  - Audio Exam Flashcards 🎧 ($19.99)

### 🎧 Audio Exam Flashcards Player Bar
- Sticky bottom media player with audio scrubber, play/pause controls, time formatting, and Web Audio API tone synthesis.

### 🎯 Certification Path Finder Quiz
- Interactive 3-step recommendation wizard matching user cloud provider preferences and experience level to the ideal pass guide.

### 🛒 Shopping Cart & Promo Engine
- Slide-over cart drawer with quantity controls, free practice exam simulator progress bar ($50 goal), promo code system (`PASS20` for 20% off), subtotal, and tax calculations.

### ⚡ Multi-Step Digital Checkout
- Step 1: Email & Delivery Account setup.
- Step 2: Payment Method selection (Credit Card, Apple Pay, PayPal visual toggles).
- Step 3: Order Confirmation with animated checkmark and instant PDF/EPUB download link generation.

### 🌓 Dark / Light Theme Toggle
- Dynamic color mode switching with persistent memory in `localStorage`.

---

## 📁 Directory Structure

```text
bookstore/
├── index.html          # Main HTML5 application shell & semantic structure
├── styles.css          # Design system, CSS variables, glassmorphism & provider theme tokens
├── app.js              # State management, catalog dataset, search engine & checkout logic
├── README.md           # Documentation & project overview
└── images/             # High-resolution book cover assets
    ├── cyberpunk.jpg
    ├── astral.jpg
    ├── quantum.jpg
    ├── eldoria.jpg
    ├── algorithms.jpg
    └── artisan.jpg
```

---

## 🚀 Getting Started / Local Setup

No build step or complex installation is required. You can serve the static files with any HTTP web server.

### Option 1: Using `npx serve` (Node.js)
```bash
npx serve . -p 3000
```

### Option 2: Using Python
```bash
python -m http.server 3000
```

### Option 3: Using VS Code Live Server
1. Open the `bookstore` directory in VS Code.
2. Click **Go Live** from the status bar or right-click `index.html` and select **Open with Live Server**.

Then open your browser and navigate to:
```
http://localhost:3000/
```

---

## 🛠️ Technology Stack

- **Core**: HTML5, Vanilla JavaScript (ES6+)
- **Styling**: Vanilla CSS3 (Custom properties, CSS Grid, Flexbox, Glassmorphism, Keyframe animations)
- **Icons**: FontAwesome 6.4.0 CDN
- **Typography**: Google Fonts (*Outfit*, *Plus Jakarta Sans*, *Fira Code*)
- **Audio**: Web Audio API Synthesizer

---

## 🏷️ License

MIT License &copy; 2026 CloudCertia Books. All rights reserved.
