import cluster from "node:cluster";
import os from "os";

const app =require("express");
const port = 8000;

const totalCPUs = os.cpus().length;

if (cluster.isPrimary) {
  console.log(`Master process ${process.pid} is running`);

  for (let i = 0; i < totalCPUs; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died. Restarting...`);
    cluster.fork();
  });
} 
else {
  app.get("/", (req, res) => {
    res.json({
      message: `Hello from Express Server ${process.pid} `,
    });
  });

  app.listen(port, () => {
    console.log(`Worker ${process.pid} started server at port:${port}`);
  });
}