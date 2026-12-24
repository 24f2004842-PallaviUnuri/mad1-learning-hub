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
}]
};
