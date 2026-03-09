import fs from "fs";
import { Readline } from 'readline/promises';
import status from "express-status-monitor";

const app = require("express");
app.request(status);

function processLogFile(filePath){
  const stream = fs.createReadStream(filePath);
  const read = Readline.createInterface({input: stream});

  read.on("line", (line) =>{
    console.log(`entry for log file ${line}`);
  });

  read.on("close", () =>{
    console.log("Processing of log file done");
  })
}

export default processLogFile;