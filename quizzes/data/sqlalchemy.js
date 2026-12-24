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
}]
};
