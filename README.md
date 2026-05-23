TRAINER: EMMANUEL SIBOMANA
FULLSTACK GUIDE(backend->nodejs and frontend->react)
This guide explains how the frontend and backend are created, connected and structured in this project. The goal is to help a learner understand the flow of data from a React form, through an Express API, into a MySQL database, and back to the browser.
1. Project Structure
fullstack_student_management_app/
  backend/
    config/
      db.js
    controllers/
      authController.js
      studentController.js
    middleware/                                                                                     BACKEND FOLDER STRUCTURE
      authMiddleware.js
    routes/
      authRoutes.js
      studentRoutes.js
    init.sql
    package.json
    server.js
 







 frontend/
    src/
      components/
        ProtectedRoute.jsx
      context/                                               
        AuthContext.jsx
      pages/
        AddStudent.jsx
        Dashboard.jsx                                                                        FRONTEND STRUCTURE
        EditStudent.jsx
        Login.jsx
        Register.jsx
        Students.jsx
      api.js
      App.jsx
      index.css
      main.jsx
    package.json

The backend is responsible for API routes, authentication, database queries, and JSON responses.
The front end is responsible for pages, forms, navigation, storing the login token, and calling backend endpoints.
 2. Backend Setup
Move into the backend folder:
cd backend
npm install LIST OF PACKAGES
npm start, OTHER MEANS YOU HAVE SET TO RUN THE PROJECT 
The backend starts from “backend/server.js”.
Important dependencies:
"express": "^4.22.2",
"cors": "^2.8.6",
"dotenv": "^16.6.1",
"mysql2": "^3.22.3",
"bcryptjs": "^2.4.3",
"jsonwebtoken": "^9.0.3"
What does each one do?
	express: Creates the API server and routes 
	cors: Allows the frontend to call the backend from another port 
	dotenv: Reads secret values from `.env` 
	mysql2: Connects Node.js to MySQL 
	bcryptjs: Hashes passwords before saving them 
	jsonwebtoken: Creates and verifies login tokens 
 3. Backend Environment Variables
The backend expects a `.env` file inside `backend/`.
Example: env
PORT=5000
DB_HOST=localhost
DB_USER=root                                                                     SENSITIVE DATA
DB_PASSWORD=your_password
DB_NAME=studentdb
JWT_SECRET=your_secret_key


These values are used in `backend/config/db.js` and `backend/server.js`.
require('dotenv').config();
This statement loads the `.env` file so the app can read values like `process.env.PORT`.
4. MySQL Database Setup
The file `backend/init.sql` creates the database and tables.
sql
CREATE DATABASE studentdb;
USE studentdb;
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  role VARCHAR(20) DEFAULT 'user'
);
CREATE TABLE students (
  id INT PRIMARY KEY AUTO_INCREMENT,
  full_name VARCHAR(100),
  department VARCHAR(100),
  marks INT
);
The “users” table stores registered users.
The “students” table stores student records.
 5. Backend Entry Point


`backend/server.js` creates the Express app.
const express = require('express');
const cors = require('cors');
require('dotenv').config();
These lines import Express, enable CORS support, and load environment variables.
const app = express();
This creates the backend application.
app.use(cors());
This allows the React frontend at `http://localhost:5173` to send requests to the backend at `http://localhost:5000`.
app.use(express.json());
This allows Express to read JSON request bodies sent from the frontend.
Example frontend request body:
json
{
  "email": "emmysibotrust@gmail.com",
  "password": "Trust@12345"
}
Without `express.json()`, `req.body` would be undefined.
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
These lines connect route files to API paths.
That means:
Backend Mount Path, Route File.
app.listen(process.env.PORT, () => {
  console.log('Server running on port ' + process.env.PORT);
});
This starts the backend server on the port from `.env`.
6. Database Connection
`backend/config/db.js` connects the backend to MySQL.
const mysql = require('mysql2');
require('dotenv').config();
This imports MySQL support and loads database values from `.env`.
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});
This creates the MySQL connection.
module.exports = db;
This exports the database connection so controllers can use it.
Example: const db = require('../config/db');
7. Backend Routes
Routes define the public API endpoints.
 Auth Routes
`backend/routes/authRoutes.js`
router.post('/register', register);
router.post('/login', login);
Because `server.js` mounts this file at `/api/auth`, the full endpoints become:

| `POST` | `/api/auth/register`: Create a user account 
| `POST` | `/api/auth/login` : Log in and receive a token 
 Student Routes
`backend/routes/studentRoutes.js`
router.get('/', authMiddleware, getStudents);
router.get('/:id', authMiddleware, getStudent);
router.post('/', authMiddleware, addStudent);
router.put('/:id', authMiddleware, updateStudent);
router.delete('/:id', authMiddleware, deleteStudent);
Because `server.js` mounts this file at `/api/students`, the full endpoints become:
| `GET` | `/api/students` | Get all students 
| `GET` | `/api/students/:id` | Get one student 
| `POST` | `/api/students` | Add a new student 
| `PUT` | `/api/students/:id` | Update a student 
| `DELETE` | `/api/students/:id` | Delete a student 
Each student route uses `authMiddleware`, meaning the user must be logged in before accessing student data.
 8. Backend Controllers
Controllers contain the logic for each route.
 Register Controller
`backend/controllers/authController.js`
const { name, email, password, role } = req.body;
This reads form data sent by the frontend.
const hashedPassword = await bcrypt.hash(password, 10);
This hashes the password before saving it. The plain password should never be stored in the database.

db.query(
  'INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)',
  [name, email, hashedPassword, role],
  (err) => {
  }
);
This inserts the new user into MySQL.
The question marks are placeholders. The values array fills those placeholders safely.
Login Controller
db.query(
  'SELECT * FROM users WHERE email=?', [email],
  async (err, results) => {…………..
  }
);
This finds a user by email.
const match = await bcrypt.compare(password, user.password);
This compares the password typed by the user with the hashed password from the database.
const token = jwt.sign(
  {
    id: user.id,
    role: user.role
  },
  process.env.JWT_SECRET,
  {
    expiresIn: '1d'
  }
);
This creates a JWT token. The token proves that the user has logged in successfully.
res.json({
  token,
  user: {
    id: user.id,
    name: user.name,
    role: user.role
  }
});
This sends the token and user information back to the frontend.

 Student Controller
`backend/controllers/studentController.js`
db.query('SELECT * FROM students', (err, results) => {
  res.json(results);
});
This gets all students from the database.
const { full_name, department, marks } = req.body;
This reads student form values from the frontend.
db.query(
  'INSERT INTO students(full_name,department,marks) VALUES(?,?,?)',
  [full_name, department, marks],
);

This saves a new student.
const { id } = req.params;
This reads the student ID from the URL.
For example, in `/api/students/3`, the `id` value is `3`.
db.query(
  'UPDATE students SET full_name=?, department=?, marks=? WHERE id=?',
  [full_name, department, marks, id],
);
This updates one student by ID.
db.query(
  'DELETE FROM students WHERE id=?',
  [id],
);
This deletes one student by ID.
 9. Backend Middleware
`backend/middleware/authMiddleware.js` protects private routes.
const token = req.headers.authorization;
This reads the token sent by the frontend.
if (!token) {
  return res.status(401).json({
    message: 'No token provided'
  });
}
This blocks the request if no token exists.
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = decoded;
next();
This verifies the token. If it is valid, the request continues to the controller.
The order matters:
router.get('/', authMiddleware, getStudents);
First `authMiddleware` runs. Then `getStudents` runs.
10. Frontend Setup
Move into the frontend folder:
cd frontend
npm install required packages
npm run dev or other ways to run the app
The frontend starts from `frontend/src/main.jsx`.
Important dependencies:
json
"react": "^18.3.1",
"react-dom": "^18.3.1",
"react-router-dom": "^6.30.3",
"axios": "^1.16.1"
What each one does:
| `react` | Builds reusable UI components 
| `react-dom` | Renders React into the browser 
| `react-router-dom` | Handles page navigation 
| `axios` | Sends HTTP requests to the backend 

 11. Frontend Entry Point
`frontend/src/main.jsx`
ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <App />
    </AuthProvider>
  </BrowserRouter>
);
This renders the whole React app.
`BrowserRouter` allows routes like `/dashboard` and `/students`.
`AuthProvider` wraps the app so every component can access login data.
`App` contains the page routes and navigation.
12. Frontend Routes and Page Structure
`frontend/src/App.jsx` defines the frontend pages.
<Routes>
  <Route path='/' element={<Login />} />
  <Route path='/register' element={<Register />} />
  <Route path='/dashboard' element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
  <Route path='/students' element={<ProtectedRoute><Students /></ProtectedRoute>} />
  <Route path='/add-student' element={<ProtectedRoute><AddStudent /></ProtectedRoute>} />
  <Route path='/students/:id/edit' element={<ProtectedRoute><EditStudent /></ProtectedRoute>} />
</Routes>
Frontend routes map browser URLs to React components.
 Browser URL , Component , Protected? 
| `/` ,  `Login.jsx` : No 
| `/register` , `Register.jsx` :No 
| `/dashboard` , `Dashboard.jsx` : Yes 
| `/students` , `Students.jsx` : Yes 
| `/add-student` , `AddStudent.jsx` : Yes 
| `/students/:id/edit` , `EditStudent.jsx` : Yes 
`ProtectedRoute` prevents users from opening private pages without a token.
13. Frontend API Connection
`frontend/src/api.js` is the main connection between frontend and backend.
const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});
This sets the backend base URL.
Because the base URL is `http://localhost:5000/api`, a frontend call like this:
API.post('/auth/login', {
  email,
  password
});
becomes this backend request:
POST http://localhost:5000/api/auth/login
Another example:
API.get('/students');
becomes:
GET http://localhost:5000/api/students

14. Sending the Token Automatically
`frontend/src/api.js`
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.authorization = token;
  }
  return req;
});
This runs before every API request.
It checks `localStorage` for a token. If a token exists, it adds it to the request headers.
This is why protected backend routes can read:
const token = req.headers.authorization;
Frontend stores the token. Backend checks the token.
15. Authentication Context
`frontend/src/context/AuthContext.jsx`
export const AuthContext = createContext();
This creates a global authentication store.
const [user, setUser] = useState(
  JSON.parse(localStorage.getItem('user')) || null
);
This loads the saved user when the browser refreshes.
const login = (userData, token) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(userData));
  setUser(userData);
};
This saves the token and user after login.
const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  setUser(null);
};
This removes login data.

<AuthContext.Provider value={{ user, login, logout }}>
  {children}
</AuthContext.Provider>
This makes `user`, `login`, and `logout` available to child components.
16. Protected Frontend Pages
`frontend/src/components/ProtectedRoute.jsx`
const token = localStorage.getItem('token');
This checks whether the browser has a token.
if (!token) {
  return <Navigate to='/' />;
}
If no token exists, the user is redirected to the login page.
return children;
If a token exists, the protected page is displayed.




17. Login Flow
`frontend/src/pages/Login.jsx`
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
These states store form input values.
const { login } = useContext(AuthContext);
This gets the `login` function from the global auth context.
const res = await API.post('/auth/login', {
  email,
  password
});
This sends the email and password to the backend.
Full backend endpoint:
POST http://localhost:5000/api/auth/login
login(res.data.user, res.data.token);
This saves the returned user and token.
navigate('/dashboard');
This redirects the user after successful login.

Complete login path:
Login form=> process
	API.post('/auth/login')
	backend /api/auth/login
	authController.login
	users table
	JWT token returned
	AuthContext saves token
	navigate('/dashboard')
18. Register Flow
`frontend/src/pages/Register.jsx`
const [form, setForm] = useState({
  name: '',
  email: '',
  password: '',
  role: 'user'
});
This stores the register form as one object.
setForm({
  ...form,
  [e.target.name]: e.target.value
});
This updates the correct field based on the input name.

Example:
<input name='email' />
When this input changes, `[e.target.name]` becomes `email`.
await API.post('/auth/register', form);
This sends the complete form object to the backend.

Full backend endpoint:
POST:  http://localhost:5000/api/auth/register




Complete register path:

Register form
	API.post('/auth/register')
	backend /api/auth/register
	authController.register
	password is hashed
	user is inserted into users table
	frontend navigates to login
19. Students List Flow
`frontend/src/pages/Students.jsx`
const [students, setStudents] = useState([]);
This stores students loaded from the backend.
const res = await API.get('/students');
setStudents(res.data);
This gets students and stores them in React state.

Full backend endpoint:
GET http://localhost:5000/api/students
useEffect(() => {
  fetchStudents();
}, []);
This loads students automatically when the page opens.
{students.map((student) => (
  <tr key={student.id}>
    <td>{student.id}</td>
    <td>{student.full_name}</td>
    <td>{student.department}</td>
    <td>{student.marks}</td>
  </tr>
))}
This displays each student in the table.

Complete students list path:
Students page opens
	useEffect runs
	API.get('/students')
	Axios adds token header
	backend authMiddleware verifies token
	studentController.getStudents runs
	students table is queried
	frontend receives array
	setStudents updates UI
20. Add Student Flow
`frontend/src/pages/AddStudent.jsx`
const [form, setForm] = useState({
  full_name: '',
  department: '',
  marks: ''
});
This stores the new student form.
if (!form.full_name || !form.department || !form.marks) {
  alert('All fields required');
  return;
}
This is frontend validation. It stops empty data before calling the backend.


await API.post('/students', form);
This sends the new student to the backend.

Full backend endpoint:
POST http://localhost:5000/api/students
navigate('/students');
This returns the user to the students list after saving.

Complete add student path:
Add Student form
	handleSubmit
	frontend validation
	API.post('/students')
	Axios adds token header
	backend authMiddleware verifies token
	studentController.addStudent
	INSERT INTO students
	frontend navigates to /students
21. Edit Student Flow
`frontend/src/pages/EditStudent.jsx`
const { id } = useParams();
This reads the student ID from the browser URL.
For example:
/students/5/edit
The `id` value is `5`.



const res = await API.get(`/students/${id}`);
This loads one student from the backend.
setForm({
  full_name: res.data.full_name,
  department: res.data.department,
  marks: res.data.marks
});
This fills the form with the existing student data.
await API.put(`/students/${id}`, form);
This sends the updated student data to the backend.

Full backend endpoint if `id` is `5`:
PUT http://localhost:5000/api/students/5

Complete edit student path:

Edit page opens
	useParams reads id
	API.get(`/students/${id}`)
	backend returns existing student
	form is filled
	user edits form
	API.put(`/students/${id}`, form)
	backend updates students table
	frontend navigates to /students




22. Delete Student Flow

`frontend/src/pages/Students.jsx`
const deleteStudent = async (id) => {
  await API.delete(`/students/${id}`);
  fetchStudents();
};
This deletes a student by ID, then reloads the student list.

Full backend endpoint if `id` is `5`:
DELETE http://localhost:5000/api/students/5

Complete delete student path:

Delete button clicked
	deleteStudent(student.id)
	API.delete(`/students/${id}`)
	backend authMiddleware verifies token
	studentController.deleteStudent
	DELETE FROM students WHERE id=?
	frontend calls fetchStudents again
	table refreshes







23. How Frontend Components Are Structured

The frontend uses a simple page-based structure.
 `main.jsx`
Purpose: starts the React app and wraps it with router and auth context.
 `App.jsx`
Purpose: defines navigation and page routes.
It imports page components:
	import Login from './pages/Login.jsx';
	import Register from './pages/Register.jsx';
	import Dashboard from './pages/Dashboard.jsx';
	import Students from './pages/Students.jsx';
	import AddStudent from './pages/AddStudent.jsx';
	import EditStudent from './pages/EditStudent.jsx';

It also imports reusable route protection:
import ProtectedRoute from './components/ProtectedRoute.jsx';
 `pages/`
Purpose: contains full screens.
Examples:
	| `Login.jsx` | Login form and token saving 
	| `Register.jsx` | Register form 
	| `Dashboard.jsx` | First private page after login 
	| `Students.jsx` | Display and delete students 
	| `AddStudent.jsx` | Add a student 
	| `EditStudent.jsx` | Edit an existing student 




 `components/`
Purpose: contains reusable UI or logic components.
Current component:
`ProtectedRoute.jsx`: Blocks private pages when user is not logged in 

`context/`
Purpose: contains global state.
Current context:
 `AuthContext.jsx`: Stores logged-in user, login function, and logout function 

`api.js`
Purpose: central place for backend connection settings.
All frontend pages import the same API object:
import API from '../api';
This avoids repeating `http://localhost:5000/api` in every page.

 24. Full Frontend to Backend Connection Summary
The most important connection is:
const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});


Frontend calls:
	API.post('/auth/login', data);
	API.post('/auth/register', data);
	API.get('/students');
	API.post('/students', data);
	API.put(`/students/${id}`, data);
	API.delete(`/students/${id}`);
Backend receives:
	POST   /api/auth/login
	POST   /api/auth/register
	GET    /api/students
	POST   /api/students
	PUT    /api/students/:id
	DELETE /api/students/:id

The complete request lifecycle:
React component
	API request with Axios
	backend Express route
	optional authMiddleware
	controller function
	MySQL query
	JSON response
	React state update
	UI changes

 





25. How To Add a New Feature
Use this pattern whenever you add a new feature.
Example feature: add a course module.
 Step 1: Create database table
CREATE TABLE courses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  course_name VARCHAR(100)
);
Step 2: Create controller
exports.getCourses = (req, res) => {
  db.query('SELECT * FROM courses', (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error loading courses' });
    }
    res.json(results);
  });
};
Step 3: Create route
router.get('/', authMiddleware, getCourses);
Step 4: Mount route in `server.js`
app.use('/api/courses', courseRoutes);
Step 5: Create frontend page
const res = await API.get('/courses');
Step 6: Add page route in `App.jsx`



<Route
  path='/courses'
  element={
    <ProtectedRoute>
      <Courses />
    </ProtectedRoute>
  }
/>
This repeats the same structure already used for students.
 26. Common Errors and Fixes
 Frontend cannot connect to backend
Check that backend is running:
http://localhost:5000
Check `frontend/src/api.js`:
baseURL: 'http://localhost:5000/api'
`No token provided`
This means the user is not logged in, or the token was not saved.
Check browser local storage for:
token
user
Check the Axios interceptor in `api.js`.
Database connection failed
Check:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=studentdb
Also confirm MySQL is running and `studentdb` exists.
Route not found
Compare frontend call with backend route.
Frontend:
API.get('/students');
Backend:
app.use('/api/students', studentRoutes);
router.get('/', authMiddleware, getStudents);
Together they form:
GET /api/students
27. Key Concepts To Remember

	| Component | A reusable React function that returns UI 
	| Page | A component used as a full screen route 
	| State | Data that can change in the UI 
	| `useEffect` | Runs code when a page loads or when values change 
	| Context | Global data shared across components 
	| Axios | Sends requests from frontend to backend 
	| Express Route | Defines an API endpoint 
	| Controller | Contains backend logic 
	| Middleware | Runs before a controller 
	| JWT | Login token used to access protected routes 
	| MySQL | Database that stores users and students 
28. Short Mental 
When learning this project, always ask:
1. Which React component starts the action?
2. Which `API` request does it send?
3. Which Express route receives the request?
4. Does the route use middleware?
5. Which controller function runs?
6. Which database table is used?
7. What JSON response comes back?
8. Which React state updates the screen?
If you can answer those questions, you understand the full stack flow.


