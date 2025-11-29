import buildServer from "./app";

const listenServer = () => {
  const server = buildServer();

  try {
    const PORT = Number(process.env.PORT) || 3000;
    server.listen({ port: PORT, host: "0.0.0.0" }, () => {
      console.log(`${new Date()}`);
      console.log(`Server listen on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log(`Server crash: ${error}`);
    process.exit(1);
  }
};
listenServer();
