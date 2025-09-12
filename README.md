# 📦 Warehouse Management System

The **Warehouse Management System (WMS)** aims to provide a robust solution for tracking and managing stock across multiple warehouses.  
It is designed to be **scalable, secure, and easy to use**.

## 🚀 Features
- 📊 **Stock Tracking** → Real-time tracking of product quantities in various warehouses.  
- 🔄 **Product-Warehouse Mapping** → Efficient mapping of products to their respective warehouses using Hibernate.  
- 📝 **Movement Logs** → Detailed logging of all product movements (in/out) using MongoDB for historical analysis.  
- 🔐 **Secure Authentication** → JWT-based authentication for managers to ensure secure access to APIs.  
- 🌐 **RESTful APIs** → All functionalities are exposed through Spring Boot RESTful APIs in a microservices architecture.  
- 🧩 **Microservices**  
  - **Product Service** → Manages all product-related information (details, inventory).  
  - **Warehouse Service** → Handles warehouse operations and stock management.  

## 🛠️ Technology Stack
- **Backend**: Java, Spring Boot  
- **Databases**:  
  - MySQL/PostgreSQL → Relational data (Product–Warehouse mapping with Hibernate)  
  - MongoDB → Non-relational data (movement logs)  
- **Authentication**: JWT (JSON Web Token)  
- **Build Tool**: Maven  
- **Deployment**: Docker (recommended for microservices)  

## 📝 Prerequisites

*  Apache Maven
*  MongoDB
*  Java 23 SDK

## 🛬 Deployment

Run the following in the Terminal

```bash
  mvn spring-boot:run   
```

## 🚀 TEAM

- [Arshit Kataria (2310991793)](https://github.com/arshitkataria2)
- [Arshdeep Singh (230991792)](https://github.com/arshdeep4450) 
- [Mehakpreet Kaur (230991778)](https://github.com)