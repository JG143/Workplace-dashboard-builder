# Dynamic Workspace Dashboard Builder

## 📌 Project Overview

A customizable dashboard builder built with **Angular 20 (Standalone Components)**. Users can add, remove, drag, resize, and configure widgets. The layout and widget data persist across refreshes using **localStorage**.

This project was created as a **Frontend Engineer Machine Test** to demonstrate architecture design, state handling, drag-and-drop interactions, TypeScript correctness, and UI/UX considerations.

---

## 🚀 Features

### Core Features

* 🧩 **Dynamic Dashboard Canvas** (CSS Grid based)
* 🖱️ **Drag & Drop Widgets** (Angular CDK)
* ↔️ **Resizable Widgets**
* 💾 **Persistent Layout** (localStorage)
* ⚙️ **Widget Settings** (rename widget)
* 📱 **Responsive Layout**

### Widgets Implemented

1. **To‑Do Widget** – CRUD-ready structure (extendable)
2. **Weather Widget** – Mock API with loading state
3. **Chart Widget** – Bar chart using Chart.js
4. **Notes Widget** – Sticky-note style widget (autosave ready)

### Bonus Features

* 📦 Export dashboard configuration as JSON
* 🧱 Scalable, metadata‑driven widget architecture

---

## 🛠️ Tech Stack

* **Angular 20** (Standalone Components)
* **TypeScript** (strict typing)
* **Angular CDK** (Drag & Drop)
* **Chart.js** (Charts)
* **CSS Grid** (Layout)
* **RxJS** (Mock async APIs)

---

## 📂 Project Structure

```
src/
 ├── app/
 │   ├── core/
 │   │   ├── models/
 │   │   │   └── widget.model.ts
 │   │   └── services/
 │   │       └── weather.service.ts
 │   │
 │   ├── dashboard/
 │   │   └── dashboard/
 │   │       ├── dashboard.ts
 │   │       ├── dashboard.html
 │   │       └── dashboard.css
 │   │
 │   ├── shared/
 │   │   └── components/
 │   │       ├── widget-wrapper/
 │   │       ├── todo-widget/
 │   │       ├── weather-widget/
 │   │       ├── chart-widget/
 │   │       └── notes-widget/
 │   │
 │   ├── app.config.ts
 │   └── app.routes.ts
```

---

## 🧠 Architecture Explanation

* The dashboard is **metadata‑driven**.
* Each widget stores:

  * `type`
  * `position` (grid x, y)
  * `size` (width, height)
  * widget‑specific data
* Widgets are rendered dynamically using a **Widget Wrapper** component.
* Drag & resize actions update the widget model, which is persisted centrally.

This approach ensures:

* Scalability
* Clean separation of concerns
* Easy feature extension

---

## ▶️ How to Run the Project

### Prerequisites

* Node.js 22+
* Angular CLI 20+

### Steps

```bash
npm install
ng serve
```

Open browser at:

```
http://localhost:4200
```

---

## 📤 Export Dashboard

Click **Export Dashboard** to download the full dashboard configuration as a JSON file.

---

## 🎯 Evaluation Alignment

This project demonstrates:

* ✔ Clean architecture & modularity
* ✔ Type‑safe Angular patterns
* ✔ Smooth drag & resize interactions
* ✔ Persistent state handling
* ✔ Production‑ready folder structure

---

## 👤 Author

**Jitendra Singh Goyal**
Frontend Engineer (Angular)

---

## 📝 Notes

* Mock APIs are used to ensure reliability during evaluation.
* The project is intentionally framework‑agnostic at the data layer.

---

Thank you for reviewing this assignment 🙌
