const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const database = {
  users: [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
  ],
};

// Define the GraphQL schema
const schema = buildSchema(`
    type User {
    id: Int
    name: String
    email: String
    }
    type Query {
    user (id: Int!): User
    }
    type Mutation {
    createUser (id: Int!, name: String!, email: String!): Boolean
    }

`);

// Define the root resolver
const root = {
  user: ({ id }) => database.users.find((u) => u.id === id) || null,
  createUser: ({ id, name, email }) => {
    if (database.users.find((u) => u.id === id)) {
      return false; // User with the same ID already exists
    }
    database.users.push({ id, name, email });
    return true; // User created successfully
  },
};

// Create an Express app
const app = express();

// Set up the GraphQL endpoint
app.use(
  "/graphql",
  graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true, // Enable GraphiQL interface
  }),
);

const PORT = 4000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}/graphql`);
});
