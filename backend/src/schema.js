const { gql } = require("apollo-server-express");

module.exports = gql`
  type Query {
    me: User
    posts: [Post!]!
    post(id: Int!): Post
  }

  type Mutation {
    register(email: String!, password: String!, name: String): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    createPost(title: String!, content: String): Post!
    updatePost(id: Int!, title: String, content: String): Post!
    deletePost(id: Int!): Boolean!
  }

  type User {
    id: Int!
    email: String!
    name: String
    posts: [Post!]!
  }

  type Post {
    id: Int!
    title: String!
    content: String
    author: User!
    createdAt: String!
    updatedAt: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }
`;
