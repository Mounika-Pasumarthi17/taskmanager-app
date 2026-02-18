# Task Manager App

A full-stack Task Manager application with user authentication, task creation, and management. Users can register, login, and manage their tasks with due dates and priorities.  



## **Tech Stack**

**Frontend:**  
- React.js  
- React Router DOM  
- Fetch API  
- CSS3  
- Bootstrap

**Backend:**  
- Node.js  
- Express.js  
- MySQL (using `mysql2`)  
- JWT Authentication  
- Bcrypt for password hashing  
- CORS middleware  

**Other Tools:**  
- LocalStorage (for storing JWT token)  
- React Toastify (for notifications)

## **Setup Instructions**

### **Backend Setup**
1. Open terminal and navigate to the  backend folder:  cd back-end
2. Install dependencies: npm install
3. Configure MySQL connection in db.js with your credentials:const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "admin",
  database: "taskmanager"
});
4. Start the backend server:
         **node server.js**

### **Frontend Setup**
1. Open terminal and navigate to the  frontend folder:  cd front-end
2. Install dependencies: npm install
3. start the frontend server: 
     **npm start**

**Steps to Run the Application**

1. Open your browser and navigate to \`http://localhost:3000/auth\`.  
2. **Register** a new account with fullname, email, and password.  
3. **Login** using your credentials.  
4. Navigate to the **Dashboard**:  
   - Create tasks with **title**, **due date**.  
   - View all tasks.  
   - Edit or delete tasks.  
5. **Logout** using the button in the Navbar.  
