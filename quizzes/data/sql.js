window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS["sql"] = {
  questions: [{
  "id": "6406531852108",
  "type": "single",
  "topic": "Flask-SQLAlchemy model constraints vs SQL DDL",
  "prompt": "Consider the following SQL create statement.\n\nWhich of the following flask_sqlalchemy models will create exactly the same table as created by the above SQL command?",
  "code": "CREATE TABLE employee (\n  emp_id INTEGER NOT NULL,\n  emp_code VARCHAR() NOT NULL,\n  name VARCHAR(),\n  salary INTEGER NOT NULL,\n  join_date DATE NOT NULL,\n  PRIMARY KEY (emp_id),\n  UNIQUE (emp_code),\n  UNIQUE (name)\n)",
  "options": [
    {
      "id": "a",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;border-left:4px solid #ef4444;\"><code>class Employee(db.Model):\n  emp_id = db.Column(db.Integer(), unique=True)\n  emp_code = db.Column(db.String(), primary_key=True)\n  name = db.Column(db.String(), unique=False)\n  salary = db.Column(db.Integer())\n  join_date = db.Column(db.Date())</code></pre>"
    },
    {
      "id": "b",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;border-left:4px solid #38bdf8;\"><code>class Employee(db.Model):\n  emp_id = db.Column(db.Integer(), primary_key=True)\n  emp_code = db.Column(db.String(), nullable=False, unique=True)\n  name = db.Column(db.String(), unique=True)\n  salary = db.Column(db.Integer(), nullable=False)\n  join_date = db.Column(db.Date(), nullable=False)</code></pre>"
    },
    {
      "id": "c",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;border-left:4px solid #ef4444;\"><code>class Employee(db.Model):\n  emp_id = db.Column(db.Integer(), primary_key=True)\n  emp_code = db.Column(db.String(), unique=True)\n  name = db.Column(db.String(), unique=True, nullable=False)\n  salary = db.Column(db.Integer(), nullable=False)\n  join_date = db.Column(db.Date(), nullable=False)</code></pre>"
    },
    {
      "id": "d",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;border-left:4px solid #ef4444;\"><code>class Employee(db.Model):\n  emp_id = db.Column(db.Integer(), nullable=False)\n  emp_code = db.Column(db.String(), unique=True)\n  name = db.Column(db.String())\n  salary = db.Column(db.Integer(), nullable=False)\n  join_date = db.Column(db.Date(), nullable=False)</code></pre>"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "The SQL statement defines emp_id as PRIMARY KEY (NOT NULL), emp_code as NOT NULL + UNIQUE, name as UNIQUE (nullable), and salary and join_date as NOT NULL. Option b matches all column types and constraints. Option a swaps the primary key and sets unique=False on name; option c adds nullable=False to name and omits nullable=False on emp_code; option d omits primary_key=True on emp_id and unique=True on name."
},
{
  "id": "6406531852119",
  "type": "comprehension",
  "topic": "Relational database schema and SQL/SQLAlchemy joins",
  "prompt": "A Household Services Application maintains the following three tables:\n\nThe Requests table represents service bookings made by customers. Based on the above data, answer the given subquestions.",
  "images": [
    {
      "src": "../assets/images/questions/mad1/6406531852119-customers.png",
      "alt": "Table: Customers (id, name, email)"
    },
    {
      "src": "../assets/images/questions/mad1/6406531852119-services.png",
      "alt": "Table: Services (id, service_name, price)"
    },
    {
      "src": "../assets/images/questions/mad1/6406531852119-requests.png",
      "alt": "Table: Requests (id, customer_id, service_id, status)"
    }
  ],
  "options": [],
  "answer": [],
  "explanation": "Shared context block for subquestions 19, 20, and 21 (excluded from scoring). Customers has (1, Rohan Sharma, rohan@example.com), (2, Meera Iyer, meera@example.com), and (3, Arjun Patel, arjun@example.com). Services has (101, Plumbing, 500), (102, Electrical Repair, 700), and (103, House Cleaning, 300). Requests links customer_id and service_id with status: (1, 1, 101, Completed), (2, 1, 103, Pending), (3, 2, 102, Completed), (4, 3, 101, Pending), and (5, 3, 103, Completed)."
},
{
  "id": "6406531852120",
  "type": "single",
  "parentId": "6406531852119",
  "topic": "Relational database schema and SQL/SQLAlchemy joins",
  "prompt": "Which SQL query correctly retrieves the customer names and the services they requested?",
  "options": [
    {
      "id": "a",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>SELECT c.name, s.service_name\nFROM customers c, services s\nWHERE c.id = s.id;</code></pre>"
    },
    {
      "id": "b",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>SELECT c.name, r.status\nFROM customers c\nJOIN services s ON c.id = s.id;</code></pre>"
    },
    {
      "id": "c",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>SELECT c.name, s.service_name\nFROM customers c\nJOIN requests r ON c.id = r.customer_id\nJOIN services s ON r.service_id = s.id;</code></pre>"
    },
    {
      "id": "d",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>SELECT c.name, s.service_name\nFROM services s\nLEFT JOIN customers c ON s.id = c.id;</code></pre>"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "Customers and Services are related through the Requests junction table (customer_id and service_id). Option c joins customers -> requests (on c.id = r.customer_id) -> services (on r.service_id = s.id) and selects c.name and s.service_name. Options a, b, and d incorrectly join customers directly to services on id."
},
{
  "id": "6406531852121",
  "type": "single",
  "parentId": "6406531852119",
  "topic": "SQL aggregation and GROUP BY",
  "prompt": "Which query finds the number of service requests made by each customer?",
  "options": [
    {
      "id": "a",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>SELECT r.customer_id, COUNT(*) AS total_requests\nFROM requests r;</code></pre>"
    },
    {
      "id": "b",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>SELECT c.name, COUNT(r.service_id) AS total_requests\nFROM customers c\nJOIN requests r ON c.id = r.customer_id\nGROUP BY c.name;</code></pre>"
    },
    {
      "id": "c",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>SELECT c.name, COUNT(s.id) AS total_requests\nFROM customers c\nJOIN services s ON c.id = s.id\nGROUP BY c.name;</code></pre>"
    },
    {
      "id": "d",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>SELECT c.name, r.service_id\nFROM customers c\nJOIN requests r ON c.id = r.customer_id;</code></pre>"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "Option b joins customers with requests on c.id = r.customer_id, groups by c.name, and counts the requests per customer using COUNT(r.service_id) AS total_requests. Option a lacks a GROUP BY clause, option c joins customers directly to services on id, and option d omits aggregation."
},
{
  "id": "6406531852122",
  "type": "single",
  "parentId": "6406531852119",
  "topic": "Flask-SQLAlchemy queries and relationships",
  "prompt": "If the given tables are mapped to Flask-SQLAlchemy models (Customer, Service, Request), which query correctly retrieves all services requested by customer with id=1?",
  "options": [
    {
      "id": "a",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>customer = Customer.query.filter_by(id=1).first()\nservices = Service.query.all()</code></pre>"
    },
    {
      "id": "b",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>services = Service.query.filter_by(customer_id=1).all()</code></pre>"
    },
    {
      "id": "c",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>customer = Customer.query.get(1)\nservices = [r.service for r in customer.requests]</code></pre>"
    },
    {
      "id": "d",
      "previewHtml": "<pre style=\"background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;\"><code>services = Request.query.filter_by(id=1).all()</code></pre>"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "Option c fetches Customer with id=1 and traverses its requests relationship to collect each related Service ([r.service for r in customer.requests]). Option a returns all services, option b assumes a non-existent customer_id column on Service, and option d filters Request by its own primary key id=1 rather than customer_id=1."
},
{
  "id": "6406531852126",
  "type": "single",
  "topic": "Sorting SQL results",
  "prompt": "Which query lists all products sorted from expensive to cheap?",
  "image": "../assets/images/questions/mad1/6406531852126-products.png",
  "imageAlt": "Products table: Pen 10, Bag 450, Watch 800, Shoes 1300.",
  "options": [
    {
      "id": "a",
      "text": "SELECT * FROM products ORDER BY price ASC;"
    },
    {
      "id": "b",
      "text": "SELECT * FROM products ORDER BY price DESC;"
    },
    {
      "id": "c",
      "text": "SELECT price FROM products;"
    },
    {
      "id": "d",
      "text": "SELECT MAX(price) FROM products;"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "ORDER BY price DESC sorts all rows by price from highest to lowest. ASC sorts in the opposite direction, and MAX returns only the maximum price."
}
]
};
