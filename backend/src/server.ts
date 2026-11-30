import { createServer } from "node:http";
import { handleRequest } from "./app.js";

const PORT = Number(process.env.PORT ?? 4000);

const server = createServer(handleRequest);

server.listen(PORT, () => {
  console.log(`Backend API listening on http://localhost:${PORT}`);
});
