import fastify from "fastify";

export const app = fastify();

app.get("/", function (request, reply) {
  reply.send("🌍 Hello World!");
});
