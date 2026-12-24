window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS["rest-api"] = {
  questions: [{
  "id": "6406532128246",
  "topic": "HTTP POST requests with curl",
  "prompt": "What does the following curl command do?",
  "code": "curl -X POST -d \"email=user@test.com&password=secret\" https://auth/signin",
  "options": [
    {
      "id": "a",
      "text": "Sends a POST request to retrieve authentication data."
    },
    {
      "id": "b",
      "text": "Sends a POST request to send form data."
    },
    {
      "id": "c",
      "text": "Sends a POST request to send JSON data."
    },
    {
      "id": "d",
      "text": "Sends a POST request to retrieve user credentials."
    }
  ],
  "answer": ["b"],
  "explanation": "The -d (--data) flag sends the body in application/x-www-form-urlencoded format by default, and -X POST specifies the POST HTTP method, so it sends form data to https://auth/signin."
},
{
  "id": "6406532128229",
  "topic": "Flask-RESTful reqparse validation",
  "prompt": "Assume that the Flask app is running at http://127.0.0.1:5000. The client sends the below CURL request in the git bash terminal. What will be the response?",
  "code": "# File name: app.py\nfrom flask_restful import reqparse, Resource, Api\nfrom flask import Flask\n\nparser = reqparse.RequestParser()\nparser.add_argument(\"n\", type=int, required=True)\napp = Flask(__name__)\napi = Api(app)\n\nclass MyResponse(Resource):\n    def post(self):\n        args = parser.parse_args()\n        return args\n\napi.add_resource(MyResponse, \"/\")\napp.run(debug=True)\n\n# Command:\ncurl -X POST http://127.0.0.1:5000 -H \"Content-Type: application/json\" -d '{}'",
  "options": [
    {
      "id": "a",
      "text": "{\"n\": None}"
    },
    {
      "id": "b",
      "text": "Runtime error"
    },
    {
      "id": "c",
      "text": "400 Bad Request"
    },
    {
      "id": "d",
      "text": "{}"
    }
  ],
  "answer": ["c"],
  "explanation": "parser.add_argument(\"n\", type=int, required=True) makes \"n\" mandatory in the request payload. Sending an empty JSON body \"{}\" fails validation during parser.parse_args(), so Flask-RESTful responds with HTTP 400 Bad Request (including a message about the missing required parameter)."
},
{
  "id": "6406531852131",
  "type": "multiple",
  "topic": "Flask-RESTful resource routes",
  "prompt": "Which of the following requests will execute successfully with this resource?",
  "code": "class UserResource(Resource):\n    def get(self, user_id=None):\n        if user_id:\n            return {\"message\": \"User details\", \"id\": user_id}, 200\n        return {\"message\": \"All users\"}, 200\n\n    def post(self):\n        return {\"message\": \"User created\"}, 201\n\napi.add_resource(UserResource, \"/users\", \"/users/<int:user_id>\")",
  "options": [
    {
      "id": "a",
      "text": "GET /users - returns 200 with all users"
    },
    {
      "id": "b",
      "text": "GET /users/5 - returns 200 with user details for ID 5"
    },
    {
      "id": "c",
      "text": "POST /users - returns 201 with user created message"
    },
    {
      "id": "d",
      "text": "POST /users/5 - returns 201 with user created message"
    }
  ],
  "answer": [
    "a",
    "b",
    "c"
  ],
  "explanation": "Both GET paths match get(), and POST /users calls post() without arguments. POST /users/5 passes user_id to post(), which does not accept it."
},
{
  "id": "6406532265578",
  "type": "single",
  "topic": "Flask-RESTful HTTP methods",
  "prompt": "What does the API return for DELETE /product/101?",
  "code": "from flask import Flask\nfrom flask_restful import Api, Resource\n\napp = Flask(__name__)\napi = Api(app)\n\nclass ProductResource(Resource):\n    def get(self, product_id):\n        return {\"id\": product_id, \"name\": \"Laptop\"}, 200\n\n    def post(self, product_id):\n        return {\"message\": \"Updated\"}, 201\n\napi.add_resource(ProductResource, \"/product/<int:product_id>\")",
  "options": [
    {
      "id": "a",
      "text": "Bad Request with status 405"
    },
    {
      "id": "b",
      "text": "{\"message\": \"The method is not allowed for the requested URL.\"} with status 405"
    },
    {
      "id": "c",
      "text": "HTTP 404 Not Found"
    },
    {
      "id": "d",
      "text": "HTTP 500 Internal Server Error"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "The resource implements GET and POST but has no DELETE method, so Flask-RESTful returns 405 Method Not Allowed."
},
{
  "id": "6406532265573",
  "type": "multiple",
  "topic": "Flask method routing",
  "prompt": "Which statements about request handling in this application are correct?",
  "code": "from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.route(\"/resource\", methods=[\"GET\"])\ndef get_resource():\n    return \"Resource Data\", 200\n\n@app.route(\"/resource\", methods=[\"POST\"])\ndef create_resource():\n    return \"Resource Created\", 201\n\n@app.route(\"/resource/<int:res_id>\", methods=[\"DELETE\", \"PUT\"])\ndef modify_resource(res_id):\n    if request.method == \"DELETE\":\n        return f\"Deleted {res_id}\", 200\n    return f\"Updated {res_id}\", 200\n\napp.run(debug=True)",
  "options": [
    {
      "id": "a",
      "text": "GET /resource returns status 200 and Resource Data."
    },
    {
      "id": "b",
      "text": "POST /resource returns status 201 and Resource Created."
    },
    {
      "id": "c",
      "text": "GET /resource/10 returns status 200 and Deleted 10."
    },
    {
      "id": "d",
      "text": "GET /resource/10 returns status 200 and Updated 10."
    },
    {
      "id": "e",
      "text": "PUT /resource returns HTTP 405 Method Not Allowed."
    }
  ],
  "answer": [
    "a",
    "b",
    "e"
  ],
  "explanation": "The collection route accepts GET and POST. The item route accepts DELETE and PUT with an integer ID."
},
{
  "id": "6406531404627",
  "type": "single",
  "topic": "Partial HTTP updates",
  "prompt": "Which HTTP method is most appropriate for updating only the profile picture of an existing user?",
  "options": [
    {
      "id": "a",
      "text": "POST"
    },
    {
      "id": "b",
      "text": "PATCH"
    },
    {
      "id": "c",
      "text": "PUT"
    },
    {
      "id": "d",
      "text": "DELETE"
    }
  ],
  "answer": [
    "b"
  ],
  "explanation": "PATCH applies a partial update to a resource. PUT generally replaces the representation."
},
{
  "id": "6406531404646",
  "type": "multiple",
  "topic": "REST method semantics",
  "prompt": "Which statements about REST API design are correct?",
  "options": [
    {
      "id": "a",
      "text": "PUT requests should be idempotent."
    },
    {
      "id": "b",
      "text": "GET request bodies are a standard way to send complex queries."
    },
    {
      "id": "c",
      "text": "PATCH is used for partial updates."
    },
    {
      "id": "d",
      "text": "DELETE must return the deleted resource."
    }
  ],
  "answer": [
    "a",
    "c"
  ],
  "explanation": "PUT is idempotent and PATCH applies partial changes. GET bodies have no generally defined semantics, and DELETE need not return a representation."
},
{
  "id": "6406531423247",
  "type": "multiple",
  "topic": "Flask-RESTful method signatures",
  "prompt": "Which requests cause a runtime error due to a method signature mismatch?",
  "code": "from flask import Flask\nfrom flask_restful import Resource, Api\napp = Flask(__name__)\napi = Api(app)\n\nclass MyApiResource(Resource):\n    def get(self):\n        return {\"response\": \"GET\"}, 200\n\n    def post(self, value):\n        return {\"response\": \"POST\", \"value\": value}, 200\n\napi.add_resource(MyApiResource, \"/\", \"/<int:value>\")",
  "options": [
    {
      "id": "a",
      "code": "curl http://127.0.0.1:5000/1025 -X GET"
    },
    {
      "id": "b",
      "code": "curl http://127.0.0.1:5000/1025 -X POST"
    },
    {
      "id": "c",
      "code": "curl http://127.0.0.1:5000/ -X POST"
    },
    {
      "id": "d",
      "code": "curl http://127.0.0.1:5000/ -X GET"
    }
  ],
  "answer": [
    "a",
    "c"
  ],
  "explanation": "GET /1025 passes value to get(), which does not accept it. POST / calls post() without its required value."
},
{
  "id": "6406531423254",
  "type": "comprehension",
  "topic": "Flask-RESTful student and course resources",
  "prompt": "Use this API for the next two questions.",
  "code": "from flask import Flask\nfrom flask_restful import Api, Resource, reqparse\napp = Flask(__name__)\napi = Api(app)\n\nclass StudentResource(Resource):\n    def get(self, student_id=None):\n        if student_id:\n            return {\"message\": \"Student details\", \"id\": student_id}, 200\n        return {\"message\": \"All students\"}, 200\n\n    def post(self):\n        parser = reqparse.RequestParser()\n        parser.add_argument(\"name\", required=True)\n        parser.add_argument(\"age\", type=int, required=True)\n        args = parser.parse_args()\n        return {\"message\": \"Student created\", \"data\": args}, 201\n\n    def put(self, student_id):\n        return {\"message\": \"Student updated\", \"id\": student_id}, 200\n\n    def delete(self, student_id):\n        return {\"message\": \"Student deleted\", \"id\": student_id}, 204\n\nclass CourseResource(Resource):\n    def get(self, course_code):\n        return {\"course\": course_code, \"status\": \"active\"}, 200\n\n    def post(self, course_code, student_id):\n        return {\"message\": \"Student enrolled\", \"course\": course_code,\n                \"student_id\": student_id}, 201\n\napi.add_resource(StudentResource, \"/students\", \"/students/<int:student_id>\")\napi.add_resource(CourseResource, \"/courses/<string:course_code>\",\n                 \"/courses/<string:course_code>/enroll/<int:student_id>\")",
  "options": [],
  "answer": [],
  "explanation": ""
},
{
  "id": "6406531423255",
  "type": "single",
  "topic": "Flask-RESTful route arguments",
  "prompt": "Which request causes a runtime error because the method signature does not match the route?",
  "parentId": "6406531423254",
  "options": [
    {
      "id": "a",
      "code": "curl http://127.0.0.1:5000/students/123 -X PUT"
    },
    {
      "id": "b",
      "code": "curl http://127.0.0.1:5000/students -X POST -d \"name=Jay&age=20\""
    },
    {
      "id": "c",
      "code": "curl http://127.0.0.1:5000/courses/CS101 -X POST"
    },
    {
      "id": "d",
      "code": "curl http://127.0.0.1:5000/students/123 -X DELETE"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "CourseResource.post requires both course_code and student_id. The /courses/CS101 route supplies only course_code."
},
{
  "id": "6406531423256",
  "type": "single",
  "topic": "Flask-RESTful response status codes",
  "prompt": "What status codes are returned for these requests?\n1. POST /students with name=Ashish only\n2. POST /courses/CS101/enroll/456\n3. DELETE /students/789",
  "parentId": "6406531423254",
  "options": [
    {
      "id": "a",
      "text": "400, 201, 204"
    },
    {
      "id": "b",
      "text": "201, 201, 204"
    },
    {
      "id": "c",
      "text": "400, 405, 204"
    },
    {
      "id": "d",
      "text": "201, 405, 200"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "The first request lacks the required age. The enrollment route returns 201, and the delete route returns 204."
}
]
};
