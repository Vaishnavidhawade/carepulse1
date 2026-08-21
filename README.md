🏥 CarePulse – Hospital Management System



CarePulse is a full-stack Hospital Management System developed using \*\*Angular, Spring Boot, Java, and MySQL\*\*.



The application provides a simple and user-friendly platform for managing \*\*patients, doctors, and appointments\*\*.



\---



&#x20;🚀 Technologies Used



&#x20;Frontend



\* Angular

\* TypeScript

\* HTML

\* CSS



&#x20;Backend



\* Java

\* Spring Boot

\* REST APIs

\* Spring Data JPA

\* Hibernate



&#x20;Database



\* MySQL



Tools



\* Visual Studio Code

\* IntelliJ IDEA / Eclipse

\* MySQL Workbench

\* Postman

\* Git

\* GitHub



\---



&#x20;📌 Features



👤 Patient Management



\* View patient records

\* Patient ID

\* Patient name

\* Gender

\* Phone number

\* Email



&#x20;👨‍⚕️ Doctor Management



\* View doctor records

\* Doctor ID

\* Doctor name

\* Specialization

\* Phone number

\* Email



&#x20;📅 Appointment Management



\* View appointment records

\* Appointment ID

\* Appointment date

\* Appointment time

\* Patient details

\* Doctor details

\* Appointment status



🏠 Dashboard



The home page displays:



\* Total Patients

\* Total Doctors

\* Total Appointments



\---



🔗 Backend REST APIs



Backend server:



`http://localhost:8090`



&#x20;Patient API



\*\*GET\*\*



`http://localhost:8090/api/patients`



Retrieves all patient records.



&#x20;Doctor API



\*\*GET\*\*



`http://localhost:8090/api/doctors`



Retrieves all doctor records.



&#x20;Appointment API



\*\*GET\*\*



`http://localhost:8090/api/appointments`



Retrieves all appointment records.



\---



🗄️ MySQL Database



MySQL is used as the database for the CarePulse application.



\*\*Database Name:\*\*



`carepulse1`



&#x20;Create Database



```sql

CREATE DATABASE carepulse1;



USE carepulse1;



SHOW TABLES;



SELECT \* FROM patient;



SELECT \* FROM doctor;



SELECT \* FROM appointment;

```



\---



📊 Database Tables



&#x20;Patient Table



| Column | Description          |

| ------ | -------------------- |

| id     | Patient ID           |

| name   | Patient name         |

| gender | Patient gender       |

| phone  | Patient phone number |

| email  | Patient email        |



Doctor Table



| Column         | Description           |

| -------------- | --------------------- |

| id             | Doctor ID             |

| name           | Doctor name           |

| specialization | Doctor specialization |

| phone          | Doctor phone number   |

| email          | Doctor email          |



&#x20;Appointment Table



| Column          | Description         |

| --------------- | ------------------- |

| id              | Appointment ID      |

| appointmentDate | Appointment date    |

| appointmentTime | Appointment time    |

| patient         | Patient information |

| doctor          | Doctor information  |

| status          | Appointment status  |



\---



&#x20;▶️ How to Run



&#x20;1. Start MySQL



Open MySQL Workbench and make sure the MySQL server is running.



&#x20;2. Start the Backend



Open the backend project in IntelliJ IDEA or Eclipse and run the Spring Boot application.



Backend server:



`http://localhost:8090`



3\. Start the Frontend



Open CMD and navigate to the frontend folder:



```cmd

cd frontend

```



Install dependencies:



```cmd

npm install

```



Start Angular:



```cmd

ng serve

```



Open the application:



`http://localhost:4200`



\---



&#x20;🗄️ Database Configuration



Open:



`backend/src/main/resources/application.properties`



Configure your local MySQL connection:



```properties

spring.datasource.url=jdbc:mysql://localhost:3306/carepulse1

spring.datasource.username=root

spring.datasource.password=YOUR\_MYSQL\_PASSWORD



spring.jpa.hibernate.ddl-auto=update

spring.jpa.show-sql=true

```



> \*\*Security:\*\* Do not upload your real MySQL password to GitHub. Replace it with `YOUR\_MYSQL\_PASSWORD` before committing the file.



\---



📁 Project Structure



```text

carepulse1/

│

├── backend/

│   ├── src/

│   │   └── main/

│   │       ├── java/

│   │       └── resources/

│   │           └── application.properties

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

├── .gitignore

└── README.md

```



\---



🔄 Project Flow



```text

Angular Frontend

&#x20;      ↓

HTTP Request

&#x20;      ↓

Spring Boot REST API

&#x20;      ↓

Spring Data JPA / Hibernate

&#x20;      ↓

MySQL Database

&#x20;      ↓

Response

&#x20;      ↓

Angular Frontend

```



\---



\#🧪 API Testing



REST APIs can be tested using \*\*Postman\*\*.



&#x20;Patient



```text

GET http://localhost:8090/api/patients

```



&#x20;Doctor



```text

GET http://localhost:8090/api/doctors

```



\### Appointment



```text

GET http://localhost:8090/api/appointments

```



\---



&#x20;✅ Application Testing



1\. Start MySQL.

2\. Start the Spring Boot backend.

3\. Confirm that the backend is running on port `8090`.

4\. Start the Angular frontend.

5\. Open `http://localhost:4200`.

6\. Open the Patient page and verify patient records.

7\. Open the Doctor page and verify doctor records.

8\. Open the Appointment page and verify appointment records.

9\. Verify that the Dashboard displays the correct counts.



\---



&#x20;📈 Future Enhancements



\* User authentication and login

\* Add/Edit/Delete patient records

\* Add/Edit/Delete doctor records

\* Create new appointments

\* Appointment cancellation

\* Search and filter functionality

\* Role-based access

\* Improved dashboard

\* Cloud deployment



\---



👩‍💻 Author



Vaishnavi Dhawade\*\*



&#x20;Project



CarePulse – Hospital Management System\*\*



&#x20;GitHub



https://github.com/Vaishnavidhawade/carepulse1

