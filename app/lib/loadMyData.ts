import fs from "fs";
import path from "path";

export function loadMyData() {
  const filePath = path.join(process.cwd(), "/app/data/mydata.json");
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}
