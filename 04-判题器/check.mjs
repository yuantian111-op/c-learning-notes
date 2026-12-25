// 本地判题器（把 check.mjs 和 case*.in/case*.out 放在同一个文件夹）
// 用法:  node check.mjs 你的程序.exe
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const exe = process.argv[2];
if (!exe) { console.log("用法: node check.mjs 你的程序.exe"); process.exit(1); }

const cases = [
  { name: "测试点1：题目样例", ins: "case1.in", exp: "case1.out" },
  { name: "测试点2：只有一行 + 结尾没换行", ins: "case2.in", exp: "case2.out" },
  { name: "测试点3：100 行压力", ins: "case3.in", exp: "case3.out" },
  { name: "测试点4：大数溢出（long long 考验）", ins: "case4.in", exp: "case4.out" },
  { name: "测试点5：0 0 结尾 + 中间夹 b=0 陷阱行", ins: "case5.in", exp: "case5.out" },
  { name: "测试点6：没有 0 0 结尾，直接 EOF", ins: "case6.in", exp: "case6.out" },
  { name: "测试点7：第一组就是 0 0（应无输出）", ins: "case7.in", exp: "case7.out" },
  { name: "测试点8：0 在第一位 / 第二位（合法输入）", ins: "case8.in", exp: "case8.out" },
  { name: "测试点9：负数 + 超大数混合", ins: "case9.in", exp: "case9.out" },
];

const norm = (s) => s.replace(/\r\n/g, "\n").replace(/\s+$/, "");
let allPass = true;

for (const c of cases) {
  const input = readFileSync(c.ins);
  const want = norm(readFileSync(c.exp, "utf8"));
  let got = "", crashed = null;
  try {
    got = norm(execFileSync(exe, [], { input, encoding: "utf8", timeout: 5000 }));
  } catch (e) {
    crashed = e.killed ? "超时(>5秒)" : (e.status === null ? "运行失败" : "退出码 " + e.status);
    got = norm((e.stdout ?? "").toString());
  }
  if (crashed) {
    allPass = false;
    console.log("[FAIL] " + c.name + "  -> " + crashed);
    continue;
  }
  if (got === want) {
    console.log("[PASS] " + c.name);
  } else {
    allPass = false;
    const gl = got.split("\n"), wl = want.split("\n");
    console.log("[FAIL] " + c.name);
    console.log("   期望 " + wl.length + " 行，你输出了 " + gl.length + " 行");
    for (let i = 0; i < Math.max(gl.length, wl.length) && i < 5; i++) {
      console.log("   第" + (i + 1) + "行  期望[" + (wl[i] ?? "(缺)") + "]  你的[" + (gl[i] ?? "(缺)") + "]");
    }
  }
}
console.log(allPass ? "\n全部通过！可以提交了。" : "\n还有没过的测试点，再改改。");
