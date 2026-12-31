// Everything about the lab that depends on the robot language: the starting project, the file each
// lesson edits, how to spot the student's code, what a build prints and what the hints say.
// PathPlanner's files are shared with the Java project; only the folder they sit in differs.

const javaRaw = import.meta.glob("./project/**/*", { query: "?raw", import: "default", eager: true });
const cppRaw = import.meta.glob("./project-cpp/**/*", { query: "?raw", import: "default", eager: true });
const pythonRaw = import.meta.glob("./project-python/**/*", { query: "?raw", import: "default", eager: true });

const strip = (raw, prefix) => Object.fromEntries(Object.entries(raw).map(([k, v]) => [k.replace(prefix, ""), v]));
const javaFiles = strip(javaRaw, "./project/");
const pathplanner = (folder) => Object.fromEntries(Object.entries(javaFiles)
  .filter(([k]) => k.startsWith("src/main/deploy/"))
  .map(([k, v]) => [k.replace("src/main/deploy/", `${folder}/`), v]));

// Remove comments but keep string literals, so a "//" or "#" inside a string survives.
const cStyle = (code) => code.replace(/("(?:\\.|[^"\\\n])*")|\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, (m, str) => str ?? "");
const pyStyle = (code) => code.replace(/"""[\s\S]*?"""|'''[\s\S]*?'''|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|#[^\n]*/g, (m, str) => str ?? "");

export const LANGUAGES = {
  java: {
    id: "java",
    label: "Java",
    files: javaFiles,
    isSource: (p) => p.endsWith(".java"),
    stripComments: cStyle,
    lessonFiles: { l1: "src/main/java/frc/robot/subsystems/Elevator.java", l2: "src/main/java/frc/robot/RobotContainer.java" },
    publishLine: 'SmartDashboard.putNumber("Elevator Height", getHeightMeters());',
    registerHint: 'NamedCommands.registerCommand("runIntake", intake.runIntakeCommand());',
    returnHint: 'return new PathPlannerAuto("Score Auto");',
    periodicName: "periodic()",
    autoGetter: "getAutonomousCommand()",
    topicCall: /SmartDashboard\s*\.\s*put(Number|Boolean|String)\s*\(\s*"([^"]+)"/g,
    registerCalls: [/NamedCommands\s*\.\s*registerCommand\s*\(\s*"([^"]+)"/g],
    autoCalls: [/new\s+PathPlannerAuto\s*\(\s*"([^"]+)"/g, /AutoBuilder\s*\.\s*buildAuto\s*\(\s*"([^"]+)"/g],
    build: { command: "./gradlew build", label: "Build Robot Code" },
    deployCommand: "./gradlew deploy",
  },
  cpp: {
    id: "cpp",
    label: "C++",
    files: { ...strip(cppRaw, "./project-cpp/"), ...pathplanner("src/main/deploy") },
    isSource: (p) => p.endsWith(".cpp") || p.endsWith(".h"),
    stripComments: cStyle,
    lessonFiles: { l1: "src/main/cpp/subsystems/Elevator.cpp", l2: "src/main/cpp/RobotContainer.cpp" },
    publishLine: 'frc::SmartDashboard::PutNumber("Elevator Height", GetHeightMeters());',
    registerHint: 'pathplanner::NamedCommands::registerCommand("runIntake", intake.RunIntakeCommand());',
    returnHint: 'return pathplanner::PathPlannerAuto("Score Auto").ToPtr();',
    periodicName: "Periodic()",
    autoGetter: "GetAutonomousCommand()",
    topicCall: /SmartDashboard\s*::\s*Put(Number|Boolean|String)\s*\(\s*"([^"]+)"/g,
    registerCalls: [/NamedCommands\s*::\s*registerCommand\s*\(\s*"([^"]+)"/g],
    autoCalls: [/PathPlannerAuto\s*\(\s*"([^"]+)"/g, /AutoBuilder\s*::\s*buildAuto\s*\(\s*"([^"]+)"/g],
    build: { command: "./gradlew build", label: "Build Robot Code" },
    deployCommand: "./gradlew deploy",
  },
  python: {
    id: "python",
    label: "Python",
    files: { ...strip(pythonRaw, "./project-python/"), ...pathplanner("deploy") },
    isSource: (p) => p.endsWith(".py"),
    stripComments: pyStyle,
    lessonFiles: { l1: "subsystems/elevator.py", l2: "robotcontainer.py" },
    publishLine: 'SmartDashboard.putNumber("Elevator Height", self.getHeightMeters())',
    registerHint: 'NamedCommands.registerCommand("runIntake", self.intake.runIntakeCommand())',
    returnHint: 'return PathPlannerAuto("Score Auto")',
    periodicName: "periodic()",
    autoGetter: "getAutonomousCommand()",
    topicCall: /SmartDashboard\s*\.\s*put(Number|Boolean|String)\s*\(\s*["']([^"'\n]+)["']/g,
    registerCalls: [/NamedCommands\s*\.\s*registerCommand\s*\(\s*["']([^"'\n]+)["']/g],
    autoCalls: [/PathPlannerAuto\s*\(\s*["']([^"'\n]+)["']/g, /AutoBuilder\s*\.\s*buildAuto\s*\(\s*["']([^"'\n]+)["']/g],
    build: { command: "python -m robotpy test", label: "Test Robot Code" },
    deployCommand: "python -m robotpy deploy",
  },
};

// The file name shown in step text.
export const fileName = (path) => path.split("/").pop();

// Project files a lesson starts with. Lesson 2 begins with lesson 1's elevator line already written.
export function startFiles(lang, lessonId) {
  const { files, lessonFiles, publishLine } = LANGUAGES[lang];
  const f = { ...files };
  if (lessonId === "l2") f[lessonFiles.l1] = f[lessonFiles.l1].replace(/^([ \t]*)(?:\/\/|#) TODO: publish the height.*$/m, (m, indent) => indent + publishLine);
  return f;
}
