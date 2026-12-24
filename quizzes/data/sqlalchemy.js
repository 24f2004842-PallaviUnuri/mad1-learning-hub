window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS["sqlalchemy"] = {
  questions: [{
  "id": "6406532128217",
  "topic": "Flask-SQLAlchemy queries and LIKE",
  "prompt": "What is the output after the following Python code is executed? (Assume all entries are successfully committed to the database)",
  "code": "class User(db.Model):\n    __tablename__ = \"user\"\n    id = db.Column(db.Integer, primary_key=True)\n    mail_id = db.Column(db.String, unique=True)\n    password = db.Column(db.String, nullable=False)\n\n>>> u1=User(mail_id='abc@gmail.com',password='12345')\n>>> u2=User(mail_id='pxyz@gmail.com',password='abcd1234')\n>>> u3=User(mail_id='lmn@gmail.com',password='54321')\n>>> u4=User(mail_id='pqrst@gmail.com',password='xyz123')\n>>> db.session.add_all([u1,u2,u3,u4])\n>>> db.session.commit()\n>>> result=User.query.filter(User.mail_id.like('p%')).all()\n>>> print(len(result))",
  "options": [
    {
      "id": "a",
      "text": "1"
    },
    {
      "id": "b",
      "text": "2"
    },
    {
      "id": "c",
      "text": "3"
    },
    {
      "id": "d",
      "text": "4"
    }
  ],
  "answer": ["b"],
  "explanation": "User.mail_id.like('p%') matches mail_id values starting with 'p': u2 ('pxyz@gmail.com') and u4 ('pqrst@gmail.com'). len(result) is therefore 2."
},
{
  "id": "6406532265567",
  "type": "single",
  "topic": "Foreign keys and relationships",
  "prompt": "What is the primary difference between db.ForeignKey and db.relationship in this code?",
  "code": "from flask_sqlalchemy import SQLAlchemy\n\ndb = SQLAlchemy()\n\nclass Artist(db.Model):\n    id = db.Column(db.Integer, primary_key=True)\n    name = db.Column(db.String(100), nullable=False)\n    songs = db.relationship(\"Song\", backref=\"artist\")\n\nclass Song(db.Model):\n    id = db.Column(db.Integer, primary_key=True)\n    title = db.Column(db.String(100), nullable=False)\n    artist_id = db.Column(db.Integer, db.ForeignKey(\"artist.id\"))",
  "options": [
    {
      "id": "a",
      "text": "ForeignKey is used only for text columns, while relationship is used for integer columns."
    },
    {
      "id": "b",
      "text": "ForeignKey creates a database constraint, while relationship is a Python ORM property for navigating related objects."
    },
    {
      "id": "c",
      "text": "ForeignKey generates a list of songs, while relationship stores the artist ID."
    },
    {
      "id": "d",
      "text": "Both keywords do exactly the same thing."
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "The foreign key links database columns. The relationship exposes related objects through the ORM."
},
{
  "id": "6406532265559",
  "type": "comprehension",
  "topic": "Customer and order models",
  "prompt": "Use these Flask-SQLAlchemy models and tables for the following two questions.",
  "code": "class Customer(db.Model):\n    customer_id = db.Column(db.Integer, primary_key=True)\n    name = db.Column(db.String())\n    city = db.Column(db.String())\n    orders = db.relationship(\"Order\", backref=\"customer\")\n\nclass Order(db.Model):\n    order_id = db.Column(db.Integer, primary_key=True)\n    customer_id = db.Column(db.Integer, db.ForeignKey(\"customer.customer_id\"))\n    amount = db.Column(db.Integer)",
  "images": [
    {
      "src": "../assets/images/questions/mad1/6406532265559-customers.png",
      "alt": "Customer table with IDs 1 to 4",
      "caption": "Customer table"
    },
    {
      "src": "../assets/images/questions/mad1/6406532265559-orders.png",
      "alt": "Order table with IDs 101 to 104",
      "caption": "Order table"
    }
  ],
  "options": [],
  "answer": [],
  "explanation": ""
},
{
  "id": "6406532265560",
  "type": "single",
  "topic": "SQLAlchemy relationship results",
  "prompt": "What does result represent in this code?",
  "parentId": "6406532265559",
  "code": "customer = Customer.query.filter_by(name=\"Alice\").first()\nresult = customer.orders",
  "options": [
    {
      "id": "a",
      "text": "A list of Order objects with order_id 101 and 102"
    },
    {
      "id": "b",
      "text": "A list containing only the Order with order_id 101"
    },
    {
      "id": "c",
      "text": "A list containing only the amount values 500 and 700"
    },
    {
      "id": "d",
      "text": "A single Order object with order_id 101"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "Alice has customer_id 1, and orders 101 and 102 reference that customer. The relationship returns the related Order objects."
},
{
  "id": "6406532265561",
  "type": "multiple",
  "topic": "SQLAlchemy filtering and relationships",
  "prompt": "Which statements are correct for this code?",
  "parentId": "6406532265559",
  "code": "order = Order.query.filter_by(amount=500).order_by(Order.order_id).all()\nresult = order[1].customer.name",
  "options": [
    {
      "id": "a",
      "text": "result will have the value Alice."
    },
    {
      "id": "b",
      "text": "order is a list containing Order objects with order_id 101 and 104."
    },
    {
      "id": "c",
      "text": "order[1].customer gives the Customer object named Alice."
    },
    {
      "id": "d",
      "text": "order[1].customer gives the Customer object named David."
    },
    {
      "id": "e",
      "text": "result will have the value David."
    }
  ],
  "answer": [
    "b",
    "d",
    "e"
  ],
  "explanation": "The amount filter selects orders 101 and 104. After sorting, index 1 is order 104, belonging to David."
},
{
  "id": "6406532265575",
  "type": "comprehension",
  "topic": "Student model",
  "prompt": "Use this Flask-SQLAlchemy model and the database state described in each question.",
  "code": "from flask import Flask\nfrom flask_sqlalchemy import SQLAlchemy\n\napp = Flask(__name__)\napp.config[\"SQLALCHEMY_DATABASE_URI\"] = \"sqlite:///school.db\"\napp.config[\"SQLALCHEMY_TRACK_MODIFICATIONS\"] = False\ndb = SQLAlchemy(app)\n\nclass Student(db.Model):\n    id = db.Column(db.Integer, primary_key=True)\n    name = db.Column(db.String(50), nullable=False)\n    gpa = db.Column(db.Float, default=0.0)\n    is_active = db.Column(db.Boolean, default=True)\n\n    def __repr__(self):\n        return f\"<Student {self.name}>\"",
  "options": [],
  "answer": [],
  "explanation": ""
},
{
  "id": "6406532265576",
  "type": "single",
  "topic": "SQLAlchemy generated primary keys",
  "prompt": "Assume an empty database and the commands below in an application context. What do the two print statements output?",
  "parentId": "6406532265575",
  "code": "from app import *\napp.app_context().push()\ndb.create_all()\ns1 = Student(name=\"IITM\", gpa=8.8)\ndb.session.add(s1)\nprint(s1.id)\ndb.session.commit()\nprint(s1.id)",
  "options": [
    {
      "id": "a",
      "text": "0 and then 1"
    },
    {
      "id": "b",
      "text": "1 and then 1"
    },
    {
      "id": "c",
      "text": "None and then None"
    },
    {
      "id": "d",
      "text": "None and then 1"
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "Adding the object does not yet insert it. Commit flushes the insert and assigns the generated primary key."
},
{
  "id": "6406532265577",
  "type": "single",
  "topic": "SQLAlchemy first versus all",
  "prompt": "After inserting Student(id=1, name=\"MAD-I\", gpa=9.2), what are the values of res1, res2, and res3?",
  "parentId": "6406532265575",
  "code": "from app import app, db, Student\napp.app_context().push()\nres1 = Student.query.filter_by(id=99).first()\nres2 = Student.query.filter_by(name=\"NonExistent\").first()\nres3 = Student.query.filter_by(name=\"NonExistent\").all()",
  "options": [
    {
      "id": "a",
      "text": "res1 is None, res2 is None, and res3 raises NoResultFound."
    },
    {
      "id": "b",
      "text": "All three are None."
    },
    {
      "id": "c",
      "text": "res1 is None, res2 is None, and res3 is an empty list."
    },
    {
      "id": "d",
      "text": "res1 raises KeyError, res2 is None, and res3 is an empty list."
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "first() returns None when no row matches. all() returns an empty list."
},
{
  "id": "6406531404635",
  "type": "single",
  "topic": "SQLAlchemy delete cascade",
  "prompt": "If an Author is deleted through the ORM, what happens to its related Book objects?",
  "code": "class Author(db.Model):\n    id = db.Column(db.Integer, primary_key=True)\n    books = db.relationship(\"Book\", backref=\"author\", cascade=\"all, delete\")\n\nclass Book(db.Model):\n    id = db.Column(db.Integer, primary_key=True)\n    title = db.Column(db.String(80))\n    author_id = db.Column(db.Integer, db.ForeignKey(\"author.id\"))",
  "options": [
    {
      "id": "a",
      "text": "Books remain with author_id set to NULL."
    },
    {
      "id": "b",
      "text": "The books are also deleted."
    },
    {
      "id": "c",
      "text": "The books are marked inactive."
    },
    {
      "id": "d",
      "text": "An error always prevents deletion."
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "The relationship specifies delete cascade through cascade=\"all, delete\". Deleting the author through the ORM also deletes its related books."
},
{
  "id": "6406531404655",
  "type": "comprehension",
  "topic": "Library, author, and book models",
  "prompt": "Use these models and the route below for the next two questions.",
  "code": "from flask_sqlalchemy import SQLAlchemy\nfrom flask import Flask, jsonify\n\ndb = SQLAlchemy()\n\nclass Library(db.Model):\n    id = db.Column(db.Integer, primary_key=True)\n    name = db.Column(db.String(100), unique=True, nullable=False)\n    location = db.Column(db.String(200), nullable=False)\n    books = db.relationship(\"Book\", backref=\"library_ref\", lazy=True)\n\nclass Author(db.Model):\n    id = db.Column(db.Integer, primary_key=True)\n    name = db.Column(db.String(80), nullable=False)\n    email = db.Column(db.String(120), unique=True, nullable=False)\n    books = db.relationship(\"Book\", backref=\"author_ref\", lazy=True)\n\nclass Book(db.Model):\n    id = db.Column(db.Integer, primary_key=True)\n    title = db.Column(db.String(150), nullable=False)\n    isbn = db.Column(db.String(13), unique=True, nullable=False)\n    library_id = db.Column(db.Integer, db.ForeignKey(\"library.id\"), nullable=False)\n    author_id = db.Column(db.Integer, db.ForeignKey(\"author.id\"), nullable=False)\n    is_available = db.Column(db.Boolean, default=True)\n\n# Route in app.py\n@app.route(\"/books/<int:library_id>\", methods=[\"GET\"])\ndef get_library_books(library_id):\n    library = Library.query.get_or_404(library_id)\n    available_books = Book.query.filter_by(\n        library_id=library_id, is_available=True).all()\n    result = []\n    for book in available_books:\n        result.append({\"id\": book.id, \"title\": book.title,\n                       \"author\": book.author_ref.name, \"isbn\": book.isbn})\n    return jsonify({\"library\": library.name, \"location\": library.location,\n                    \"available_books\": result})",
  "options": [],
  "answer": [],
  "explanation": ""
},
{
  "id": "6406531404656",
  "type": "single",
  "topic": "Library model relationships",
  "prompt": "Which statement about the schema is correct?",
  "parentId": "6406531404655",
  "options": [
    {
      "id": "a",
      "text": "Book has a many-to-many relationship with both Library and Author."
    },
    {
      "id": "b",
      "text": "Each book can belong to multiple libraries."
    },
    {
      "id": "c",
      "text": "Each book belongs to one library and one author; each library and author can have multiple books."
    },
    {
      "id": "d",
      "text": "The unique isbn field allows duplicate values."
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "The non-null foreign keys on Book reference one library and one author each. Both parent models have collections of books."
},
{
  "id": "6406531404657",
  "type": "single",
  "topic": "Filtering available library books",
  "prompt": "What happens for GET /books/5 if library 5 exists but has no available books?",
  "parentId": "6406531404655",
  "options": [
    {
      "id": "a",
      "text": "The endpoint returns 404 because no books were found."
    },
    {
      "id": "b",
      "text": "The endpoint raises AttributeError while reading author_ref.name."
    },
    {
      "id": "c",
      "text": "The endpoint returns only the library name, without available_books."
    },
    {
      "id": "d",
      "text": "The endpoint returns library details and an empty available_books array."
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "The library lookup succeeds. all() returns an empty list, so the loop is skipped and jsonify includes the empty array."
},
{
  "id": "6406531423226",
  "type": "single",
  "topic": "SQLAlchemy in-memory changes",
  "prompt": "What is printed by this code?",
  "code": "student = Student.query.filter_by(id=2).first()\nstudent.name = \"Riya\"\ndb.session.add(student)\nprint(student.name)",
  "options": [
    {
      "id": "a",
      "text": "Riya"
    },
    {
      "id": "b",
      "text": "Name stored in database"
    },
    {
      "id": "c",
      "text": "None"
    },
    {
      "id": "d",
      "text": "Error"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "The Python object is updated in the session immediately. Printing student.name reads the new in-memory value."
},
{
  "id": "6406531423228",
  "type": "single",
  "topic": "SQLAlchemy dynamic relationships",
  "prompt": "What does SQLAlchemy's lazy='dynamic' do?",
  "options": [
    {
      "id": "a",
      "text": "Loads extra content from all tables"
    },
    {
      "id": "b",
      "text": "Returns a query object that can be filtered"
    },
    {
      "id": "c",
      "text": "Loads all related records immediately"
    },
    {
      "id": "d",
      "text": "Forces join queries at once"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "A dynamic relationship exposes a query-like object for further filtering before retrieving rows. This is the legacy dynamic loader behavior."
},
{
  "id": "6406531231140",
  "type": "multiple",
  "topic": "SQLAlchemy relationships and foreign keys",
  "prompt": "Assume foreign key constraints are enabled and no delete cascade is configured. Which statements are correct?",
  "options": [
    {
      "id": "a",
      "text": "A student's related test marks can be accessed through student.tests."
    },
    {
      "id": "b",
      "text": "A test_marks row cannot reference a nonexistent student."
    },
    {
      "id": "c",
      "text": "Deleting a test_marks row automatically deletes the student."
    },
    {
      "id": "d",
      "text": "A student can exist without any test_marks rows."
    }
  ],
  "answer": [
    "a",
    "b",
    "d"
  ],
  "explanation": "The relationship exposes tests on the student. The foreign key requires an existing student, but a student need not have tests. Deleting a child does not delete its parent.",
  "code": "class Student(db.Model):\n    __tablename__ = \"student\"\n    id = db.Column(db.Integer, primary_key=True)\n    name = db.Column(db.String)\n    tests = db.relationship(\"TestMarks\", backref=\"student\")\n\nclass TestMarks(db.Model):\n    __tablename__ = \"test_marks\"\n    id = db.Column(db.Integer, primary_key=True)\n    test_name = db.Column(db.String)\n    marks = db.Column(db.Integer, nullable=False)\n    student_id = db.Column(db.Integer, db.ForeignKey(\"student.id\"))"
},
{
  "id": "6406531231141",
  "type": "single",
  "topic": "SQLAlchemy inserting related rows",
  "prompt": "With these models and foreign keys enabled, which sequence reliably inserts the student and their marks?",
  "options": [
    {
      "id": "a",
      "code": "t = TestMarks(id=1, test_name=\"quiz_1\", marks=65, student_id=101)\ndb.add(t)\ndb.commit()\ns = Student(id=101, name=\"RAM\")\ndb.add(s)\ndb.commit()"
    },
    {
      "id": "b",
      "code": "s = Student(id=101, name=\"RAM\")\ndb.add(s)\ndb.commit()\nt = TestMarks(id=1, test_name=\"quiz_1\", marks=65, student_id=101)\ndb.add(t)\ndb.commit()"
    },
    {
      "id": "c",
      "code": "t = TestMarks(id=1, test_name=\"quiz_1\", marks=65, student_id=101)\ns = Student(id=101, name=\"RAM\")\ndb.add(t)\ndb.commit()\ndb.add(s)\ndb.commit()"
    },
    {
      "id": "d",
      "code": "t = TestMarks(id=1, test_name=\"quiz_1\", marks=65, student_id=101)\ns = Student(id=101, name=\"RAM\")\ndb.add(t)\ndb.commit()"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "Insert and commit the parent first, then insert the child with the matching foreign key.",
  "code": "class Student(db.Model):\n    __tablename__ = \"student\"\n    id = db.Column(db.Integer, primary_key=True)\n    name = db.Column(db.String)\n    tests = db.relationship(\"TestMarks\", backref=\"student\")\n\nclass TestMarks(db.Model):\n    __tablename__ = \"test_marks\"\n    id = db.Column(db.Integer, primary_key=True)\n    test_name = db.Column(db.String)\n    marks = db.Column(db.Integer, nullable=False)\n    student_id = db.Column(db.Integer, db.ForeignKey(\"student.id\"))"
}
]
};
