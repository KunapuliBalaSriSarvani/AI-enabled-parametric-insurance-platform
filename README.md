# RiskSense AI – Explainable Parametric Insurance for Gig Workers

##  Live Demo
https://risksense-ai.vercel.app/

##  Demo Video
https://youtube.com/shorts/lgeqYApUk1Y?si=WQaqdXPcvO0tFpwE

##  Repository Structure
- Phase 1: Concept Design (Parametric Insurance Logic)
- Phase 2: Implementation (AI + Automation + Deployment)

---

##  Phase 2 Implementation Overview

In Phase 2, we transformed our conceptual parametric insurance model into a fully functional system with real-time automation and AI-driven decision-making.

### Key Functional Modules

- **User Registration**
  - Users can quickly register with basic inputs such as income, work shift, and zone.

- **Dynamic Premium Calculation**
  - Premium is calculated using a weighted AI model based on:
    - Temperature
    - Rainfall
    - AQI
    - Work shift
    - Zone risk

- **Explainable AI**
  - The system clearly shows reasons behind premium calculation.

- **Predictive Risk Modeling**
  - Displays next week's risk level (Low, Medium, High).

- **Automated Triggers**
  - System detects disruptions such as:
    - Heavy rainfall
    - Extreme temperature
    - High AQI
    - App downtime
    - Curfew

- **Zero-Touch Claims**
  - No manual claim process.
  - Payouts are automatically triggered based on conditions.

---

##  System Architecture

- **Frontend:** HTML, CSS (Lightweight UI)
- **Backend:** Node.js (Serverless functions)
- **Deployment:** Vercel
- **AI Logic:** Rule-based + weighted scoring model

---

##  What Makes This Unique

- Combines **parametric insurance + AI + automation**
- Provides **explainable pricing**
- Includes **predictive insights**
- Eliminates friction with **zero-touch claims**
- Designed specifically for **gig workers**

---











# **AI-Enabled Parametric Insurance Platform**

---

## **1. Problem Statement**

Food delivery partners frequently experience income loss due to uncontrollable external factors such as:

* Heavy rainfall
* Extreme heat
* Air pollution
* App outages
* Curfews or strikes

Currently, there is no financial safety net to protect them during such disruptions.

**Objective:**
To develop a system that:

* Protects **income loss only** 
* Operates on a **weekly subscription model**
* Provides **automatic payouts without any claim process**

---

## **2. Target User**

**Primary User:** Food delivery partner in Vijayawada

**Example Profile:**

* Name: Satya
* Working Hours: 8–10 hours/day
* Weekly Income: ₹3500 – ₹5000

---

## **3. Real-Life Disruption Scenarios**

* **Heavy Rain:** Flooded roads disrupt deliveries
* **Heatwaves:** Reduced working hours due to unsafe conditions
* **App Outages:** No orders → No earnings
* **Curfews/Strikes:** Movement restrictions → Complete income loss

---

## **4. Proposed Solution**

A **parametric insurance system** that:

* Continuously monitors real-world data (weather, AQI, platform status)
* Automatically triggers payouts when predefined conditions are met

**Key Features:**

* No forms
* No claim approvals
* Instant automated payouts

---

## **5. Trigger Conditions (Payout Events)**
* Since this is parametric insurance, we use thresholds as a proxy for income disruption, instead of measuring actual working hours or losses

### **Rainfall**

* ≥ 30 mm → Moderate disruption → 1 unit 
* ≥ 60 mm → Severe disruption → 2 units

### **Temperature**

* ≥ 42°C → Difficult working conditions → 1 unit
* ≥ 45°C → Severe heat → 2 units

### **Air Quality Index (AQI)**

* ≥ 300 → Unhealthy → 1 unit
* ≥ 400 → Severe pollution → 2 units

### **App Issues**

* Downtime ≥ 2 hours → 1 unit

### **Curfew / Strike**

* Movement restricted ≥ 6 hours → 2-3 units

---

## **6. Payout Calculation Methodology**

Payouts are **fair and personalized** based on actual earnings.

### **Step 1: Average Earnings**

```
Average Daily Income = (Total earnings of last 6 disruption-free days) / 6
```

### **Step 2: Coverage Amount**

```
Daily Loss Covered = 0.6 × Average Daily Income
```

### **Step 3: Final Payout**

```
Weekly Payout = Total Trigger Units × Daily Loss Covered
```

### **Example Calculation**

* Average Daily Income: ₹500
* Covered Amount: ₹300
* Total Triggers: 4

**Final Payout = ₹1200**

---

## **7. Weekly Premium Model**

* Paid **once per week**
```
Pure Premium = Expected Trigger Units per Week × Daily Loss Coeverd
Final Premium = Pure Premium + Expenses + Profit Margin + Risk Marign (Additional safety net) 
```
> Here, we are considering 1 worker-week as the unit of risk, defined our triggers above, collect the hazard data to compute the probability of the events that lead to income loss, estimate the payout. Finally, add in the expenses, risk margin, fraud buffer, profit marign to arrive at the final premium.
* Pricing depends on:

  * Local weather risk
  * Expected disruption frequency
  * Historical payout trends

**Pricing Behavior:**

* Higher risk → Slightly higher premium
* Lower risk → Reduced premium

---

## **8. Data Sources**

* **Rainfall:** IMD / NASA
* **Temperature:** Weather APIs
* **AQI:** Government AQI APIs
* **App Issues:** Downdetector / simulated data
* **Curfew Alerts:** Government notifications / news

---

## **9. System Workflow**

### **Process Flow**

1. User signs up
2. Purchases weekly plan
3. System continuously monitors:

   * Weather
   * AQI
   * App status
4. When trigger occurs:

   * Disruption units are calculated
   * Income is computed
5. **Payout is sent automatically**

---

## **10. Fraud Protection Mechanism**

A **rule-based, transparent approach** (no complex ML dependency).

### **Core Principles**
* Instead of detecting fraud after claims, we prevent fraud by eliminating user input and relying entirely on verifiable external signals. 
* No manual claims allowed
* Only trusted external data sources used
* Every trigger verified using **two independent sources**

### **Validation Checks**

* Location must match Vijayawada
* Events must occur during working hours
* User activity must be consistent
* App outages verified via multiple systems
* Curfew validation from official sources

### **Rule-Based Controls**

* No rainfall + payout → Rejected
* Excessive triggers → Flagged
* Data mismatch → Rejected

### **Fraud Risk Scoring**

* Data mismatch → High risk
* Wrong location → Medium risk
* Inactive user → Medium risk

---

## **11. Role of AI**

AI is applied in a **practical and lightweight manner**:

* Predicts upcoming weekly risk
* Dynamically adjusts pricing
* Detects unusual patterns in system behavior

---

## **12. Why Web Application**

* Faster to develop
* Easy accessibility
* Cross-device compatibility
* Ideal for rapid deployment and demos

---

## **13. Technology Stack*

- Frontend: HTML, CSS (Lightweight UI)
- Backend: Node.js (Serverless Functions)
- Deployment: Vercel
- APIs: Simulated environmental and disruption signals (Weather, AQI, downtime)
- AI Logic: Weighted scoring model for dynamic pricing and risk prediction
---

## **14. Development Roadmap**

* **Phase 1:** Concept design, trigger logic, pricing model
* **Phase 2:** API integration and payout automation
* **Phase 3:** Fraud detection system and analytics dashboard

---

## **15. Analytics Dashboard**

### **Worker Dashboard**

* Weekly coverage status
* Total protected earnings
* Payout history
* Trigger breakdown
* Average daily income
* Risk indicator for next week

### **Admin Dashboard**

* Total users
* Premium collected
* Total payouts
* Loss ratio
* Trigger frequency
* City risk insights
* Fraud alerts
* Risk predictions

---

## **16. Key Highlights**

* Fully automated payouts (no claims)
* Fair, income-based compensation
* Simple yet strong fraud protection
* Designed for Indian conditions
* Covers multiple real-world risks

---

## **17. Conclusion**

This platform provides a **reliable financial safety net** for gig workers by leveraging:

* Real-world data
* Transparent logic
* Fast, automated payouts


**We protect gig workers’ income automatically using real-world triggers and fair, activity-based payouts—without any claim process.**

