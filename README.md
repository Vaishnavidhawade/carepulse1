\# 🏥 CarePulse - Hospital Management System



CarePulse is a full-stack Hospital Management System developed using Angular, Spring Boot, and MySQL.



The application provides a simple and user-friendly system for managing patients, doctors, and appointments.



\---



\## 🚀 Technologies Used



\### Frontend

\- Angular

\- TypeScript

\- HTML

\- CSS



\### Backend

\- Java

\- Spring Boot

\- REST APIs

\- Spring Data JPA

\- Hibernate



\### Database

\- MySQL



\### Tools

\- Visual Studio Code

\- IntelliJ IDEA / Eclipse

\- MySQL

\- Postman

\- Git

\- GitHub



\---



\# 📌 Features



\## 👤 Patient Management



\- View patients

\- Manage patient information

\- Patient ID

\- Patient name

\- Gender

\- Phone number

\- Email



\## 👨‍⚕️ Doctor Management



\- View doctors

\- Manage doctor information

\- Doctor ID

\- Doctor name

\- Specialization

\- Phone number

\- Email



\## 📅 Appointment Management



\- View appointments

\- Appointment ID

\- Appointment date

\- Appointment time

\- Patient details

\- Doctor details

\- Appointment status



\## 🏠 Dashboard



The home page displays:



\- Total Patients

\- Total Doctors

\- Total Appointments



\---



\# 🔗 Backend REST APIs



The backend is developed using Java and Spring Boot.



Backend server:



http://localhost:8090



\## Patient API



GET:



http://localhost:8090/api/patients



Purpose:



Retrieve all patient records.



\## Doctor API



GET:



http://localhost:8090/api/doctors



Purpose:



Retrieve all doctor records.



\## Appointment API



GET:



http://localhost:8090/api/appointments



Purpose:



Retrieve all appointment records.



\---



\# 🗄️ MySQL Database



MySQL is used as the database for the CarePulse application.



Database name:



carepulse1



\## Create Database



```sql

CREATE DATABASE carepulse1;

USE carepulse1;



SHOW TABLES;



SELECT \* FROM patient;



SELECT \* FROM doctor;



SELECT \* FROM appointment;

\## Database Tables



\# Patient Table



\- id

\- name

\- gender

\- phone

\- email



\# Doctor Table



\- id

\- name

\- specialization

\- phone

\- email



\# Appointment Table



\- id

\- appointmentDate

\- appointmentTime

\- patient

\- doctor

\- status

\# 🔗 Backend REST APIs



Backend Server:



http://localhost:8090



\## Patient API



GET http://localhost:8090/api/patients



\## Doctor API



GET http://localhost:8090/api/doctors



\## Appointment API



GET http://localhost:8090/api/appointments

\# ▶️ How to Run



\## Backend



Run the Spring Boot application.



Backend:



http://localhost:8090



\## Frontend



Open CMD:



cd frontend



npm install



ng serve



Open:



http://localhost:4200

\# 🗄️ Database Setup



\## MySQL



1\. Open MySQL Workbench.



2\. Create the database:



CREATE DATABASE carepulse1;



3\. Select the database:



USE carepulse1;



4\. Import or execute the SQL file provided in the project.



5\. Check the tables:



SHOW TABLES;



Main tables:

\- patient

\- doctor

\- appointment



\## Backend Database Configuration



Open:



backend/src/main/resources/application.properties



\# 📁 Project Structure



CarePulse/

│

├── backend/

│   ├── src/

│   │   ├── main/

│   │   │   ├── java/

│   │   │   │   └── com/carepulse/

│   │   │   │       ├── controller/

│   │   │   │       ├── service/

│   │   │   │       ├── repository/

│   │   │   │       └── entity/

│   │   │   │

│   │   │   └── resources/

│   │   │       └── application.properties

│   │   │

│   │   └── test/

│   │

│   └── pom.xml

│

├── frontend/

│   ├── src/

│   │   └── app/

│   │       ├── home/

│   │       ├── patient/

│   │       ├── doctor/

│   │       └── appointment/

│   │

│   ├── package.json

│   └── angular.json

│

├── database/

│   └── carepulse1.sql

│

└── README.md





\# 🛠️ Project Flow



Angular Frontend

&#x20;       ↓

REST API

&#x20;       ↓

Spring Boot Backend

&#x20;       ↓

Spring Data JPA / Hibernate

&#x20;       ↓

MySQL Database





\# 🔄 Application Flow



1\. User opens the CarePulse Angular application.

2\. Angular displays the dashboard.

3\. Angular sends HTTP requests to the Spring Boot REST APIs.

4\. Spring Boot processes the requests.

5\. Spring Data JPA communicates with MySQL.

6\. MySQL returns the requested data.

7\. Spring Boot sends the data back to Angular.

8\. Angular displays patients, doctors, and appointments.





\# 📋 API Testing



The REST APIs can be tested using Postman.



\### Patient API



GET:

http://localhost:8090/api/patients



\### Doctor API



GET:

http://localhost:8090/api/doctors



\### Appointment API



GET:

http://localhost:8090/api/appointments





\# 🧪 Testing the Application



1\. Start MySQL.

2\. Start the Spring Boot backend.

3\. Confirm the backend is running on port 8090.

4\. Start the Angular frontend.

5\. Open the application in the browser.

6\. Open the Patient page and verify patient records.

7\. Open the Doctor page and verify doctor records.

8\. Open the Appointment page and verify appointment records.

9\. Verify that the Dashboard displays the correct counts.





\# 🔐 Configuration



Update the MySQL username and password in:



backend/src/main/resources/application.properties



Example:



spring.datasource.url=jdbc:mysql://localhost:3306/carepulse1

spring.datasource.username=root

spring.datasource.password=YOUR\_MYSQL\_PASSWORD





\# 📌 Future Enhancements



\- User authentication and login

\- Add/Edit/Delete patient records

\- Add/Edit/Delete doctor records

\- Create new appointments

\- Appointment cancellation

\- Search and filter

\- Role-based access

\- Improved dashboard

\- Deployment to cloud





\# 👩‍💻 Author



Vaishnavi Dhawade



CarePulse - Hospital Management System



