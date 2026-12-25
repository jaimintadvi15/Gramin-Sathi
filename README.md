# 🌱 GraminSaathi
### Empowering Rural Entrepreneurs Through AI-Driven Business Guidance

<p align="center">
  <strong>Your Business Idea. A Smarter Path to Success.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Working%20Prototype-2E7D32?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Region-Anand%2C%20Gujarat-1B5E20?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Languages-Gujarati%20%7C%20Hindi%20%7C%20English-1976D2?style=for-the-badge" />
</p>

<p align="center">
  
</p>

---

## 🌾 1. Project Overview

**GraminSaathi** is an AI-assisted business advisory and financial planning platform designed to help rural micro-entrepreneurs identify suitable business opportunities, assess feasibility, estimate startup capital, and understand loan repayment obligations.

Focused initially on **Anand District, Gujarat**, the platform brings business discovery, financial planning, and AI-assisted explanations together in one accessible, multilingual experience.

Our objective is simple:

> 💡 Help rural entrepreneurs make informed business decisions and plan their finances responsibly before investing or borrowing.

---

## 🎯 2. Problem Statement

Rural entrepreneurs often have promising business ideas but lack access to structured business guidance and financial planning resources.

Some of the key challenges include:

- 🔍 Difficulty identifying suitable business opportunities.
- 📊 Limited access to business feasibility assessments.
- 💰 Uncertainty about startup investment and working capital.
- 🏦 Lack of clarity regarding loan terms and repayment obligations.
- 🌐 Limited availability of understandable information in regional languages.
- 📉 Difficulty evaluating how seasonal changes or declining sales affect repayment capacity.

GraminSaathi addresses these challenges through a unified digital platform that simplifies the early stages of business planning.

---

## 🚀 3. Our Proposed Solution

GraminSaathi guides entrepreneurs through a structured business planning journey.

### 🔄 How It Works

| Step | Process | What Happens |
|---|---|---|
| 01 | 👤 User Profiling | Collects basic user, location, investment, and business preferences. |
| 02 | 💡 Business Discovery | Explores suitable business opportunities across supported categories. |
| 03 | 📋 Feasibility Assessment | Evaluates estimated costs, requirements, and local considerations. |
| 04 | ⚖️ Decision Support | Provides Proceed, Modify, or Reconsider recommendations. |
| 05 | 💰 Financial Planning | Estimates project cost, own contribution, and loan requirements. |
| 06 | 📉 Stress Testing | Evaluates repayment capacity under challenging scenarios. |
| 07 | 📄 Report Generation | Provides financial summaries and document checklists. |

### ⚖️ Our Decision Framework

- <strong>🟢 Proceed:</strong> The business plan appears feasible under the current assumptions.
- <strong>🟡 Modify:</strong> Adjust the project size, investment, or business model.
- <strong>🔴 Reconsider:</strong> Review the identified financial or operational risks.

---

## ✨ 4. Key Features

| Feature | Description |
|---|---|
| 💡 Business Idea Discovery | Explore business opportunities relevant to rural communities. |
| 📊 Feasibility Assessment | Evaluate estimated startup costs and business requirements. |
| ⚖️ Intelligent Recommendations | Get Proceed, Modify, or Reconsider guidance. |
| 💰 Loan Planning | Estimate loan requirements and repayment schedules. |
| 📉 Financial Stress Testing | Test scenarios such as a 30% sales decline and lean-season conditions. |
| 📑 Financial Reports | Generate financial summaries, balance sheet estimates, and repayment information. |
| 🌐 Multilingual Support | Interact in Gujarati, Hindi, and English. |
| 🎙️ Voice Accessibility | Use browser-based speech capabilities for easier interaction. |
| 🤖 AI-Assisted Explanations | Understand financial results through simplified AI-generated explanations. |

---

## 🛠️ 5. Technology Stack

GraminSaathi uses a modern web technology stack to provide an accessible, responsive, and scalable application.

| Layer | Technology |
|---|---|
| 🎨 Frontend | React 19, TypeScript |
| ⚡ Build Tool | Vite 6 |
| 🖌️ Styling | Tailwind CSS 4 |
| 🖥️ Backend | Node.js, Express 4 |
| 🤖 AI Integration | Google Gemini 2.5 Flash |
| 📊 Data Visualization | Recharts |
| 🎙️ Voice Interaction | Web Speech API |
| 💾 Client-Side Storage | Browser localStorage |
| 🧪 Testing | Node.js Built-in Test Runner |

### 🧠 Technical Approach

GraminSaathi follows a **calculation-first architecture**:

- 🧮 **Rule-Based Computation:** Financial estimates, loan repayment schedules, and stress-test results are calculated through application logic.
- 🤖 **AI-Assisted Interpretation:** Gemini 2.5 Flash explains calculated results in simple, accessible language.
- 🔄 **Fallback Support:** Built-in explanatory content remains available when AI integration is unavailable.
- 🔎 **Transparent Decision Support:** Recommendations depend on user inputs, available data, and defined model assumptions.

This approach separates numerical calculations from AI-generated explanations to improve consistency and reliability.

---

## 🏗️ 6. System Architecture

```mermaid
flowchart TD
    A["👨‍🌾 Rural Entrepreneur"] --> B["GraminSaathi Interface"]
    B --> C["React + TypeScript Frontend"]

    C --> D["Business Idea Discovery"]
    C --> E["Feasibility Assessment"]
    C --> F["Financial Planning Engine"]

    D --> G["Local Business Dataset"]
    E --> H["Proceed / Modify / Reconsider"]
    F --> I["Loan Repayment Calculations"]
    F --> J["Financial Stress Testing"]

    C --> K["Node.js + Express Backend"]
    K --> L["Gemini 2.5 Flash"]
    L --> M["AI-Assisted Explanations"]

    C --> N["Reports & Financial Summaries"]
    C --> O["Browser Local Storage"]
```

The architecture separates the frontend, financial calculation logic, backend services, and AI-assisted explanation layer.

---

## 📈 7. Prototype Implementation

The current working prototype demonstrates the core business advisory and financial planning workflow.

<details>
<summary><strong>📌 Prototype Highlights</strong></summary>

| Component | Current Implementation |
|---|---|
| 📍 Pilot Geography | Anand Taluka, Gujarat |
| 🏘️ Supported Villages | 10 |
| 🏢 Business Categories | 3 |
| 💡 Business Ideas | 9 |
| 🌐 Interface Languages | 3 |
| 📊 Feasibility Assessment | Implemented |
| 💰 Loan Repayment Planning | Implemented |
| 📉 Financial Stress Testing | Implemented |
| 🧪 Automated Tests | 14/14 passing at project presentation time |

</details>

### 💰 Illustrative Financial Scenario

The following example demonstrates the financial planning workflow for a hypothetical dairy business in Samarkha.

| Financial Parameter | Illustrative Value |
|---|---:|
| 🏗️ Estimated Project Cost | ₹1,00,000 |
| 👤 Entrepreneur's Contribution | ₹10,000 |
| 🏦 Estimated Loan Requirement | ₹90,000 |
| 📈 Assumed Annual Interest Rate | 6.5% |
| 📅 Estimated Quarterly Instalment | ₹9,001 |
| 📊 Normal DSCR | 2.68 |
| 📉 DSCR – 30% Sales Decline | 1.58 |
| 🌦️ DSCR – Lean Season | 1.39 |
| ⚖️ Model Recommendation | Proceed |

*Note: These figures are illustrative model outputs, not verified financial projections. Actual outcomes depend on local business conditions, lender terms, and validated inputs.*

---

## 🌟 8. Innovation & Uniqueness

GraminSaathi goes beyond business idea suggestions by combining feasibility assessment with responsible financial planning.

### What Makes GraminSaathi Different?

**1. 🔗 Integrated Business Guidance**

Combines business discovery, feasibility evaluation, project sizing, and loan planning in one workflow.

**2. ⚖️ Proceed–Modify–Reconsider Framework**

Encourages users to evaluate and adjust business proposals instead of relying on a simple positive or negative result.

**3. 🛡️ Responsible Borrowing Approach**

Emphasizes repayment capacity and financial stress testing before making borrowing decisions.

**4. 🧠 Calculation-First AI Architecture**

Keeps financial calculations within application logic while using AI to explain the results.

**5. 🌐 Regional Accessibility**

Supports Gujarati, Hindi, and English, along with browser-based voice interaction.

---

## 🔌 9. Dependencies & Assumptions

The current prototype uses or depends on:

- 📊 Localized baseline information and supported business datasets.
- 🗂️ Census 2011 baseline information, where applicable.
- 🏦 Configured loan-scheme rules and financial assumptions.
- 🤖 Optional Gemini API integration for AI-assisted explanations.
- 🎙️ A modern browser for voice interaction.
- ⚙️ Node.js runtime for backend services.

Business costs, market demand, supplier availability, and financing conditions require local verification.

---

## 🔮 10. Future Scope

Our roadmap focuses on expanding geographical coverage, improving data quality, and strengthening the platform's practical usefulness.

- 📍 Expand from Anand Taluka to additional talukas and districts.
- 🗂️ Integrate Mission Antyodaya datasets.
- 🌾 Integrate Agmarknet for agricultural market information.
- 🗺️ Integrate OpenStreetMap for location-based insights.
- 🏪 Introduce additional rural business categories.
- 📱 Develop offline-capable Progressive Web App functionality.
- 🏛️ Improve government scheme information and eligibility guidance.
- 🤝 Strengthen local supplier, buyer, and market discovery.
- 📑 Enhance financial reporting and planning capabilities.

---

## 🌍 11. Expected Social Impact

GraminSaathi aims to contribute to rural entrepreneurship and financial inclusion by:

- 💡 Improving access to structured business planning information.
- 📊 Encouraging informed entrepreneurial decision-making.
- 🏦 Promoting awareness of responsible borrowing.
- 🌐 Making financial concepts easier to understand through regional languages.
- 🚜 Supporting individuals exploring self-employment and micro-enterprises.

The actual impact will depend on field validation, data quality, adoption, and collaboration with relevant stakeholders.

---

## 💻 12. Getting Started

Follow these steps to run the project locally.

### 📋 Prerequisites

- Node.js 20 or later
- npm
- Git

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/jaimintadvi15/Gramin-Sathi.git
```

### 2️⃣ Navigate to the Project

```bash
cd Gramin-Sathi
```

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Configure Environment Variables

Configure the Gemini API key in the appropriate backend environment file if AI-assisted explanations are required.

```env
GEMINI_API_KEY=your_gemini_api_key
```

🔐 Keep API keys private. Never commit `.env` files or expose secret keys in frontend code.

### 5️⃣ Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

For backend execution and automated testing, refer to the scripts defined in the relevant `package.json` files.

---

## 🧪 13. Testing

The project uses the Node.js built-in test runner for automated testing.

Run the configured test command:

```bash
npm test
```

Refer to the relevant `package.json` scripts for the exact command and test configuration.

---

## 🎯 14. Our Vision

We believe that rural entrepreneurs deserve access to the right information before making important business and financial decisions.

GraminSaathi aims to bridge the gap between entrepreneurial ambition and informed decision-making through accessible technology, transparent calculations, and regional-language guidance.

<p align="center">
  <strong>🌱 GraminSaathi</strong><br/>
  <em>Empowering Rural Entrepreneurship Through Technology.</em>
</p>

---

## 🔗 Project Links

- **GitHub Repository:** https://github.com/jaimintadvi15/Gramin-Sathi

---

## ⚠️ Disclaimer

GraminSaathi is an educational and business-planning support platform. Its recommendations and financial estimates are illustrative and do not constitute professional financial, legal, or banking advice. Loan approval, eligibility, repayment terms, and actual business outcomes depend on individual circumstances and the relevant financial institution.

---

<p align="center">
  <sub>Developed for MSU Hack-A-Throne | Pre-Screening Round</sub>
</p>
