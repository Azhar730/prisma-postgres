import { Server } from "http";
import app from "./app";
// import config from "./config";

const port = 4000
// const port = config.port

async function main() {
  app.listen(port, () => {
    console.log("Postgres is listening on port", port);
  });
}
main()