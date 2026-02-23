# GraphQL API

A simple GraphQL API built with Express and `express-graphql`.

## Setup

```bash
npm install
```

## Run

```bash
node index.js
```

The server starts at **http://localhost:4000/graphql** with a GraphiQL interface for testing.

## Example Queries

**Get a user:**

```graphql
{
  user(id: 1) {
    id
    name
    email
  }
}
```

**Create a user:**

```graphql
mutation {
  createUser(id: 3, name: "Charlie", email: "charlie@example.com")
}
```
