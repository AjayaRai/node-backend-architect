# Node Architecture

This project has foundational files/folders structure, which can be used as a template to build complex system with simple example code.

<strong>Below is the core of the architecture:</strong><br/>

HTTP Request<br/>
↓<br/>
Routes (URL mapping)<br/>
↓<br/>
Controller (HTTP handling - translates HTTP to service call)<br/>
↓<br/>
Service (business logic)<br/>
↓<br/>
Repository (data access)<br/>
↓<br/>
Database / Data<br/>

<strong>In terms of Middleware, it sits into the below flow:</strong>

HTTP Request<br/>
↓<br/>
Routes (URL matching happens here)<br/>
↓<br/>
❗ If NO route matched → notFoundMiddleware<br/>
↓<br/>
Error Middleware<br/>

<strong>Additionally, Middleware can be upgraded as below:</strong>

Request<br/>
↓<br/>
[Security Check 🔐] ← auth middleware<br/>
↓<br/>
[Validation Check 📋] ← validation middleware<br/>
↓<br/>
[Logging 📝] ← logger middleware<br/>
↓<br/>
Controller<br/>

APIs that can be used:

- GET http://localhost:3000/api/v1/users
- GET http://localhost:3000/api/v1/users/:id
- POST http://localhost:3000/api/v1/users

POST call requires json request body as below:

```
{
"name": "Charlie",
"email": "charlie@example.com"
}
```
