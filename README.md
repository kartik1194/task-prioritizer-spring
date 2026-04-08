# Task Prioritizer PRO

Task Prioritizer PRO is a comprehensive, full-stack productivity web application designed to help users manage their workload efficiently. It integrates modern time-management philosophies—specifically the **Eisenhower Matrix** and the **Pomodoro Technique**—into a single, unified workflow.

Live : https://task-prioritizer-spring.onrender.com

## 🚀 Features

- **Robust Backend API:** Developed a RESTful API using **Java** and **Spring Boot**, handling state and database transactions for tasks seamlessly.
- **Dynamic Eisenhower Matrix:** Automatically categorizes user tasks into four distinct quadrants (Do First, Schedule, Delegate, Eliminate) dynamically based on boolean `Is Important` and `Is Urgent` flags.
- **Integrated Pomodoro Timer:** A functional 25/5 minute cycle timer built directly into the UI with start, pause, and reset controls using Javascript `setInterval`, coupled with Browser Notifications for phase transitions.
- **Sleek Single Page Application (SPA) UI:** Handcrafted frontend using **Vanilla HTML/CSS/JS** directly served from Spring Boot. Features a modern dark theme utilizing CSS Variables, glassmorphism, and responsive CSS Grid/Flexbox layouts without relying on heavy external CSS frameworks.
- **Embedded Storage:** Fully integrated **SQLite** database using `Spring Data JPA` for effortless, file-based rapid data persistence.

## 🛠️ Technical Stack

- **Backend:** Java 17, Spring Boot 3, Spring Web, Spring Data JPA, JDBC
- **Database:** SQLite (with Hibernate Community Dialect)
- **Frontend:** Vanilla HTML5, CSS3, ES6 JavaScript
- **Build Tool:** Maven

## 💻 Running Locally

1. **Clone the repository.**
2. Make sure you have **Java 17+** and **Maven** installed on your machine.
3. Open a terminal session in the `task-prioritizer-spring` root directory.
4. Run the Spring Boot application using the Maven wrapper or CLI:
   ```bash
   mvn spring-boot:run
   ```
5. Open your web browser and navigate to:
   ```text
   http://localhost:8080
   ```

## 🧠 What I Learned / Resume Highlights

This project demonstrates my proficiency as a Full-Stack developer capable of taking an architecture from concept to completion. 
- **API Design**: Structured effective REST API endpoints (`GET`, `POST`, `PUT`, `DELETE` over `/api/tasks`) resolving cross-layer data mapping.
- **Clean Architecture Implementation**: Separated responsibilities utilizing Models, Repositories, REST Controllers, and separated presentation logic.
- **Frontend Engineering**: Developed a responsive SPA using asynchronous JavaScript (`fetch`) to interact seamlessly with Java backend state, illustrating a deep understanding of DOM manipulation outside of standard JS libraries.

---
*Created as a capstone resume project to demonstrate competency in Java full-stack mechanics, relational data layers, and clean UI engineering.*
