# CS 456 Full Stack Development: Travlr Getaways

## Architecture
Throughout this project, I used Express, HTML, JavaScript, and Angular to develop the customer-facing and administrator sides of the Travlr Getaways application. The customer-facing website uses Express and Handlebars templates to render travel information, while the Angular single-page application (SPA) provides an interactive interface for administrators to manage trips. Unlike traditional web pages, the SPA allows users to navigate between components and update information without reloading the entire application.

MongoDB was used as the NoSQL database because it stores information in flexible, JSON-like documents. This structure works well with JavaScript applications and Mongoose, making it easier to organize, retrieve, and update travel package information

## Functionality
JSON is a lightweight data format used to exchange information, while JavaScript is a programming language used to implement application logic. In this project, JSON connected the frontend and backend by allowing the Angular application to send and receive trip information through the Express RESTful API.

Throughout development, I refactored the application to improve organization and functionality. For example, I separated API routes, controllers, and database models to improve maintainability. I also used reusable Angular components and services for trip listings, forms, and API communication. Reusable components reduce duplicated code, improve consistency, and make future changes easier to implement.

## Testing
I tested the RESTful API using Postman and the Angular application. GET requests retrieved trip information, POST requests created new trips, PUT requests updated existing trips, and DELETE requests removed trips from MongoDB. Each endpoint was tested to verify that requests were processed correctly and that the database reflected the changes.

Adding JWT authentication introduced additional testing requirements. I verified that administrators could log in and receive a token, while unauthorized requests to protected endpoints were rejected. I also tested authenticated CRUD operations, Angular route protection, and logout functionality. These tests helped confirm that the frontend, backend, database, and authentication system worked together.

## Reflection
This course helped me strengthen my understanding of full-stack web development and how different technologies work together to create a functional application. I gained practical experience with MongoDB, Express, Angular, Node.js, RESTful APIs, and JWT authentication. I also improved my ability to troubleshoot errors, test applications, and organize code into reusable components.

Completing the Travlr Getaways project gave me experience developing an application from its initial architecture through database integration, frontend functionality, and security implementation. These skills have strengthened my technical foundation and provided a portfolio project that demonstrates my ability to develop, test, and maintain a full-stack web application.
