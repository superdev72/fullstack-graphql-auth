const express = require("express");
const { ApolloServer } = require("apollo-server-express");
const { PrismaClient } = require("@prisma/client");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const typeDefs = require("./schema");
const resolvers = require("./resolvers");
const { buildContext } = require("./context");

const prisma = new PrismaClient();
const app = express();

// Add body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(cors({ origin: true, credentials: true }));
app.use(cookieParser());

async function start() {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req, res }) => buildContext({ req, res, prisma }),
  });
  await server.start();
  server.applyMiddleware({
    app,
    path: "/graphql",
    cors: { origin: true, credentials: true },
  });

  const port = process.env.PORT || 4000;
  app.listen({ port }, () =>
    console.log(
      `🚀 Server ready at http://localhost:${port}${server.graphqlPath}`
    )
  );
}

start().catch((e) => {
  console.error(e);
  process.exit(1);
});
