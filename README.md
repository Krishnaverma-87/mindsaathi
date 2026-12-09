# MindSaathi (माइंड साथी / মাইণ্ড সাথী)
**AI-Based Cognitive Gaming and Memory Assistance Platform for Elderly Dementia Patients in North Eastern Region (NER)**

> **SIH Problem Statement ID**: SIH26003  
> **Ministry**: Ministry of Development of North Eastern Region (MDoNER)  
> **Theme**: Healthcare & MedTech / Geriatric Assistance  
> **Category**: Software Prototype

---

## 🌟 Solution Overview
MindSaathi is an elderly-friendly, multilingual, and offline-first cognitive companion designed for elderly individuals with early dementia or Mild Cognitive Impairment (MCI) across the 8 North Eastern states. 

It uniquely integrates **adaptive AI cognitive exercises**, **NER-specific cultural motifs**, **multilingual voice assistance**, **daily wellness & medication reminders**, and **real-time caregiver intelligence** into a single cohesive platform that functions seamlessly even in low or zero-connectivity hill areas.

---

## 🚀 Key Features

### 1. 🧠 Adaptive Cognitive Gaming (The Hero Demo)
- **Culturally Familiar NER Motifs**: Features items familiar to elderly patients in the region (Kaziranga One-Horned Rhino, Assam Tea Leaves, Great Indian Hornbill, Bihu Dhol drum, Tripura Bamboo Craft, Muga Silk Loom, Majuli Satra Mask, and Blue Vanda Orchid).
- **Real-Time Performance Tracking**: Measures recall accuracy (%), reaction response time (sec), errors, and session consistency.
- **Immediate Feedback**: Confetti celebration with clear AI performance breakdown.

### 2. 🤖 AI Personalization Engine
- **Hybrid Heuristic + ML Scoring**: Analyzes performance vectors against cognitive fatigue thresholds:
  $$\text{CognitiveIndex} = 0.40(\text{Memory}) + 0.25(\text{Attention}) + 0.20(\text{Visual Recall}) + 0.15(\text{Consistency})$$
- **Dynamic Difficulty Adaptation**: Automatically adjusts difficulty level (`Easy` 4-card format, `Medium` 8-card format, `Advanced` 12-card format) to prevent cognitive decline or patient frustration.
- **Dedicated "AI Inspector" Tab**: Interactive tool for hackathon judges to adjust sliders and watch the AI transition logic recalculate live!

### 3. 🎙️ Multilingual Voice Assistant
- **Speech-to-Text & Text-to-Speech**: Allows elderly users to speak naturally in **English**, **Hindi**, or **Assamese**.
- **Elderly-Paced Speech Synthesis**: Calibrated tone and speed for elderly comprehension.
- **Voice Commands**: Automatically schedules reminders, logs glasses of water, checks scores, or triggers caregiver alerts.

### 4. 👨‍👩‍👧 Caregiver & Family Intelligence Dashboard
- **7-Day Cognitive Trend Area Chart**: Visualizes performance stability over time.
- **5-Axis Faculty Radar**: Breaks down memory, attention, visual recall, speed, and consistency.
- **Real-time Alert Stream**: Notifies family members of missed medication or cognitive dips.
- **Remote Reminder Scheduler**: Caregivers can remotely push medications and routines directly to the patient's phone.

### 5. 🩺 Health Worker Registry (ASHA / PHC)
- Multi-patient registry across NER districts (Guwahati, Shillong, Tawang, Aizawl).
- Risk stratification (`Low`, `Moderate`, `Needs Review`) to prioritize home visits.
- 1-click clinical summary report generation.

### 6. 📡 Offline-First Architecture (NER Remote Connectivity)
- Seamless local operation via SQLite/IndexedDB persistence.
- Queue manager captures session packets when internet is disconnected.
- Visual **"Offline Mode Simulator"** toggle and **"Sync to Cloud"** batch transmitter for the jury presentation.

---

## 🎬 Recommended 3-Minute SIH Jury Pitch Sequence

1. **Step 1: Introduction & Cultural Relevance (30 sec)**
   - Open prototype on the **Elderly User** view.
   - Point out large touch targets, high-contrast toggle, font size scaling, and Assamese/Hindi language support.
   - Mention MDoNER alignment: cultural motifs stimulate ancestral memory and comfort.

2. **Step 2: The Hero Game & AI Adaptation (60 sec)**
   - Click **"Play Now"** on the *Cultural Memory Match*.
   - Match cards quickly (e.g. Rhino, Tea, Hornbill).
   - Show the **"Great Job! 🎉"** modal.
   - Point to the **AI Personalization Box**: show that the algorithm identified high accuracy (>85%) and automatically elevated the next session from `Medium` to `Advanced` with confidence score.

3. **Step 3: Offline Mode Demonstration (30 sec)**
   - Click **"Simulate: Offline"** on the top header.
   - Show the banner: *"Offline Mode Active. Operating via local SQLite/IndexedDB."*
   - Log a glass of water or complete an activity; show the sync badge queue `1 packet queued`.
   - Toggle back to Online and click **"Sync to Cloud"** to demonstrate automatic reconciliation.

4. **Step 4: Caregiver Dashboard & Live Analytics (30 sec)**
   - Switch role to **Caregiver** on the top navigation bar.
   - Show how the game just played immediately updated the **7-Day Cognitive Trend**, the **5-Axis Radar Chart**, and logged an alert.

5. **Step 5: Technical Depth — AI Inspector (30 sec)**
   - Switch role to **AI Inspector**.
   - Move the *Accuracy* or *Latency* sliders to show the jury the exact mathematical model, decision boundaries, and fatigue-prevention logic.

---

## 💻 How to Run

### Frontend (React + Vite + Tailwind CSS)
```bash
cd mindsaathi
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Companion Backend (Python FastAPI)
```bash
cd mindsaathi/backend
pip install -r requirements.txt
python main.py
```
API Documentation runs at [http://localhost:8000/docs](http://localhost:8000/docs).
