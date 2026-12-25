// 多测试点判题器：node judge_sum.mjs 你的程序.exe
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const exe = process.argv[2];
const data = JSON.parse(readFileSync("gen_sum.json", "utf8"));
const norm = (s) => s.replace(/\r\n/g, "\n").replace(/\s+$/, "");

let pass = 0, fail = 0;
for (let i = 0; i < data.inputs.length; i++) {
  let got = "";
  try {
    got = norm(execFileSync(exe, [], { input: data.inputs[i], encoding: "utf8", timeout: 5000 }));
  } catch (e) {
    console.log("测试点 " + (i + 1) + " [FAIL] 运行异常/超时");
    fail++; continue;
  }
  const want = norm(data.outputs[i]);
  if (got === want) { pass++; continue; }
  fail++;
  console.log("测试点 " + (i + 1) + " [FAIL]");
  console.log("   输入: " + JSON.stringify(data.inputs[i]).slice(0, 120));
  console.log("   期望: " + JSON.stringify(want).slice(0, 100));
  console.log("   你的: " + JSON.stringify(got).slice(0, 100));
  if (fail >= 3) { console.log("...(只显示前 3 个失败)"); break; }
}
console.log("\n通过 " + pass + " / " + (pass + fail) +
  (fail === 0 ? "  —— 全部通过！这题毕业了 🎉" : ""));
