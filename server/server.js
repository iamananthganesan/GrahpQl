import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

const Users = [
  { id: "1", name: "John Doe", age: 28, isMarried: false },
  { id: "2", name: "Jane Smith", age: 34, isMarried: true },
  { id: "3", name: "Sam Johnson", age: 45, isMarried: true },
  { id: "4", name: "Alice Brown", age: 23, isMarried: false },
];

const typeDefs = `
    type Query {
        getUsers: [User]
        getUserById(id: ID!): User
    }

    type Mutation {
        createUser(name: String!, age: Int!, isMarried: Boolean!): User        
    }

    type User{
        id: ID,
        name: String,
        age: Int,
        isMarried: Boolean
    }
`;

const resolvers = {
  Query: {
    getUsers: () => {
      return Users;
    },
    //Parent is allows to access the parent object
    getUserById: (parent, args) => {
      return Users.find((user) => user.id === args.id);
    },
  },
  Mutation: {
    createUser: (parent, args) => {
      const { name, age, isMarried } = args;
      const newUser = {
        id: Users.length + 1,
        name,
        age,
        isMarried,
      };
      Users.push(newUser);
      return newUser;
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});
console.log(`🚀  Server ready at: ${url}`);

// Query, -Read the data
// Mutation, Create, Update, Delete,
// Subscription

// typeDefs (Schema) Defining the types
// Resolvers - Functions to fetch the data for those types

// Apollo Server, GraphQL Yoga, Mercurius (Fastify Plugin)
