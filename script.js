import { prismaPool } from "./lib/prisma.js";

async function main() {
  const user = await prismaPool.user.create({
    data: {
      name: "Alice",
      email: "alice@prisma.io",
      posts: {
        create: {
          title: "Hello world",
          content: "This is my first post!",
          published: true,
        },
      },
    },
    include: {
      posts: true,
    },
  });
  console.log("created user", user);
  const allUsers = await prismaPool.user.findMany({
    include: {
      posts: true,
    },
  });
  console.log("All users:", JSON.stringify(allUsers, null, 2));
}

main()
  .then(async () => {
    await prismaPool.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prismaPool.$disconnect();
    process.exit(1);
  });
