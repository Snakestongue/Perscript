// Every lab language, both lessons: the starter is clean and unsolved, the hints solve it, comments do
// not count and the semantic checker stays quiet.  node scripts/test-lab-languages.mjs
import { createRequire } from "node:module";
import { createServer } from "vite";

const require = createRequire(import.meta.url);
const Parser = require("web-tree-sitter");
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom", logLevel: "error" });
const lab = "/src/mocks/lab-desktop";
const { LANGUAGES, startFiles } = await server.ssrLoadModule(`${lab}/languages.js`);
const { planCommand, findDashboardTopics } = await server.ssrLoadModule(`${lab}/gradle.js`);
const { findRegisteredCommands, findAutoRefs } = await server.ssrLoadModule(`${lab}/autoPlan.js`);
const { lintCode } = await server.ssrLoadModule("/src/codeLint.js");
const { diagnosePython } = await server.ssrLoadModule("/src/lang/pyCheck.js");
const { diagnoseCpp } = await server.ssrLoadModule("/src/lang/cppCheck.js");

await Parser.init();
const parserFor = async (name) => { const p = new Parser(); p.setLanguage(await Parser.Language.load(require.resolve(`tree-sitter-wasms/out/tree-sitter-${name}.wasm`))); return (s) => p.parse(s); };
const semantic = { cpp: [diagnoseCpp, await parserFor("cpp")], python: [diagnosePython, await parserFor("python")] };

let fail = 0;
const check = (label, ok, detail = "") => { if (!ok) fail++; console.log(ok ? "PASS" : "FAIL", label, ok ? "" : detail); };
const problems = (lang, files) => Object.entries(files).filter(([p]) => LANGUAGES[lang].isSource(p)).flatMap(([p, code]) => {
  const found = [...lintCode(code, lang), ...(semantic[lang] ? semantic[lang][0](semantic[lang][1], code) : [])];
  if (semantic[lang] && semantic[lang][1](code).rootNode.hasError()) found.push({ message: "does not parse", startLineNumber: 0 });
  return found.map((d) => `${p}:${d.startLineNumber ?? d.startLine} ${d.message}`);
});

for (const [lang, L] of Object.entries(LANGUAGES)) {
  const one = startFiles(lang, "l1"), two = startFiles(lang, "l2");
  check(`${lang} lesson files exist`, L.lessonFiles.l1 in one && L.lessonFiles.l2 in two);
  check(`${lang} starter is clean`, !problems(lang, one).length, problems(lang, one));
  check(`${lang} starter publishes no height`, !findDashboardTopics(one, lang).some((t) => t.name.endsWith("Elevator Height")));
  check(`${lang} lesson 2 has lesson 1's line`, findDashboardTopics(two, lang).some((t) => t.name.endsWith("Elevator Height")));
  check(`${lang} starter has no command or auto`, !findRegisteredCommands(two, lang).length && !findAutoRefs(two, lang).length);

  const file = two[L.lessonFiles.l2];
  const solve = (wrap) => ({ ...two, [L.lessonFiles.l2]: file
    .replace(/^([ \t]*)(?:\/\/|#) TODO 1.*$/m, (m, i) => i + wrap(L.registerHint))
    .replace(/^([ \t]*)(?:\/\/|#) TODO 2.*\n[ \t]*return .*$/m, (m, i) => i + wrap(L.returnHint)) });
  const solved = solve((line) => line);
  check(`${lang} hints register and return`, findRegisteredCommands(solved, lang).includes("runIntake") && findAutoRefs(solved, lang).includes("Score Auto"));
  const errors = problems(lang, solved).filter((m) => !m.includes("never used"));
  check(`${lang} solved code has no errors`, !errors.length, errors);
  const commented = solve((line) => `${lang === "python" ? "#" : "//"} ${line}`);
  check(`${lang} commented answers ignored`, !findRegisteredCommands(commented, lang).length && !findAutoRefs(commented, lang).length);

  const run = planCommand(L.deployCommand, solved, lang);
  check(`${lang} deploy succeeds`, run.result?.ok && run.result.topics.some((t) => t.name.endsWith("Elevator Height")));
  if (lang !== "python") {
    const noSemi = { ...two, [L.lessonFiles.l1]: two[L.lessonFiles.l1].replace(L.publishLine, L.publishLine.slice(0, -1)) };
    check(`${lang} missing semicolon fails the build`, planCommand(L.deployCommand, noSemi, lang).result.ok === false);
  } else {
    const broken = { ...two, [L.lessonFiles.l1]: two[L.lessonFiles.l1].replace(L.publishLine, L.publishLine.slice(0, -1)) };
    check(`${lang} unclosed bracket fails the deploy`, planCommand(L.deployCommand, broken, lang).result.ok === false);
  }
  check(`${lang} shares PathPlanner files`, Object.keys(one).filter((p) => p.endsWith(".path")).length === 2);
}
await server.close();
console.log(fail ? `${fail} failed` : "all passed");
process.exit(fail ? 1 : 0);
