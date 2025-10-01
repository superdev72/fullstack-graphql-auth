const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const SALT_ROUNDS = 10;

const ensureAuth = (ctx) => {
  if (!ctx.user) throw new Error("Not authenticated");
  return ctx.user;
};

module.exports = {
  Query: {
    me: async (_, __, ctx) => {
      if (!ctx.user) return null;
      return ctx.prisma.user.findUnique({ where: { id: Number(ctx.user.id) } });
    },
    posts: async (_, __, ctx) => {
      return ctx.prisma.post.findMany({
        include: { author: true },
        orderBy: { createdAt: "desc" },
      });
    },
    post: async (_, { id }, ctx) => {
      return ctx.prisma.post.findUnique({
        where: { id: Number(id) },
        include: { author: true },
      });
    },
  },

  Mutation: {
    register: async (_, { email, password, name }, ctx) => {
      const existing = await ctx.prisma.user.findUnique({ where: { email } });
      if (existing) throw new Error("Email already in use");
      const hashed = await bcrypt.hash(password, SALT_ROUNDS);
      const user = await ctx.prisma.user.create({
        data: { email, password: hashed, name },
      });
      const token = jwt.sign(
        { userId: user.id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );
      return { token, user };
    },

    login: async (_, { email, password }, ctx) => {
      const user = await ctx.prisma.user.findUnique({ where: { email } });
      if (!user) throw new Error("No such user");
      const ok = await bcrypt.compare(password, user.password);
      if (!ok) throw new Error("Invalid password");
      const token = jwt.sign(
        { userId: user.id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );
      return { token, user };
    },

    createPost: async (_, { title, content }, ctx) => {
      const user = ensureAuth(ctx);
      return ctx.prisma.post.create({
        data: { title, content, author: { connect: { id: Number(user.id) } } },
        include: { author: true },
      });
    },

    updatePost: async (_, { id, title, content }, ctx) => {
      const user = ensureAuth(ctx);
      const post = await ctx.prisma.post.findUnique({
        where: { id: Number(id) },
      });
      if (!post) throw new Error("Post not found");
      if (post.authorId !== Number(user.id)) throw new Error("Not allowed");
      return ctx.prisma.post.update({
        where: { id: Number(id) },
        data: { title: title ?? post.title, content: content ?? post.content },
        include: { author: true },
      });
    },

    deletePost: async (_, { id }, ctx) => {
      const user = ensureAuth(ctx);
      const post = await ctx.prisma.post.findUnique({
        where: { id: Number(id) },
      });
      if (!post) throw new Error("Post not found");
      if (post.authorId !== Number(user.id)) throw new Error("Not allowed");
      await ctx.prisma.post.delete({ where: { id: Number(id) } });
      return true;
    },
  },

  User: {
    posts: (parent, _, ctx) =>
      ctx.prisma.post.findMany({ where: { authorId: parent.id } }),
  },

  Post: {
    author: (parent, _, ctx) =>
      ctx.prisma.user.findUnique({ where: { id: parent.authorId } }),
  },
};
