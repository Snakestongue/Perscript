import{c as e,m as t,n,p as r,s as i,t as a}from"./index-jDAPP02T.js";import{t as o}from"./dist-CsH5Q1eu.js";import{n as s,t as c}from"./codeLint-D-iID8j2.js";var l=t(r(),1),u=`# Robot project\r
\r
A small WPILib command-based project for practice.\r
\r
- Edit the Java files in \`src/main/java/frc/robot/\`.\r
- Run \`./gradlew build\` in the terminal to compile.\r
- Run \`./gradlew deploy\` to send the code to the (simulated) robot.\r
\r
Your goal: make the elevator's height show up in the Elastic dashboard.\r
Open \`subsystems/Elevator.java\` and find the TODO.\r
`,d=`plugins {\r
    id "java"\r
    id "edu.wpi.first.GradleRIO" version "2026.2.2"\r
}\r
\r
java {\r
    sourceCompatibility = JavaVersion.VERSION_17\r
    targetCompatibility = JavaVersion.VERSION_17\r
}\r
\r
def ROBOT_MAIN_CLASS = "frc.robot.Main"\r
\r
deploy {\r
    targets {\r
        roborio(getTargetTypeClass('RoboRIO')) {\r
            team = project.frc.getTeamOrDefault(0)\r
            debug = project.frc.getDebugOrDefault(false)\r
\r
            artifacts {\r
                frcJava(getArtifactTypeClass('FRCJavaArtifact')) {\r
                }\r
            }\r
        }\r
    }\r
}\r
\r
dependencies {\r
    implementation wpi.java.deps.wpilib()\r
    implementation wpi.java.vendor.java()\r
}\r
`,f=`{\r
  "version": "2025.0",\r
  "command": {\r
    "type": "sequential",\r
    "data": {\r
      "commands": [\r
        {\r
          "type": "path",\r
          "data": {\r
            "pathName": "Pickup"\r
          }\r
        },\r
        {\r
          "type": "wait",\r
          "data": {\r
            "waitTime": 1.0\r
          }\r
        },\r
        {\r
          "type": "named",\r
          "data": {\r
            "name": "print hello"\r
          }\r
        },\r
        {\r
          "type": "wait",\r
          "data": {\r
            "waitTime": 1.0\r
          }\r
        },\r
        {\r
          "type": "path",\r
          "data": {\r
            "pathName": "Score"\r
          }\r
        }\r
      ]\r
    }\r
  },\r
  "resetOdom": true,\r
  "folder": null,\r
  "choreoAuto": false\r
}`,p=`{\r
  "version": "2025.0",\r
  "waypoints": [\r
    {\r
      "anchor": {\r
        "x": 1.4267285779652068,\r
        "y": 1.8797673373522068\r
      },\r
      "prevControl": null,\r
      "nextControl": {\r
        "x": 3.820494796624656,\r
        "y": 1.2776543621065766\r
      },\r
      "isLocked": false,\r
      "linkedName": null\r
    },\r
    {\r
      "anchor": {\r
        "x": 7.726886294559709,\r
        "y": 0.8077125277685265\r
      },\r
      "prevControl": {\r
        "x": 5.891321406971974,\r
        "y": 0.8077125277685268\r
      },\r
      "nextControl": null,\r
      "isLocked": false,\r
      "linkedName": "game piece 1"\r
    }\r
  ],\r
  "rotationTargets": [],\r
  "constraintZones": [],\r
  "pointTowardsZones": [],\r
  "eventMarkers": [\r
    {\r
      "name": "Example Marker",\r
      "waypointRelativePos": 0.5,\r
      "endWaypointRelativePos": null,\r
      "command": {\r
        "type": "sequential",\r
        "data": {\r
          "commands": [\r
            {\r
              "type": "named",\r
              "data": {\r
                "name": "marker1"\r
              }\r
            }\r
          ]\r
        }\r
      }\r
    }\r
  ],\r
  "globalConstraints": {\r
    "maxVelocity": 3.0,\r
    "maxAcceleration": 3.0,\r
    "maxAngularVelocity": 540.0,\r
    "maxAngularAcceleration": 720.0,\r
    "nominalVoltage": 12.0,\r
    "unlimited": false\r
  },\r
  "goalEndState": {\r
    "velocity": 0,\r
    "rotation": 0.0\r
  },\r
  "reversed": false,\r
  "folder": null,\r
  "idealStartingState": {\r
    "velocity": 0,\r
    "rotation": 0.0\r
  },\r
  "useDefaultConstraints": false\r
}`,m=`{\r
  "version": "2025.0",\r
  "waypoints": [\r
    {\r
      "anchor": {\r
        "x": 7.726886294559709,\r
        "y": 0.8077125277685265\r
      },\r
      "prevControl": null,\r
      "nextControl": {\r
        "x": 7.168830366283274,\r
        "y": 1.8503959727060781\r
      },\r
      "isLocked": false,\r
      "linkedName": "game piece 1"\r
    },\r
    {\r
      "anchor": {\r
        "x": 6.052718509730401,\r
        "y": 4.156048097427144\r
      },\r
      "prevControl": {\r
        "x": 6.971451995967114,\r
        "y": 4.145839947580069\r
      },\r
      "nextControl": {\r
        "x": 4.731007100654631,\r
        "y": 4.170733779750208\r
      },\r
      "isLocked": false,\r
      "linkedName": null\r
    },\r
    {\r
      "anchor": {\r
        "x": 2.0728986001800274,\r
        "y": 2.834336688351374\r
      },\r
      "prevControl": {\r
        "x": 2.8659254456254897,\r
        "y": 1.8797673373522068\r
      },\r
      "nextControl": null,\r
      "isLocked": false,\r
      "linkedName": null\r
    }\r
  ],\r
  "rotationTargets": [],\r
  "constraintZones": [],\r
  "pointTowardsZones": [\r
    {\r
      "fieldPosition": {\r
        "x": 0.4,\r
        "y": 5.5\r
      },\r
      "rotationOffset": 0.0,\r
      "minWaypointRelativePos": 1.0,\r
      "maxWaypointRelativePos": 1.95,\r
      "name": "Point At Speaker"\r
    }\r
  ],\r
  "eventMarkers": [\r
    {\r
      "name": "Example Marker",\r
      "waypointRelativePos": 0.8,\r
      "endWaypointRelativePos": null,\r
      "command": {\r
        "type": "sequential",\r
        "data": {\r
          "commands": [\r
            {\r
              "type": "named",\r
              "data": {\r
                "name": "marker2"\r
              }\r
            }\r
          ]\r
        }\r
      }\r
    }\r
  ],\r
  "globalConstraints": {\r
    "maxVelocity": 3.0,\r
    "maxAcceleration": 3.0,\r
    "maxAngularVelocity": 540.0,\r
    "maxAngularAcceleration": 720.0,\r
    "nominalVoltage": 12.0,\r
    "unlimited": false\r
  },\r
  "goalEndState": {\r
    "velocity": 0,\r
    "rotation": 122.06194368281355\r
  },\r
  "reversed": false,\r
  "folder": null,\r
  "idealStartingState": {\r
    "velocity": 0,\r
    "rotation": 0.0\r
  },\r
  "useDefaultConstraints": false\r
}`,h=`{\r
  "robotWidth": 0.9,\r
  "robotLength": 0.9,\r
  "holonomicMode": true,\r
  "pathFolders": [],\r
  "autoFolders": [],\r
  "defaultMaxVel": 3.0,\r
  "defaultMaxAccel": 3.0,\r
  "defaultMaxAngVel": 540.0,\r
  "defaultMaxAngAccel": 720.0,\r
  "defaultNominalVoltage": 12.0,\r
  "robotMass": 74.088,\r
  "robotMOI": 6.883,\r
  "robotTrackwidth": 0.546,\r
  "driveWheelRadius": 0.048,\r
  "driveGearing": 5.143,\r
  "maxDriveSpeed": 5.45,\r
  "driveMotorType": "krakenX60",\r
  "driveCurrentLimit": 60.0,\r
  "wheelCOF": 1.2,\r
  "flModuleX": 0.273,\r
  "flModuleY": 0.273,\r
  "frModuleX": 0.273,\r
  "frModuleY": -0.273,\r
  "blModuleX": -0.273,\r
  "blModuleY": 0.273,\r
  "brModuleX": -0.273,\r
  "brModuleY": -0.273,\r
  "bumperOffsetX": 0.0,\r
  "bumperOffsetY": 0.0,\r
  "robotFeatures": []\r
}`,g=`package frc.robot;\r
\r
public final class Constants {\r
  public static final class ElevatorConstants {\r
    public static final int kMotorId = 5;\r
    public static final double kMetersPerRotation = 0.05;\r
    public static final double kP = 4.0;\r
    public static final double kD = 0.05;\r
  }\r
}\r
`,ee=`package frc.robot;\r
\r
import edu.wpi.first.wpilibj.RobotBase;\r
\r
public final class Main {\r
  private Main() {}\r
\r
  public static void main(String... args) {\r
    RobotBase.startRobot(Robot::new);\r
  }\r
}\r
`,_=`package frc.robot;\r
\r
import edu.wpi.first.wpilibj.TimedRobot;\r
import edu.wpi.first.wpilibj2.command.Command;\r
import edu.wpi.first.wpilibj2.command.CommandScheduler;\r
\r
public class Robot extends TimedRobot {\r
  private Command autonomousCommand;\r
  private final RobotContainer container = new RobotContainer();\r
\r
  @Override\r
  public void robotPeriodic() {\r
    CommandScheduler.getInstance().run();\r
  }\r
\r
  @Override\r
  public void autonomousInit() {\r
    autonomousCommand = container.getAutonomousCommand();\r
    if (autonomousCommand != null) {\r
      autonomousCommand.schedule();\r
    }\r
  }\r
\r
  @Override\r
  public void teleopInit() {\r
    if (autonomousCommand != null) {\r
      autonomousCommand.cancel();\r
    }\r
  }\r
}\r
`,v=`package frc.robot;\r
\r
import com.pathplanner.lib.auto.NamedCommands;\r
import com.pathplanner.lib.commands.PathPlannerAuto;\r
import edu.wpi.first.wpilibj2.command.Command;\r
import edu.wpi.first.wpilibj2.command.Commands;\r
import frc.robot.subsystems.Elevator;\r
import frc.robot.subsystems.Intake;\r
\r
public class RobotContainer {\r
  private final Elevator elevator = new Elevator();\r
  private final Intake intake = new Intake();\r
\r
  public RobotContainer() {\r
    // TODO 1: register the command PathPlanner calls "runIntake" so autos can run it by name.\r
    configureBindings();\r
  }\r
\r
  private void configureBindings() {\r
    // TODO: bind a button to elevator.setSetpoint(1.0)\r
  }\r
\r
  public Command getAutonomousCommand() {\r
    // TODO 2: return the PathPlanner auto named "Score Auto".\r
    return Commands.none();\r
  }\r
}\r
`,y=`package frc.robot.subsystems;\r
\r
import com.ctre.phoenix6.hardware.TalonFX;\r
import edu.wpi.first.math.controller.PIDController;\r
import edu.wpi.first.wpilibj.smartdashboard.SmartDashboard;\r
import edu.wpi.first.wpilibj2.command.SubsystemBase;\r
import frc.robot.Constants.ElevatorConstants;\r
\r
public class Elevator extends SubsystemBase {\r
  private final TalonFX motor = new TalonFX(ElevatorConstants.kMotorId);\r
  private final PIDController pid = new PIDController(ElevatorConstants.kP, 0.0, ElevatorConstants.kD);\r
  private double setpointMeters = 0.2;\r
\r
  public double getHeightMeters() {\r
    return motor.getPosition().getValueAsDouble() * ElevatorConstants.kMetersPerRotation;\r
  }\r
\r
  public void setSetpoint(double meters) {\r
    setpointMeters = meters;\r
  }\r
\r
  @Override\r
  public void periodic() {\r
    motor.setVoltage(pid.calculate(getHeightMeters(), setpointMeters));\r
    // TODO: publish the height so it shows up in the Elastic dashboard\r
  }\r
}\r
`,b=`package frc.robot.subsystems;\r
\r
import edu.wpi.first.wpilibj.smartdashboard.SmartDashboard;\r
import edu.wpi.first.wpilibj2.command.Command;\r
import edu.wpi.first.wpilibj2.command.Commands;\r
import edu.wpi.first.wpilibj2.command.SubsystemBase;\r
\r
public class Intake extends SubsystemBase {\r
  private boolean running = false;\r
\r
  @Override\r
  public void periodic() {\r
    SmartDashboard.putBoolean("Intake Running", running);\r
  }\r
\r
  /** Spins the intake for one second, then stops. */\r
  public Command runIntakeCommand() {\r
    return Commands.startEnd(() -> running = true, () -> running = false, this).withTimeout(1.0);\r
  }\r
}\r
`,te=`# Robot project\r
\r
A small WPILib command-based project for practice, in C++.\r
\r
- Headers are in \`src/main/include/\`, code is in \`src/main/cpp/\`.\r
- Build and deploy from the WPILib icon at the top right of the editor.\r
\r
Your goal: make the elevator's height show up in the Elastic dashboard.\r
Open \`cpp/subsystems/Elevator.cpp\` and find the TODO.\r
`,x=`plugins {\r
    id "cpp"\r
    id "edu.wpi.first.GradleRIO" version "2026.2.2"\r
}\r
\r
deploy {\r
    targets {\r
        roborio(getTargetTypeClass('RoboRIO')) {\r
            team = project.frc.getTeamOrDefault(0)\r
            debug = project.frc.getDebugOrDefault(false)\r
\r
            artifacts {\r
                frcCpp(getArtifactTypeClass('FRCNativeArtifact')) {\r
                }\r
            }\r
        }\r
    }\r
}\r
\r
model {\r
    components {\r
        frcUserProgram(NativeExecutableSpec) {\r
            targetPlatform wpi.platforms.roborio\r
            sources.cpp {\r
                source {\r
                    srcDir 'src/main/cpp'\r
                    include '**/*.cpp'\r
                }\r
                exportedHeaders {\r
                    srcDir 'src/main/include'\r
                }\r
            }\r
            wpi.cpp.vendor.cpp(it)\r
            wpi.cpp.deps.wpilib(it)\r
        }\r
    }\r
}\r
`,ne=`#include "Robot.h"\r
\r
#include <frc2/command/CommandScheduler.h>\r
\r
void Robot::RobotPeriodic() {\r
  frc2::CommandScheduler::GetInstance().Run();\r
}\r
\r
void Robot::AutonomousInit() {\r
  autonomousCommand = container.GetAutonomousCommand();\r
  frc2::CommandScheduler::GetInstance().Schedule(autonomousCommand.value());\r
}\r
\r
void Robot::TeleopInit() {\r
  if (autonomousCommand) {\r
    autonomousCommand->Cancel();\r
  }\r
}\r
\r
#ifndef RUNNING_FRC_TESTS\r
int main() {\r
  return frc::StartRobot<Robot>();\r
}\r
#endif\r
`,S=`#include "RobotContainer.h"\r
\r
#include <frc2/command/Commands.h>\r
#include <pathplanner/lib/auto/NamedCommands.h>\r
#include <pathplanner/lib/commands/PathPlannerAuto.h>\r
\r
RobotContainer::RobotContainer() {\r
  // TODO 1: register the command PathPlanner calls "runIntake" so autos can run it by name.\r
  ConfigureBindings();\r
}\r
\r
void RobotContainer::ConfigureBindings() {\r
  // TODO: bind a button to elevator.SetSetpoint(1.0)\r
}\r
\r
frc2::CommandPtr RobotContainer::GetAutonomousCommand() {\r
  // TODO 2: return the PathPlanner auto named "Score Auto".\r
  return frc2::cmd::None();\r
}\r
`,C=`#include "subsystems/Elevator.h"\r
\r
#include <frc/smartdashboard/SmartDashboard.h>\r
#include <units/voltage.h>\r
\r
double Elevator::GetHeightMeters() {\r
  return motor.GetPosition().GetValueAsDouble() * ElevatorConstants::kMetersPerRotation;\r
}\r
\r
void Elevator::SetSetpoint(double meters) {\r
  setpointMeters = meters;\r
}\r
\r
void Elevator::Periodic() {\r
  motor.SetVoltage(units::volt_t{pid.Calculate(GetHeightMeters(), setpointMeters)});\r
  // TODO: publish the height so it shows up in the Elastic dashboard\r
}\r
`,w=`#include "subsystems/Intake.h"\r
\r
#include <frc/smartdashboard/SmartDashboard.h>\r
#include <units/time.h>\r
\r
void Intake::Periodic() {\r
  frc::SmartDashboard::PutBoolean("Intake Running", running);\r
}\r
\r
frc2::CommandPtr Intake::RunIntakeCommand() {\r
  return StartEnd([this] { running = true; }, [this] { running = false; }).WithTimeout(1.0_s);\r
}\r
`,T=`#pragma once\r
\r
namespace ElevatorConstants {\r
inline constexpr int kMotorId = 5;\r
inline constexpr double kMetersPerRotation = 0.05;\r
inline constexpr double kP = 4.0;\r
inline constexpr double kD = 0.05;\r
}  // namespace ElevatorConstants\r
`,E=`#pragma once\r
\r
#include <optional>\r
\r
#include <frc/TimedRobot.h>\r
#include <frc2/command/CommandPtr.h>\r
\r
#include "RobotContainer.h"\r
\r
class Robot : public frc::TimedRobot {\r
 public:\r
  void RobotPeriodic() override;\r
  void AutonomousInit() override;\r
  void TeleopInit() override;\r
\r
 private:\r
  RobotContainer container;\r
  std::optional<frc2::CommandPtr> autonomousCommand;\r
};\r
`,D=`#pragma once\r
\r
#include <frc2/command/CommandPtr.h>\r
\r
#include "subsystems/Elevator.h"\r
#include "subsystems/Intake.h"\r
\r
class RobotContainer {\r
 public:\r
  RobotContainer();\r
  frc2::CommandPtr GetAutonomousCommand();\r
\r
 private:\r
  void ConfigureBindings();\r
\r
  Elevator elevator;\r
  Intake intake;\r
};\r
`,O=`#pragma once\r
\r
#include <ctre/phoenix6/TalonFX.hpp>\r
#include <frc/controller/PIDController.h>\r
#include <frc2/command/SubsystemBase.h>\r
\r
#include "Constants.h"\r
\r
class Elevator : public frc2::SubsystemBase {\r
 public:\r
  double GetHeightMeters();\r
  void SetSetpoint(double meters);\r
  void Periodic() override;\r
\r
 private:\r
  ctre::phoenix6::hardware::TalonFX motor{ElevatorConstants::kMotorId};\r
  frc::PIDController pid{ElevatorConstants::kP, 0.0, ElevatorConstants::kD};\r
  double setpointMeters = 0.2;\r
};\r
`,re=`#pragma once\r
\r
#include <frc2/command/CommandPtr.h>\r
#include <frc2/command/SubsystemBase.h>\r
\r
class Intake : public frc2::SubsystemBase {\r
 public:\r
  void Periodic() override;\r
\r
  // Spins the intake for one second, then stops.\r
  frc2::CommandPtr RunIntakeCommand();\r
\r
 private:\r
  bool running = false;\r
};\r
`,ie=`# Robot project\r
\r
A small RobotPy command-based project for practice.\r
\r
- \`robot.py\` is the entry point; subsystems are in \`subsystems/\`.\r
- Deploy from the WPILib icon at the top right of the editor.\r
\r
Your goal: make the elevator's height show up in the Elastic dashboard.\r
Open \`subsystems/elevator.py\` and find the TODO.\r
`,k=`class ElevatorConstants:\r
    kMotorId = 5\r
    kMetersPerRotation = 0.05\r
    kP = 4.0\r
    kD = 0.05\r
`,A=`[tool.robotpy]\r
robotpy_version = "2026.2.2"\r
components = ["commands2"]\r
requires = ["robotpy-pathplannerlib", "phoenix6"]\r
`,ae=`import commands2\r
\r
from robotcontainer import RobotContainer\r
\r
\r
class Robot(commands2.TimedCommandRobot):\r
    def robotInit(self):\r
        self.container = RobotContainer()\r
        self.autonomousCommand = None\r
\r
    def autonomousInit(self):\r
        self.autonomousCommand = self.container.getAutonomousCommand()\r
        if self.autonomousCommand is not None:\r
            commands2.CommandScheduler.getInstance().schedule(self.autonomousCommand)\r
\r
    def teleopInit(self):\r
        if self.autonomousCommand is not None:\r
            self.autonomousCommand.cancel()\r
`,oe=`import commands2\r
from pathplannerlib.auto import NamedCommands, PathPlannerAuto\r
\r
from subsystems.elevator import Elevator\r
from subsystems.intake import Intake\r
\r
\r
class RobotContainer:\r
    def __init__(self):\r
        self.elevator = Elevator()\r
        self.intake = Intake()\r
\r
        # TODO 1: register the command PathPlanner calls "runIntake" so autos can run it by name.\r
        self.configureBindings()\r
\r
    def configureBindings(self):\r
        # TODO: bind a button to self.elevator.setSetpoint(1.0)\r
        pass\r
\r
    def getAutonomousCommand(self):\r
        # TODO 2: return the PathPlanner auto named "Score Auto".\r
        return commands2.cmd.none()\r
`,j=`# Subsystems of the practice robot.\r
`,M=`import commands2\r
from phoenix6.hardware import TalonFX\r
from wpilib import SmartDashboard\r
from wpimath.controller import PIDController\r
\r
from constants import ElevatorConstants\r
\r
\r
class Elevator(commands2.Subsystem):\r
    def __init__(self):\r
        super().__init__()\r
        self.motor = TalonFX(ElevatorConstants.kMotorId)\r
        self.pid = PIDController(ElevatorConstants.kP, 0.0, ElevatorConstants.kD)\r
        self.setpointMeters = 0.2\r
\r
    def getHeightMeters(self):\r
        return self.motor.get_position().value * ElevatorConstants.kMetersPerRotation\r
\r
    def setSetpoint(self, meters):\r
        self.setpointMeters = meters\r
\r
    def periodic(self):\r
        self.motor.setVoltage(self.pid.calculate(self.getHeightMeters(), self.setpointMeters))\r
        # TODO: publish the height so it shows up in the Elastic dashboard\r
`,N=`import commands2\r
from wpilib import SmartDashboard\r
\r
\r
class Intake(commands2.Subsystem):\r
    def __init__(self):\r
        super().__init__()\r
        self.running = False\r
\r
    def periodic(self):\r
        SmartDashboard.putBoolean("Intake Running", self.running)\r
\r
    def setRunning(self, running):\r
        self.running = running\r
\r
    def runIntakeCommand(self):\r
        """Spins the intake for one second, then stops."""\r
        return self.startEnd(lambda: self.setRunning(True), lambda: self.setRunning(False)).withTimeout(1.0)\r
`,P=Object.assign({"./project/README.md":u,"./project/build.gradle":d,"./project/src/main/deploy/pathplanner/autos/Example Auto.auto":f,"./project/src/main/deploy/pathplanner/paths/Pickup.path":p,"./project/src/main/deploy/pathplanner/paths/Score.path":m,"./project/src/main/deploy/pathplanner/settings.json":h,"./project/src/main/java/frc/robot/Constants.java":g,"./project/src/main/java/frc/robot/Main.java":ee,"./project/src/main/java/frc/robot/Robot.java":_,"./project/src/main/java/frc/robot/RobotContainer.java":v,"./project/src/main/java/frc/robot/subsystems/Elevator.java":y,"./project/src/main/java/frc/robot/subsystems/Intake.java":b}),F=Object.assign({"./project-cpp/README.md":te,"./project-cpp/build.gradle":x,"./project-cpp/src/main/cpp/Robot.cpp":ne,"./project-cpp/src/main/cpp/RobotContainer.cpp":S,"./project-cpp/src/main/cpp/subsystems/Elevator.cpp":C,"./project-cpp/src/main/cpp/subsystems/Intake.cpp":w,"./project-cpp/src/main/include/Constants.h":T,"./project-cpp/src/main/include/Robot.h":E,"./project-cpp/src/main/include/RobotContainer.h":D,"./project-cpp/src/main/include/subsystems/Elevator.h":O,"./project-cpp/src/main/include/subsystems/Intake.h":re}),I=Object.assign({"./project-python/README.md":ie,"./project-python/constants.py":k,"./project-python/pyproject.toml":A,"./project-python/robot.py":ae,"./project-python/robotcontainer.py":oe,"./project-python/subsystems/__init__.py":j,"./project-python/subsystems/elevator.py":M,"./project-python/subsystems/intake.py":N}),L=(e,t)=>Object.fromEntries(Object.entries(e).map(([e,n])=>[e.replace(t,``),n])),R=L(P,`./project/`),z=e=>Object.fromEntries(Object.entries(R).filter(([e])=>e.startsWith(`src/main/deploy/`)).map(([t,n])=>[t.replace(`src/main/deploy/`,`${e}/`),n])),B=e=>e.replace(/("(?:\\.|[^"\\\n])*")|\/\*[\s\S]*?\*\/|\/\/[^\n]*/g,(e,t)=>t??``),V=e=>e.replace(/"""[\s\S]*?"""|'''[\s\S]*?'''|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|#[^\n]*/g,(e,t)=>t??``),H={java:{id:`java`,label:`Java`,files:R,isSource:e=>e.endsWith(`.java`),stripComments:B,lessonFiles:{l1:`src/main/java/frc/robot/subsystems/Elevator.java`,l2:`src/main/java/frc/robot/RobotContainer.java`},publishLine:`SmartDashboard.putNumber("Elevator Height", getHeightMeters());`,registerHint:`NamedCommands.registerCommand("runIntake", intake.runIntakeCommand());`,returnHint:`return new PathPlannerAuto("Score Auto");`,periodicName:`periodic()`,autoGetter:`getAutonomousCommand()`,topicCall:/SmartDashboard\s*\.\s*put(Number|Boolean|String)\s*\(\s*"([^"]+)"/g,registerCalls:[/NamedCommands\s*\.\s*registerCommand\s*\(\s*"([^"]+)"/g],autoCalls:[/new\s+PathPlannerAuto\s*\(\s*"([^"]+)"/g,/AutoBuilder\s*\.\s*buildAuto\s*\(\s*"([^"]+)"/g],build:{command:`./gradlew build`,label:`Build Robot Code`},deployCommand:`./gradlew deploy`},cpp:{id:`cpp`,label:`C++`,files:{...L(F,`./project-cpp/`),...z(`src/main/deploy`)},isSource:e=>e.endsWith(`.cpp`)||e.endsWith(`.h`),stripComments:B,lessonFiles:{l1:`src/main/cpp/subsystems/Elevator.cpp`,l2:`src/main/cpp/RobotContainer.cpp`},publishLine:`frc::SmartDashboard::PutNumber("Elevator Height", GetHeightMeters());`,registerHint:`pathplanner::NamedCommands::registerCommand("runIntake", intake.RunIntakeCommand());`,returnHint:`return pathplanner::PathPlannerAuto("Score Auto").ToPtr();`,periodicName:`Periodic()`,autoGetter:`GetAutonomousCommand()`,topicCall:/SmartDashboard\s*::\s*Put(Number|Boolean|String)\s*\(\s*"([^"]+)"/g,registerCalls:[/NamedCommands\s*::\s*registerCommand\s*\(\s*"([^"]+)"/g],autoCalls:[/PathPlannerAuto\s*\(\s*"([^"]+)"/g,/AutoBuilder\s*::\s*buildAuto\s*\(\s*"([^"]+)"/g],build:{command:`./gradlew build`,label:`Build Robot Code`},deployCommand:`./gradlew deploy`},python:{id:`python`,label:`Python`,files:{...L(I,`./project-python/`),...z(`deploy`)},isSource:e=>e.endsWith(`.py`),stripComments:V,lessonFiles:{l1:`subsystems/elevator.py`,l2:`robotcontainer.py`},publishLine:`SmartDashboard.putNumber("Elevator Height", self.getHeightMeters())`,registerHint:`NamedCommands.registerCommand("runIntake", self.intake.runIntakeCommand())`,returnHint:`return PathPlannerAuto("Score Auto")`,periodicName:`periodic()`,autoGetter:`getAutonomousCommand()`,topicCall:/SmartDashboard\s*\.\s*put(Number|Boolean|String)\s*\(\s*["']([^"'\n]+)["']/g,registerCalls:[/NamedCommands\s*\.\s*registerCommand\s*\(\s*["']([^"'\n]+)["']/g],autoCalls:[/PathPlannerAuto\s*\(\s*["']([^"'\n]+)["']/g,/AutoBuilder\s*\.\s*buildAuto\s*\(\s*["']([^"'\n]+)["']/g],build:{command:`python -m robotpy test`,label:`Test Robot Code`},deployCommand:`python -m robotpy deploy`}},U=e=>e.split(`/`).pop();function se(e,t){let{files:n,lessonFiles:r,publishLine:i}=H[e],a={...n};return t===`l2`&&(a[r.l1]=a[r.l1].replace(/^([ \t]*)(?:\/\/|#) TODO: publish the height.*$/m,(e,t)=>t+i)),a}var ce=`roboRIO-0000-FRC.local`,le=[`Practice terminal commands:`,`  ./gradlew build         compile the project`,`  ./gradlew deploy        build and send the code to the (simulated) robot`,`  ./gradlew clean         delete build output`,`  ./gradlew tasks         list tasks`,`  ls   pwd   clear   help`];function W(e,t,n=`out`){return{ms:e,text:t,kind:n}}function ue(e,t){let n=[];for(let[r,i]of Object.entries(e))if(H[t].isSource(r))for(let e of s(i,t))n.push({path:r,line:e.startLineNumber,message:e.message});return n}function G(e,t=`java`){let n=H[t],r={Number:`double`,Boolean:`boolean`,String:`string`},i=new Map;for(let[t,a]of Object.entries(e))if(n.isSource(t))for(let e of n.stripComments(a).matchAll(n.topicCall))i.set(e[2],r[e[1]]);return[...i].map(([e,t])=>({name:`/SmartDashboard/${e}`,type:t}))}var de={java:`:compileJava`,cpp:`:compileFrcUserProgramLinuxathenaReleaseCpp`};function fe(e,t){let n=ue(e,t),r=de[t],i=[W(250,`> Task ${r}`)];if(n.length){for(let e of n.slice(0,6))i.push(W(120,`${e.path.split(`/`).pop()}:${e.line}: error: ${e.message}`,`err`));return n.length>6&&i.push(W(60,`... ${n.length-6} more error(s)`,`err`)),i.push(W(150,``),W(100,`> Task ${r} FAILED`,`err`),W(150,``)),i.push(W(100,`FAILURE: Build failed with an exception.`,`err`),W(80,``)),i.push(W(80,`* What went wrong:`,`err`),W(80,`Execution failed for task '${r}'.`,`err`)),i.push(W(80,`> Compilation failed; ${n.length} error(s). See the errors above.`,`err`),W(150,``)),i.push(W(100,`BUILD FAILED in ${2+n.length}s`,`err`)),{steps:i,ok:!1}}return t===`java`?i.push(W(500,`> Task :processResources`),W(180,`> Task :classes`),W(300,`> Task :jar`)):i.push(W(700,`> Task :linkFrcUserProgramLinuxathenaReleaseExecutable`)),{steps:i,ok:!0}}function K(e,t){let n=ue(t,`python`);if(n.length){let t=n.slice(0,6).map(e=>W(150,`  File "${e.path}", line ${e.line}\nSyntaxError: ${e.message}`,`err`));return t.push(W(200,e===`deploy`?`ERROR: tests failed, not deploying`:`FAILED`,`err`)),{steps:t,result:{type:e,ok:!1}}}let r=[W(300,`Running tests...`),W(700,`All tests passed`,`ok`)];return e===`build`?{steps:r,result:{type:`build`,ok:!0}}:(r.push(W(500,`Connecting to robot at ${ce} ...`,`dim`),W(500,`Copying robot code`,`dim`),W(600,`Restarting robot code`,`dim`),W(500,`SUCCESS: Deploy was successful!`,`ok`)),{steps:r,result:{type:`deploy`,ok:!0,topics:G(t,`python`),at:Date.now()}})}function pe(e,t,n=`java`){let r=e.match(/^python -m robotpy (test|deploy)$/);if(r)return K(r[1]===`test`?`build`:`deploy`,t);let i=e.trim().replace(/^\.\//,``).replace(/^\.\\/,``);if(!i)return{steps:[]};if(i===`clear`)return{steps:[],clear:!0};if(i===`help`)return{steps:le.map(e=>W(20,e,`dim`))};if(i===`pwd`)return{steps:[W(20,`/home/student/robot`)]};if(i===`ls`)return{steps:[W(20,`build.gradle  README.md  src`)]};let a=i.match(/^gradlew(?:\.bat)?\s*(.*)$/);if(!a)return{steps:[W(20,`bash: ${i.split(/\s+/)[0]}: command not found`,`err`)]};let o=a[1].trim().split(/\s+/)[0]||`tasks`;if(o===`clean`)return{steps:[W(300,`> Task :clean`),W(150,``),W(60,`BUILD SUCCESSFUL in 1s`,`ok`)]};if(o===`tasks`)return{steps:[`Application tasks`,`-----------------`,`simulateJava - Simulate the robot (not available here)`,``,`Build tasks`,`-----------`,`build - Assembles and tests this project`,`clean - Deletes the build directory`,``,`Deploy tasks`,`------------`,`deploy - Deploys the robot code to the roboRIO`].map(e=>W(25,e,`dim`))};if(o===`simulateJava`)return{steps:[W(200,`Simulation is not available in this practice environment. Use deploy.`,`err`)]};if(o!==`build`&&o!==`deploy`)return{steps:[W(100,`FAILURE: Task '${o}' not found in root project 'robot'.`,`err`)]};let s=fe(t,n);if(!s.ok)return{steps:s.steps,result:{type:o,ok:!1}};let c=[...s.steps];if(o===`build`)return c.push(W(250,`> Task :build`),W(120,``),W(80,`BUILD SUCCESSFUL in 6s`,`ok`),W(40,`4 actionable tasks: 4 executed`,`dim`)),{steps:c,result:{type:`build`,ok:!0}};let l=G(t,n),u=n===`cpp`?`frcCpp`:`frcJava`;return c.push(W(300,`> Task :discoverroborio`),W(500,`Searching for roboRIO at ${ce} ...`,`dim`),W(400,`Found roboRIO at 10.0.0.2`,`dim`),W(250,`> Task :deploy${u}`),W(500,`Deploying ${u} to roborio`,`dim`),W(600,n===`cpp`?`  uploading frcUserProgram`:`  uploading frcUserProgram.jar`,`dim`),W(500,`  restarting robot code`,`dim`),W(700,`Deploy Success!`,`ok`),W(150,`> Task :deploy`),W(120,``),W(80,`BUILD SUCCESSFUL in 11s`,`ok`),W(40,`6 actionable tasks: 6 executed`,`dim`)),{steps:c,result:{type:`deploy`,ok:!0,topics:l,at:Date.now()}}}var q=t(i(),1),me={out:`text-[#cccccc]`,dim:`text-[#8b8b8b]`,err:`text-[#f14c4c]`,ok:`text-[#23d18b]`,cmd:`text-[#e5e5e5]`},J=e=>e.endsWith(`.java`)?`java`:/\.(cpp|h)$/.test(e)?`cpp`:e.endsWith(`.py`)?`python`:e.endsWith(`.json`)||e.endsWith(`.path`)||e.endsWith(`.auto`)?`json`:e.endsWith(`.md`)?`markdown`:e.endsWith(`.gradle`)?`java`:`plaintext`;function Y(e){let t={name:``,path:``,children:[]};for(let n of e.slice().sort()){let e=n.split(`/`),r=t;e.forEach((t,n)=>{let i=e.slice(0,n+1).join(`/`),a=r.children.find(e=>e.name===t);a||(a={name:t,path:i,children:n<e.length-1?[]:null},r.children.push(a)),r=a})}let n=e=>{e.children&&(e.children.sort((e,t)=>!!t.children-!!e.children||e.name.localeCompare(t.name)),e.children.forEach(n))};return n(t),t.children}function he({size:e=18}){return(0,q.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,q.jsx)(`path`,{d:`M12 1.5 21.2 6.8v10.4L12 22.5 2.8 17.2V6.8z`,fill:`#c8102e`}),(0,q.jsx)(`path`,{d:`m7 8 1.7 8 3.3-5.2 3.3 5.2L17 8`,fill:`none`,stroke:`#fff`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`})]})}function ge({nodes:e,depth:t,open:n,toggle:r,active:i,onOpen:a,editable:o,lessonFile:s}){return e.map(e=>(0,q.jsxs)(`div`,{children:[(0,q.jsxs)(`button`,{type:`button`,onClick:()=>e.children?r(e.path):a(e.path),className:`
          flex w-full items-center gap-1 truncate py-[2px] text-left text-[13px] 
          cursor-pointer hover:bg-[rgb(20_20_20)] transition-all duration-200
           ${i===e.path?`bg-[#37373d] text-white`:`text-[#cccccc]`}`,style:{paddingLeft:8+t*12},children:[(0,q.jsx)(`span`,{className:`w-3 text-[10px] text-[#8b8b8b]`,children:e.children?n.has(e.path)?`▾`:`▸`:``}),(0,q.jsx)(`span`,{className:`truncate`,children:e.name}),!e.children&&e.path===s&&(0,q.jsx)(`span`,{className:`ml-auto mr-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#23d18b]`,title:`This lesson's file`}),!e.children&&!o(e.path)&&(0,q.jsx)(`span`,{className:`ml-auto mr-2 shrink-0 text-[10px] text-[#6b6b6b]`,title:`Read-only in this lesson`,children:`🔒`})]}),e.children&&n.has(e.path)&&(0,q.jsx)(ge,{nodes:e.children,depth:t+1,open:n,toggle:r,active:i,onOpen:a,editable:o,lessonFile:s})]},e.path))}function _e({lines:e,busy:t}){let n=(0,l.useRef)(null);return(0,l.useEffect)(()=>{n.current?.scrollIntoView({block:`end`})},[e]),(0,q.jsxs)(`div`,{className:`flex h-full min-h-0 flex-col !bg-black font-mono text-[12px]`,children:[(0,q.jsxs)(`div`,{className:`flex shrink-0 items-center gap-3 border-b border-[#2b2b2b] px-3 py-1 text-[11px] uppercase tracking-wide text-[#8b8b8b]`,children:[(0,q.jsx)(`span`,{className:`border-b border-[#e5e5e5] pb-[2px] text-[#e5e5e5]`,children:`Terminal`}),t&&(0,q.jsx)(`span`,{className:`normal-case text-[#cca700]`,children:`● Running…`})]}),(0,q.jsxs)(`div`,{className:`min-h-0 flex-1 select-text overflow-auto px-3 py-1`,"aria-label":`Terminal output`,role:`log`,children:[e.map((e,t)=>(0,q.jsx)(`div`,{className:`whitespace-pre-wrap ${me[e.kind]||me.out}`,children:e.text||`\xA0`},t)),(0,q.jsx)(`div`,{ref:n})]})]})}var ve={java:`Java`,cpp:`C++`,python:`Python`};function ye({lang:e=`java`,modelRoot:t=``,files:r,setFile:i,resetProject:s,onDeploy:u,onResult:d,onOpenFile:f,onCursor:p,editable:m=()=>!0,lessonFile:h=null,deployEnabled:g=!0,deployBlockedReason:ee=``,scale:_=1}){let v=(0,l.useMemo)(()=>Object.keys(r),[r]),y=(0,l.useMemo)(()=>Y(v),[v]),b=h??v[0],[te,x]=(0,l.useState)(()=>new Set(v.filter(t=>H[e].isSource(t)).flatMap(e=>e.split(`/`).slice(0,-1).map((e,t,n)=>n.slice(0,t+1).join(`/`))))),[ne,S]=(0,l.useState)([b]),[C,w]=(0,l.useState)(b),[T,E]=(0,l.useState)({line:1,col:1}),[D,O]=(0,l.useState)(!1),[re,ie]=(0,l.useState)([{text:`Click the WPILib icon (top right of the editor) to build or deploy your robot code.`,kind:`dim`}]),[k,A]=(0,l.useState)(!1),[ae,oe]=(0,l.useState)(``),j=(0,l.useRef)([]),M=(0,l.useRef)(null),N=(0,l.useRef)(null),P=(0,l.useRef)(r);(0,l.useEffect)(()=>{P.current=r},[r]);let F=(0,l.useCallback)(e=>{oe(e),clearTimeout(M.current),M.current=setTimeout(()=>oe(``),3500)},[]);(0,l.useEffect)(()=>()=>{j.current.forEach(clearTimeout),clearTimeout(M.current)},[]),(0,l.useEffect)(()=>{f?.(C)},[C,f]),(0,l.useEffect)(()=>{p?.(C,T.line)},[C,T.line,p]);let I=e=>x(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n}),L=e=>{S(t=>t.includes(e)?t:[...t,e]),w(e)},R=e=>{e===h?F(`Keep this file open: it is the one for this lesson.`):S(t=>{let n=t.filter(t=>t!==e);return C===e&&w(n[n.length-1]??h??null),n})},z=(0,l.useCallback)(t=>{if(k)return;if(t===`deploy`&&!g){F(ee||`Finish the earlier steps before deploying.`);return}let n=t===`build`?H[e].build.command:H[e].deployCommand,r=pe(n,P.current,e);A(!0),ie([{text:` *  Executing task: ${n}`,kind:`cmd`},{text:``,kind:`out`}]);let i=0;r.steps.forEach(e=>{i+=e.ms,j.current.push(setTimeout(()=>ie(t=>[...t,{text:e.text,kind:e.kind}]),i))}),j.current.push(setTimeout(()=>{A(!1),r.result&&d?.(r.result),r.result?.type===`deploy`&&r.result.ok&&u(r.result)},i+50))},[k,e,g,ee,u,d,F]),B=e=>{e.shiftKey&&e.key===`F5`&&(e.preventDefault(),z(`deploy`)),e.key===`Escape`&&O(!1)},V=C?m(C):!1,U={zoom:_};return(0,q.jsxs)(`div`,{ref:N,className:`relative flex h-full min-h-0 flex-col !bg-black text-[#cccccc] text-[14px]`,onKeyDown:B,tabIndex:-1,children:[(0,q.jsxs)(`div`,{className:`flex min-h-0 flex-1`,children:[(0,q.jsxs)(`aside`,{className:`flex w-48 shrink-0 flex-col border-r border-[#2b2b2b] !bg-black`,style:U,children:[(0,q.jsxs)(`div`,{className:`flex items-center justify-between px-3 py-2 text-[11px] uppercase tracking-wide text-[#bbbbbb]`,children:[(0,q.jsx)(`span`,{children:`Explorer`}),(0,q.jsx)(`button`,{type:`button`,className:`\r
            rounded px-1 text-[10px] normal-case text-[#8b8b8b] hover:bg-[#37373d] hover:text-white cursor-pointer duration-300`,onClick:s,title:`Restore the starting files`,children:`Reset`})]}),(0,q.jsx)(`div`,{className:`px-3 pb-1 text-[11px] font-semibold uppercase text-[#bbbbbb]`,children:`robot`}),(0,q.jsx)(`div`,{className:`min-h-0 flex-1 overflow-auto pb-2`,children:(0,q.jsx)(ge,{nodes:y,depth:0,open:te,toggle:I,active:C,onOpen:L,editable:m,lessonFile:h})})]}),(0,q.jsxs)(`div`,{className:`flex min-w-0 flex-1 flex-col`,children:[(0,q.jsxs)(`div`,{className:`flex shrink-0 items-stretch bg-black`,style:U,children:[(0,q.jsx)(`div`,{className:`flex min-w-0 flex-1 overflow-x-auto`,role:`tablist`,children:ne.map(e=>(0,q.jsxs)(`div`,{role:`tab`,"aria-selected":e===C,className:`group flex shrink-0 items-center gap-2 
                border-r border-none !bg-black px-3 py-1.5 text-[12px] ${e===C?`!bg-black text-white`:`bg-[#2d2d2d] text-[#9d9d9d]`}`,children:[(0,q.jsxs)(`button`,{type:`button`,onClick:()=>w(e),children:[e.split(`/`).pop(),m(e)?``:` 🔒`]}),(0,q.jsx)(`button`,{type:`button`,"aria-label":`Close ${e.split(`/`).pop()}`,className:`rounded px-1 text-[#8b8b8b] hover:bg-[#444] hover:text-white`,onClick:()=>R(e),children:`×`})]},e))}),(0,q.jsxs)(`div`,{className:`relative flex shrink-0 items-center px-2 `,children:[(0,q.jsx)(`button`,{type:`button`,onClick:()=>O(e=>!e),"aria-haspopup":`menu`,"aria-expanded":D,"aria-label":`WPILib commands`,title:`WPILib commands (Shift+F5 deploys)`,className:`!cursor-pointer grid h-7 w-7 place-items-center rounded hover:bg-[#37373d] ${D?`bg-[#37373d]`:``}`,children:(0,q.jsx)(he,{})}),D&&(0,q.jsxs)(`div`,{role:`menu`,className:`absolute right-1 top-full z-20 mt-1 w-64 overflow-hidden rounded border border-[#454545] bg-black py-1 text-[12px] shadow-xl`,children:[(0,q.jsx)(`div`,{className:`px-3 py-1 text-[10px] uppercase tracking-wide text-[#8b8b8b]`,children:`WPILib`}),(0,q.jsx)(`button`,{role:`menuitem`,type:`button`,disabled:k,className:`flex w-full items-center justify-between px-3 py-1.5 text-left hover:bg-[#04395e] disabled:opacity-50 !cursor-pointer`,onClick:()=>{O(!1),z(`build`)},children:(0,q.jsx)(`span`,{children:H[e].build.label})}),(0,q.jsxs)(`button`,{role:`menuitem`,type:`button`,disabled:k,className:`flex w-full items-center justify-between px-3 py-1.5 text-left hover:bg-[#04395e] disabled:opacity-50 !cursor-pointer ${g?``:`text-[#6b6b6b]`}`,onClick:()=>{O(!1),z(`deploy`)},children:[(0,q.jsx)(`span`,{children:`Deploy Robot Code`}),(0,q.jsx)(`span`,{className:`text-[10px] text-[#8b8b8b]`,children:`⇧F5`})]}),(0,q.jsxs)(`button`,{role:`menuitem`,type:`button`,disabled:!0,className:`flex w-full items-center justify-between px-3 py-1.5 text-left text-[#6b6b6b] !cursor-pointer`,children:[(0,q.jsx)(`span`,{children:`Simulate Robot Code`}),(0,q.jsx)(`span`,{className:`text-[10px]`,children:`not here`})]})]})]})]}),(0,q.jsx)(`div`,{className:`min-h-0 flex-1`,children:C?(0,q.jsx)(o,{height:`100%`,path:`${t}${C}`,language:J(C),value:r[C],onChange:e=>{V&&i(C,e??``)},onMount:(e,t)=>{t.editor.defineTheme(`vscode-black`,{base:`vs-dark`,inherit:!0,rules:[],colors:{"editor.background":`#000000`,"editorGutter.background":`#000000`,"editorLineNumber.foreground":`#858585`,"editorLineNumber.activeForeground":`#ffffff`,"editorWidget.background":`#000000`,"editorSuggestWidget.background":`#000000`,"editorHoverWidget.background":`#000000`,"editor.lineHighlightBackground":`#111111`}}),t.editor.setTheme(`vscode-black`),n(t),a(e,{monaco:t,extraTypes:()=>new Set(Object.keys(P.current).filter(e=>e.endsWith(`.java`)).map(e=>e.split(`/`).pop().replace(`.java`,``)))}),c(t,e),e.onDidChangeCursorPosition(e=>E({line:e.position.lineNumber,col:e.position.column})),e.onDidAttemptReadOnlyEdit(()=>F(`This file is read-only in this lesson. Work in the file marked with the green dot.`))},options:{readOnly:!V,readOnlyMessage:{value:`Read-only in this lesson.`},minimap:{enabled:!1},fontSize:Math.round(13*_),automaticLayout:!0,fixedOverflowWidgets:!0,scrollBeyondLastLine:!1,parameterHints:{enabled:!0,cycle:!0},hover:{enabled:!0,delay:250,sticky:!0},suggest:{showStatusBar:!0}}}):(0,q.jsx)(`div`,{className:`grid h-full place-content-center text-sm text-[#8b8b8b]`,children:`Open a file from the explorer`})}),(0,q.jsx)(`div`,{className:`h-[34%] min-h-[7rem] shrink-0 border-t border-[#2b2b2b]`,style:U,children:(0,q.jsx)(_e,{lines:re,busy:k})})]})]}),(0,q.jsxs)(`div`,{className:`flex shrink-0 items-center justify-between bg-[#007acc] px-3 py-0.5 text-[11px] text-white`,style:U,children:[(0,q.jsx)(`span`,{children:`⎇ main`}),(0,q.jsx)(`span`,{children:C?`${V?``:`Read-only   `}Ln ${T.line}, Col ${T.col}   ${ve[J(C)]??J(C)}`:``})]}),ae&&(0,q.jsx)(`div`,{role:`status`,className:`pointer-events-none absolute bottom-12 left-1/2 z-30 max-w-[85%] -translate-x-1/2 rounded bg-[#3c3c3c] px-3 py-1.5 text-center text-[12px] text-white shadow-lg`,children:ae})]})}var be=24;function xe(e){try{return JSON.parse(e)}catch{return null}}function Se(e,t,n){let r=e.anchor,i=e.nextControl||e.anchor,a=t.prevControl||t.anchor,o=t.anchor,s=1-n;return[s*s*s*r.x+3*s*s*n*i.x+3*s*n*n*a.x+n*n*n*o.x,s*s*s*r.y+3*s*s*n*i.y+3*s*n*n*a.y+n*n*n*o.y]}function Ce(e){let t=[],n=e=>{if(e&&typeof e==`object`){e.type===`named`&&e.data?.name&&t.push(e.data.name);for(let t of e.data?.commands||[])n(t);e.command&&n(e.command)}};return n(e),t}function we(e){let t=[],n=e=>{if(e&&typeof e==`object`){e.type===`path`&&e.data?.pathName&&t.push(e.data.pathName);for(let t of e.data?.commands||[])n(t)}};return n(e),t}function Te(e,t){let n=xe(t.autos?.[e]??``);if(!n)return null;let r=[],i=e=>{if(e&&typeof e==`object`){if(e.type===`path`&&e.data?.pathName){let n=xe(t.paths?.[e.data.pathName]??``);if(!n?.waypoints?.length)return;let i=n.waypoints,a=(n.eventMarkers||[]).flatMap(e=>Ce(e.command).map(t=>({at:Number(e.waypointRelativePos)||0,name:t}))),o=[];for(let e=0;e<i.length-1;e++)for(let t=0;t<be;t++)o.push({kind:`point`,pos:e+t/be,xy:Se(i[e],i[e+1],t/be)});o.push({kind:`point`,pos:i.length-1,xy:[i[i.length-1].anchor.x,i[i.length-1].anchor.y]});let s=[],c=[...a].sort((e,t)=>e.at-t.at);for(let e of o){for(;c.length&&c[0].at<=e.pos;)s.push({kind:`command`,name:c.shift().name});s.push({kind:`point`,x:e.xy[0],y:e.xy[1]})}for(let e of c)s.push({kind:`command`,name:e.name});r.push(...s)}else e.type===`named`&&e.data?.name&&r.push({kind:`command`,name:e.data.name});for(let t of e.data?.commands||[])i(t);e.command&&i(e.command)}};return i(n.command??n),r}function Ee(e){let t={};for(let[n,r]of Object.entries(e.autos||{})){let i=xe(r);i&&(t[n]={paths:we(i.command??i),commands:[...new Set([...Ce(i.command??i),...we(i.command??i).flatMap(t=>(xe(e.paths?.[t]??``)?.eventMarkers||[]).flatMap(e=>Ce(e.command)))])]})}return{autos:t,paths:Object.keys(e.paths||{})}}function De(e,t,n){let r=H[t],i=new Set;for(let[t,a]of Object.entries(e)){if(!r.isSource(t))continue;let e=r.stripComments(a);for(let t of n)for(let n of e.matchAll(t))i.add(n[1])}return[...i]}var Oe=(e,t=`java`)=>De(e,t,H[t].registerCalls),ke=(e,t=`java`)=>De(e,t,H[t].autoCalls),Ae=`/SmartDashboard/Elevator Height`,je=e=>[{id:`open`,title:`Find the TODO`,body:`In VS Code, ${U(e.lessonFiles.l1)} is open. Find the TODO comment inside ${e.periodicName}.`,hint:`It is the last line of the ${e.periodicName} method: “publish the height so it shows up in the Elastic dashboard”.`,done:e=>e.openedLessonFile&&(e.todoVisited||e.publishedTopics.includes(`/SmartDashboard/Elevator Height`))},{id:`publish`,title:`Publish the height`,body:`Replace the TODO with a line that sends the elevator height to the dashboard under the name “Elevator Height”.`,hint:e.publishLine,done:e=>e.publishedTopics.includes(Ae)},{id:`deploy`,title:`Deploy to the robot`,body:`Click the WPILib icon at the top right of the editor and choose Deploy Robot Code (or press Shift+F5). Wait for BUILD SUCCESSFUL.`,hint:`If the build fails, read the error in the terminal. It names the file and the line.`,done:e=>e.deployedTopics.includes(Ae)},{id:`dashboard`,title:`Find it in Elastic`,body:`Open Elastic from the taskbar. Click Add Widget, expand SmartDashboard, and drag Elevator Height onto the grid. The lesson notices when the tile is placed.`,hint:`If Elevator Height is missing from the list, deploy again. The dashboard only shows what the deployed code publishes.`,done:e=>e.placedTopics.includes(Ae)}],X=`Score Auto`,Z=`runIntake`,Me=e=>[{id:`auto`,title:`Create the auto`,body:`In PathPlanner, create a new auto named “${X}” and add the Pickup path to it.`,hint:`Open the Autos tab, press the + button, rename the auto to ${X}, then use Add Path and pick Pickup. The name must match exactly, including the capital letters.`,done:e=>e.auto2.hasAuto},{id:`command`,title:`Add a named command`,body:`Add a Named Command called “${Z}” to ${X}, after the path.`,hint:`In the auto, use Add Named Command and type ${Z}. PathPlanner only stores the name. The robot code has to supply what it does.`,done:e=>e.auto2.hasCommand},{id:`register`,title:`Register it in ${e.label}`,body:`In ${U(e.lessonFiles.l2)}, replace TODO 1 with a line that registers “${Z}” so the auto can find it.`,hint:e.registerHint,done:e=>e.registered.includes(Z)},{id:`return`,title:`Return the auto`,body:`Replace TODO 2 so ${e.autoGetter} returns the PathPlanner auto named “${X}”.`,hint:e.returnHint,done:e=>e.autoRefs.includes(X)},{id:`deploy`,title:`Deploy`,body:`Deploy the robot code from the WPILib menu in VS Code (or press Shift+F5).`,hint:`If the robot console warns about a missing auto or command, the names do not match. Compare them letter by letter.`,done:e=>e.deployedAuto===`Score Auto`&&e.deployedRegistered.includes(`runIntake`)},{id:`run`,title:`Run it`,body:`In the Driver Station window, choose Autonomous and press Enable. Watch the robot drive and the command fire.`,hint:`Add the Field widget in Elastic to watch the robot move. Intake Running turns on when the command runs.`,done:e=>e.commandRuns.includes(Z)}],Ne=e=>{let t=H[e];return[{id:`l1`,title:`Lesson 1: Publish a value`,file:t.lessonFiles.l1,steps:je(t),apps:[`code`,`elastic`]},{id:`l2`,title:`Lesson 2: Your first auto`,file:t.lessonFiles.l2,steps:Me(t),apps:[`code`,`elastic`,`pathplanner`,`ds`]}]};function Pe({lang:e=`java`,files:t,deploy:n,openedLessonFile:r,todoVisited:i,widgets:a=[],project:o={autos:{},paths:{}},commandRuns:s=[]}){let c=Ee(o).autos[X];return{openedLessonFile:r,todoVisited:i,widgets:a,placedTopics:a.map(e=>e.topic),publishedTopics:G(t,e).map(e=>e.name),deployedTopics:n?.ok?(n.topics||[]).map(e=>e.name):[],registered:Oe(t,e),autoRefs:ke(t,e),auto2:{hasAuto:!!c&&c.paths.includes(`Pickup`),hasCommand:!!c&&c.commands.includes(`runIntake`)},deployedAuto:n?.ok?n.autonomous?.name??null:null,deployedRegistered:n?.ok&&n.registered||[],commandRuns:s}}function Fe(e,t){let n=t.findIndex(t=>!t.done(e));return n===-1?t.length:n}function Ie({state:e,setState:t,log:n,deployed:r}){let{mode:i,enabled:a}=e;return(0,q.jsxs)(`div`,{className:`flex h-full flex-col gap-2 overflow-auto bg-[#1b1f27] p-3 text-sm text-slate-200`,children:[(0,q.jsx)(`div`,{className:`flex items-center gap-2`,role:`radiogroup`,"aria-label":`Robot mode`,children:[[`teleop`,`Teleoperated`],[`auto`,`Autonomous`]].map(([e,n])=>(0,q.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":i===e,disabled:a,onClick:()=>t({mode:e,enabled:!1}),className:`rounded border px-2 py-1 text-xs ${i===e?`border-[#7AADFF] bg-[#7AADFF]/20 text-white`:`border-zinc-600 text-slate-300 hover:bg-zinc-800`} disabled:opacity-60`,children:n},e))}),(0,q.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,q.jsx)(`button`,{type:`button`,disabled:!r||a,onClick:()=>t({mode:i,enabled:!0}),className:`rounded bg-green-700 px-3 py-1 text-xs font-semibold text-white hover:bg-green-600 disabled:opacity-40`,children:`Enable`}),(0,q.jsx)(`button`,{type:`button`,disabled:!a,onClick:()=>t({mode:i,enabled:!1}),className:`rounded bg-red-700 px-3 py-1 text-xs font-semibold text-white hover:bg-red-600 disabled:opacity-40`,children:`Disable`}),(0,q.jsx)(`span`,{className:`text-xs`,"aria-live":`polite`,children:a?`Enabled: ${i===`auto`?`Autonomous`:`Teleop`}`:`Disabled`})]}),!r&&(0,q.jsx)(`p`,{className:`text-xs text-amber-300`,children:`No robot code yet. Deploy first.`}),(0,q.jsx)(`div`,{className:`min-h-0 flex-1 overflow-auto rounded bg-black/50 p-2 font-mono text-[11px] leading-relaxed text-slate-300`,"aria-label":`Robot console`,role:`log`,children:n.length===0?(0,q.jsx)(`span`,{className:`text-slate-500`,children:`Robot console`}):n.map((e,t)=>(0,q.jsx)(`div`,{className:/^(ERROR|WARNING)/.test(e)?`text-amber-300`:``,children:e},t))})]})}var Le=`/Perscript/`,Re=`labDesktopLang`,ze=(e,t)=>e===`java`&&t===`l1`?`labDesktopFiles`:`labDesktopFiles:${e}:${t}`,Be=`labRobotDeploy`,Ve=`labDesktopScale`,Q=40,He=14,Ue={code:{w:420,h:300},elastic:{w:340,h:260},pathplanner:{w:380,h:280},ds:{w:260,h:200}},$=[.8,.9,1,1.1,1.25,1.4],We=[{id:`code`,title:`Visual Studio Code`,icon:`⚙️`,color:`#007acc`},{id:`elastic`,title:`Elastic`,icon:`📊`,color:`#2f6fed`,src:`${Le}elastic/index.html?lab=1`},{id:`pathplanner`,title:`PathPlanner`,icon:`♾️`,color:`#e8a33d`,src:`${Le}pathplanner/index.html`},{id:`ds`,title:`Driver Station`,icon:`🎮`,color:`#3fb950`}],Ge=(e,t)=>{try{return JSON.parse(localStorage.getItem(e))??t}catch{return t}},Ke=(e,t)=>{try{localStorage.setItem(e,JSON.stringify(t))}catch{}};function qe(){let e=Ge(Re,`java`);return e in H?e:`java`}function Je(e,t){let n=se(e,t),r=Ge(ze(e,t),{});return{...n,...Object.fromEntries(Object.entries(r).filter(([e])=>e in n))}}function Ye(e){try{let t=JSON.parse(sessionStorage.getItem(Be)||`null`);if(!t||(t.lang??`java`)===e)return t;sessionStorage.removeItem(Be)}catch{}return null}function Xe(e,t,n,r){let i=Math.max(160,r-Q),a=Math.min(Math.max(t.w,Ue[e].w),Math.max(n,200)),o=Math.min(Math.max(t.h,Ue[e].h),i);return{...t,w:a,h:o,x:Math.min(Math.max(t.x,0),Math.max(0,n-a)),y:Math.min(Math.max(t.y,0),Math.max(0,i-o))}}function Ze(e){return(e=>Object.fromEntries([`code`,`elastic`,`pathplanner`,`ds`].map((t,n)=>[t,{open:e.includes(t),min:!1,max:!1,x:8+n*24,y:8+n*24,w:560,h:380,z:11-n}])))(e===`l2`?[`code`,`elastic`,`pathplanner`,`ds`]:[`code`])}function Qe(){try{sessionStorage.removeItem(Be),sessionStorage.removeItem(`labFs`)}catch{}try{Object.keys(localStorage).filter(e=>e.startsWith(`flutter.`)).forEach(e=>localStorage.removeItem(e))}catch{}}function $e(){let e={};try{Object.keys(localStorage).filter(e=>e.startsWith(`flutter.`)).forEach(t=>{e[t]=localStorage.getItem(t)})}catch{}return e}function et(){let[e,t]=(0,l.useState)(()=>new Date);return(0,l.useEffect)(()=>{let e=setInterval(()=>t(new Date),15e3);return()=>clearInterval(e)},[]),(0,q.jsx)(`span`,{children:e.toLocaleTimeString([],{hour:`numeric`,minute:`2-digit`})})}function tt({lang:t,setLang:n,lessons:r,lessonId:i,setLessonId:a,unlocked:o,steps:s,state:c,current:u,freePlay:d,toggleFreePlay:f,placed:p,picked:m,onFullscreen:h,onResetLesson:g,onResetLab:ee}){let[_,v]=(0,l.useState)(null),y=_===u,b=s[u];return(0,q.jsxs)(`aside`,{className:`flex w-80 shrink-0 flex-col gap-3 overflow-y-auto border-r border-zinc-700  p-3 text-sm max-md:w-56`,"aria-label":`Lesson guide`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`p`,{className:`text-[11px] uppercase tracking-wider text-slate-500`,children:`Robot Lab`}),(0,q.jsx)(`div`,{className:`mt-1 flex gap-1`,role:`group`,"aria-label":`Robot language`,children:Object.values(H).map(e=>(0,q.jsx)(`button`,{type:`button`,"aria-pressed":e.id===t,onClick:()=>n(e.id),className:`flex-1 min-h-[2rem] inline-flex items-center 
                justify-center rounded-[0.45rem] border px-[0.9rem] 
                text-xs font-bold whitespace-nowrap cursor-pointer 
                transition-[transform,color,background-color,border-color] 
                my-2
                duration-150 ease-out ${e.id===t?`border-[#7AADFF] bg-[#7AADFF] text-[#101820]`:`border-white/[0.39] bg-transparent text-slate-300 hover:border-[#7AADFF] hover:bg-[#7AADFF] hover:text-[#101820]`}`,children:e.label},e.id))}),(0,q.jsx)(`div`,{className:`mt-1 flex flex-col gap-1`,role:`tablist`,"aria-label":`Lessons`,children:r.map((e,t)=>{let n=t===0||o;return(0,q.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":e.id===i,disabled:!n,title:n?e.title:`Finish lesson 1 first`,onClick:()=>a(e.id),className:`
                  lab-sub-but
                  rounded-[0.45rem] border px-2 py-1 text-left text-xs font-bold transition-colors duration-150 disabled:opacity-40 ${e.id===i?`border-[#7AADFF] bg-[#7AADFF]/20 text-white`:`border-white/[0.39] bg-transparent text-slate-300 hover:border-white/60 hover:bg-white/5`}`,children:[n?``:`🔒 `,e.title]},e.id)})})]}),(0,q.jsx)(`ol`,{className:`flex flex-col gap-1 text-xs`,children:s.map((e,t)=>{let n=e.done(c);return(0,q.jsxs)(`li`,{className:`flex items-center gap-2 rounded border px-2 py-1 ${n?`border-green-700 bg-green-900/30 text-green-300`:t===u?`border-[#7AADFF] bg-[#7AADFF]/15 text-white`:`border-zinc-700 text-zinc-500`}`,"aria-current":t===u?`step`:void 0,children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,className:`w-3 text-center`,children:n?`✓`:t+1}),e.title]},e.id)})}),d?(0,q.jsx)(`p`,{className:`text-slate-300`,children:`Free play: everything is unlocked. Edit any file, open every app, and experiment.`}):b?(0,q.jsxs)(`div`,{children:[(0,q.jsxs)(`p`,{className:`text-slate-100`,children:[(0,q.jsxs)(`span`,{className:`font-semibold text-[#7AADFF]`,children:[`Step `,u+1,`:`]}),` `,b.body]}),(0,q.jsx)(`button`,{type:`button`,className:`action-buttons hint-button mt-2 !w-full !h-11 !min-h-11`,onClick:()=>v(y?null:u),children:y?`Hide hint`:`Need a hint?`}),b.id===`dashboard`&&(0,q.jsx)(`p`,{className:`mt-1 text-xs text-slate-400`,children:`Waiting for Elastic to report the tile…`}),y&&(0,q.jsx)(`p`,{className:`mt-1 whitespace-pre-wrap rounded bg-black/40 px-2 py-1 font-mono text-xs text-slate-200`,children:b.hint}),m&&(0,q.jsxs)(`p`,{className:`mt-1 text-xs text-slate-400`,children:[`Elastic reports the Auto Chooser is set to “`,m,`”.`]})]}):(0,q.jsx)(`p`,{className:`font-semibold text-green-300`,children:i===`l1`?`Lesson complete. Elastic reported “${p?.title||`Elevator Height`}” placed on the ${p?.tab||`dashboard`} tab as a ${p?.type||`widget`}. Lesson 2 is next.`:`Lesson complete. Your auto drove the path and the robot ran runIntake when the auto reached it. Try Free play to keep experimenting.`}),(0,q.jsxs)(`div`,{className:`mt-auto flex flex-col gap-1`,children:[(0,q.jsx)(`button`,{type:`button`,onClick:f,className:`action-buttons sidebar-b`,children:d?`Back to the lesson`:`Free play`}),(0,q.jsx)(`button`,{type:`button`,onClick:g,className:`action-buttons sidebar-b`,children:`Reset lesson`}),(0,q.jsx)(`button`,{type:`button`,onClick:ee,className:`action-buttons sidebar-b`,children:`Reset lab`}),(0,q.jsx)(e,{to:`/problems`,className:`action-buttons sidebar-b`,children:`Exit Robot Lab`}),(0,q.jsx)(`button`,{type:`button`,onClick:h,className:`action-buttons sidebar-b`,children:`Full screen`})]})]})}function nt(){let e=(0,l.useRef)(null),t=(0,l.useRef)(10),[n,r]=(0,l.useState)({w:900,h:560}),[i,a]=(0,l.useState)(qe),[o,s]=(0,l.useState)(()=>Je(i,`l1`)),[c,u]=(0,l.useState)(()=>Ye(i)),[d,f]=(0,l.useState)(()=>$.includes(Ge(Ve,1))?Ge(Ve,1):1),[p,m]=(0,l.useState)(!1),[h,g]=(0,l.useState)([]),[ee,_]=(0,l.useState)(null),[v,y]=(0,l.useState)(`l1`),[b,te]=(0,l.useState)({autos:{},paths:{}}),[x,ne]=(0,l.useState)([]),[S,C]=(0,l.useState)([]),[w,T]=(0,l.useState)({mode:`teleop`,enabled:!1}),[E,D]=(0,l.useState)(!1),[O,re]=(0,l.useState)(!1),[ie,k]=(0,l.useState)(!1),[A,ae]=(0,l.useState)(null),[oe,j]=(0,l.useState)(``),[M,N]=(0,l.useState)(()=>Ze(`l1`)),[P,F]=(0,l.useState)(0),I=(0,l.useRef)({}),L=(0,l.useRef)(n);(0,l.useEffect)(()=>{L.current=n},[n]);let R=(0,l.useRef)(o),z=(0,l.useRef)(b),B=(0,l.useRef)(`l1`),V=(0,l.useRef)(i);(0,l.useEffect)(()=>{R.current=o,z.current=b,B.current=v,V.current=i},[o,b,v,i]);let U=!p,ce=(0,l.useMemo)(()=>Ne(i),[i]),le=ce.find(e=>e.id===v),W=H[i].lessonFiles[v],ue=(0,l.useMemo)(()=>Pe({lang:i,files:o,deploy:c,openedLessonFile:E,todoVisited:O,widgets:h,project:b,commandRuns:x}),[i,o,c,E,O,h,b,x]),G=Fe(ue,le.steps),de=p||v===`l2`||G>=3,fe=p||G>=(v===`l1`?2:4),K=(0,l.useCallback)(e=>{j(e),setTimeout(()=>j(``),3200)},[]);(0,l.useEffect)(()=>{let e;try{e=new BroadcastChannel(`lab-robot`)}catch{return}return e.onmessage=e=>{let t=e.data;if(typeof t==`string`)try{t=JSON.parse(t)}catch{return}t?.type===`layout`&&Array.isArray(t.widgets)?g(t.widgets):t?.type===`chooser`?_(t.selected??null):t?.type===`pathplanner`?te({autos:t.autos||{},paths:t.paths||{}}):t?.type===`command`?(C(e=>[...e.slice(-7),t.executed?`Command ${t.name} executed`:`WARNING: command ${t.name} is not registered`]),t.executed&&ne(e=>e.includes(t.name)?e:[...e,t.name])):t?.type===`auto-started`?C(e=>[...e.slice(-7),`Autonomous started: ${t.name}`]):t?.type===`auto-finished`?C(e=>[...e.slice(-7),`Autonomous finished: ${t.name}`]):t?.type===`auto-missing`&&C(e=>[...e.slice(-7),`ERROR: no autonomous command was returned`])},()=>e.close()},[]);let pe=h.find(e=>e.topic===Ae),me=e=>{T(e);try{let t=new BroadcastChannel(`lab-robot`);t.postMessage({type:`ds`,...e}),t.close()}catch{}},J=(0,l.useCallback)((e,t)=>{let n=t-Q,r=Math.round(e/2);N(t=>{let i=[`elastic`,`pathplanner`,`ds`].filter(e=>t[e].open&&!t[e].min),a={...t,code:{...t.code,max:!1,min:!1,x:0,y:0,w:i.length?r:e,h:n}};if(i.length===3){let r=Math.round(e*.38),i=e-r,o=Math.round(n*.58),s=Math.round(i*.34);return a.code={...a.code,w:r},a.pathplanner={...t.pathplanner,max:!1,x:r,y:0,w:i,h:o},a.elastic={...t.elastic,max:!1,x:r,y:o,w:i-s,h:n-o},a.ds={...t.ds,max:!1,x:r+i-s,y:o,w:s,h:n-o},a}let o=i.length?Math.floor(n/i.length):n;return i.forEach((s,c)=>{a[s]={...t[s],max:!1,x:r,y:c*o,w:e-r,h:c===i.length-1?n-c*o:o}}),a})},[]);(0,l.useEffect)(()=>{let t=e.current;if(!t)return;let n=!0,i=()=>{let{width:e,height:i}=t.getBoundingClientRect();r({w:e,h:i}),n?(n=!1,J(e,i)):N(t=>Object.fromEntries(Object.entries(t).map(([t,n])=>[t,Xe(t,n,e,i)])))};i();let a=new ResizeObserver(i);return a.observe(t),()=>a.disconnect()},[J]),(0,l.useEffect)(()=>{let e=se(i,v);Ke(ze(i,v),Object.fromEntries(Object.entries(o).filter(([t,n])=>n!==e[t])))},[i,v,o]),(0,l.useEffect)(()=>{Ke(Re,i)},[i]),(0,l.useEffect)(()=>{Ke(Ve,d)},[d]);let Y=(e,t)=>N(n=>({...n,[e]:{...n[e],...t}})),he=e=>Y(e,{z:++t.current,min:!1}),ge=e=>{Y(e,{open:!0,min:!1,z:++t.current})},_e=()=>{if(p)m(!1);else{if(!window.confirm(`Free play unlocks every file and app. Your place in the lesson is kept. Continue?`))return;m(!0)}},ve=(0,l.useCallback)(e=>{let n=R.current,r=z.current,i=Oe(n,V.current),a=ke(n,V.current)[0]??null,o=a&&r.autos[a]?Te(a,r):null,s={...e,lang:V.current,registered:i,autonomous:o?{name:a,timeline:o}:null};u(s);try{sessionStorage.setItem(Be,JSON.stringify(s))}catch{}try{let e=new BroadcastChannel(`lab-robot`);e.postMessage({type:`deploy`,...s}),e.close()}catch{}if(e.ok){let n=[];a&&!o&&n.push(`ERROR: PathPlanner auto "${a}" was not found in deploy/pathplanner/autos`);let s=a&&r.autos[a]?Ee(r).autos[a].commands:[];for(let e of s)i.includes(e)||n.push(`WARNING: named command "${e}" is used by the auto but was never registered`);C(e=>[...e.slice(-5),`Deployed. Registered commands: ${i.join(`, `)||`none`}`,...n]),n.length&&K(n[0]),(B.current===`l2`||(e.topics||[]).some(e=>e.name===`/SmartDashboard/Elevator Height`))&&(N(e=>({...e,elastic:{...e.elastic,open:!0,min:!1,z:++t.current}})),J(L.current.w,L.current.h),B.current===`l1`&&K(`Elastic is unlocked. The dashboard now shows what your code publishes.`))}},[J,K]),be=(0,l.useCallback)(e=>{e.ok||K(`The build failed. Read the error in the terminal; it names the file and line.`)},[K]),xe=(0,l.useCallback)(e=>{e===W&&D(!0)},[W]),Se=(0,l.useCallback)((e,t)=>{if(e!==W)return;let n=(o[W]||``).split(`
`)[t-1]||``;/TODO/.test(n)&&re(!0)},[o,W]),Ce=(t,n)=>{if(M[t].max)return;n.preventDefault(),he(t);let r=e.current.getBoundingClientRect(),i=n.clientX,a=n.clientY,o=M[t].x,s=M[t].y,c=null;k(!0);let l=e=>{N(n=>({...n,[t]:Xe(t,{...n[t],x:o+e.clientX-i,y:s+e.clientY-a},r.width,r.height)}));let n=e.clientX-r.left;c=e.clientY-r.top<He?`max`:n<He?`left`:n>r.width-He?`right`:null,ae(c)},u=()=>{k(!1),ae(null),window.removeEventListener(`pointermove`,l),window.removeEventListener(`pointerup`,u);let e=r.width,n=r.height-Q,i=Math.round(e/2);c===`max`?Y(t,{max:!0}):c===`left`?Y(t,{x:0,y:0,w:i,h:n,max:!1}):c===`right`&&Y(t,{x:i,y:0,w:e-i,h:n,max:!1})};window.addEventListener(`pointermove`,l),window.addEventListener(`pointerup`,u)},we=(t,n)=>{n.preventDefault(),n.stopPropagation(),he(t);let r=e.current.getBoundingClientRect(),i=n.clientX,a=n.clientY,o=M[t].w,s=M[t].h;k(!0);let c=e=>N(n=>({...n,[t]:Xe(t,{...n[t],w:o+e.clientX-i,h:s+e.clientY-a},r.width,r.height)})),l=()=>{k(!1),window.removeEventListener(`pointermove`,c),window.removeEventListener(`pointerup`,l)};window.addEventListener(`pointermove`,c),window.addEventListener(`pointerup`,l)},De=()=>Object.entries(o).some(([e,t])=>t!==se(i,v)[e])||!!c||x.length>0||Object.keys(b.autos).length>0||h.length>0,je=()=>({elastic:$e(),project:b,files:o,wins:M,deploy:c,openedLessonFile:E,todoVisited:O,commandRuns:x,log:S,dsState:w}),X=(e,t,n,r=se(e,t))=>{Qe();let i=n??{files:r,wins:Ze(t),deploy:null,openedLessonFile:!1,todoVisited:!1,commandRuns:[],log:[],dsState:{mode:`teleop`,enabled:!1}};if(a(e),y(t),s(i.files),N(i.wins),i.deploy)try{sessionStorage.setItem(Be,JSON.stringify(i.deploy))}catch{}u(i.deploy),D(i.openedLessonFile),re(i.todoVisited),ne(i.commandRuns),C(i.log),T(i.dsState);try{Object.entries(n?.elastic??{}).forEach(([e,t])=>localStorage.setItem(e,t))}catch{}let o=n?.project;if(o&&(Object.keys(o.autos).length||Object.keys(o.paths).length)){let e={};for(let[t,n]of Object.entries(o.autos))e[`autos/${t}.auto`]=n;for(let[t,n]of Object.entries(o.paths))e[`paths/${t}.path`]=n;try{sessionStorage.setItem(`labFs`,JSON.stringify(e))}catch{}}te(o??{autos:{},paths:{}}),g([]),_(null),F(e=>e+1),n||setTimeout(()=>J(L.current.w,L.current.h),0)},Z=()=>{let e=`${i}:${v}`;De()?I.current[e]=je():delete I.current[e]},Me=e=>{e!==v&&(Z(),X(i,e,I.current[`${i}:${e}`],Je(i,e)))},Le=e=>{e!==i&&(Z(),X(e,v,I.current[`${e}:${v}`],Je(e,v)))},Ue=()=>{window.confirm(`Reset this lesson to its starting point? Your code and the apps go back to the start.`)&&(delete I.current[`${i}:${v}`],X(i,v,null))},nt=()=>{window.confirm(`Reset the whole lab? Every lesson in every language, all code and every app go back to the start.`)&&(I.current={},Object.keys(H).forEach(e=>[`l1`,`l2`].forEach(t=>Ke(ze(e,t),{}))),m(!1),X(i,`l1`,null))},rt=(0,l.useMemo)(()=>Object.entries(M).filter(([,e])=>e.open&&!e.min).sort((e,t)=>t[1].z-e[1].z)[0]?.[0],[M]),it=()=>{let t=e.current?.parentElement;t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen?.())},at=e=>f(t=>$[Math.min($.length-1,Math.max(0,$.indexOf(t)+e))]),ot=(0,l.useCallback)(e=>p||e===W,[p,W]),st=We.filter(e=>p||le.apps.includes(e.id)),ct=e=>U&&e.id===`elastic`&&!de,lt=e=>e.id===`code`?(0,q.jsx)(ye,{lang:i,modelRoot:`${i}/${P}/`,files:o,setFile:(e,t)=>s(n=>({...n,[e]:t})),resetProject:()=>{(p||window.confirm(`Reset the project to its starting files?`))&&s(se(i,v))},onDeploy:ve,onResult:be,onOpenFile:xe,onCursor:Se,editable:ot,lessonFile:W,deployEnabled:fe,deployBlockedReason:fe?``:v===`l1`?`Publish the elevator height first (step 2), then deploy.`:`Finish the auto and the code steps (1 to 4) first, then deploy.`,scale:d},`${i}:${v}:${P}`):e.id===`ds`?(0,q.jsx)(Ie,{state:w,setState:me,log:S,deployed:!!c}):(0,q.jsx)(`iframe`,{title:e.title,src:e.src,className:`block h-full w-full border-0 bg-[#0f1115]`,style:{pointerEvents:ie?`none`:`auto`,zoom:d}},P),ut=A&&(A===`max`?{left:0,top:0,width:n.w,height:n.h-Q}:A===`left`?{left:0,top:0,width:n.w/2,height:n.h-Q}:{left:n.w/2,top:0,width:n.w/2,height:n.h-Q});return(0,q.jsxs)(`div`,{className:`flex h-full min-h-[32rem] overflow-hidden border`,"aria-label":`Lab desktop`,children:[(0,q.jsx)(tt,{lang:i,setLang:Le,lessons:ce,lessonId:v,setLessonId:Me,unlocked:!0,steps:le.steps,state:ue,current:G,freePlay:p,toggleFreePlay:_e,placed:pe,picked:ee,onFullscreen:it,onResetLesson:Ue,onResetLab:nt}),(0,q.jsxs)(`div`,{ref:e,className:`relative min-w-0 flex-1 overflow-hidden`,children:[st.map(e=>{let t=M[e.id];if(!t.open)return null;let n=t.max?{left:0,top:0,width:`100%`,height:`calc(100% - ${Q}px)`,zIndex:t.z}:{left:t.x,top:t.y,width:t.w,height:t.h,zIndex:t.z};return(0,q.jsxs)(`section`,{"aria-label":e.title,onPointerDown:()=>he(e.id),className:`absolute flex flex-col overflow-hidden  shadow-2xl ${rt===e.id?`border-zinc-500`:`border-zinc-700`}`,style:{...n,display:t.min?`none`:`flex`},children:[(0,q.jsxs)(`header`,{onPointerDown:t=>Ce(e.id,t),onDoubleClick:()=>Y(e.id,{max:!t.max}),className:`flex shrink-0 cursor-default select-none items-center justify-between !bg-black border-b border-[rgb(50,50,50)] px-2 py-1 text-xs text-slate-200`,children:[(0,q.jsxs)(`span`,{className:`flex items-center gap-1.5`,children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.title]}),(0,q.jsxs)(`span`,{className:`flex items-center gap-1`,onPointerDown:e=>e.stopPropagation(),children:[(0,q.jsx)(`button`,{type:`button`,"aria-label":`Minimize ${e.title}`,className:`h-5 w-6 rounded hover:bg-zinc-600`,onClick:()=>Y(e.id,{min:!0}),children:`–`}),(0,q.jsx)(`button`,{type:`button`,"aria-label":`Maximize ${e.title}`,className:`h-5 w-6 rounded hover:bg-zinc-600`,onClick:()=>Y(e.id,{max:!t.max}),children:t.max?`❐`:`□`}),(0,q.jsx)(`button`,{type:`button`,"aria-label":`Close ${e.title}`,disabled:U,title:U?`Windows stay open during the lesson`:`Close ${e.title}`,className:`h-5 w-6 rounded hover:bg-red-600 disabled:opacity-30 disabled:hover:bg-transparent`,onClick:()=>Y(e.id,{open:!1}),children:`×`})]})]}),(0,q.jsx)(`div`,{className:`relative min-h-0 flex-1`,children:lt(e)}),!t.max&&(0,q.jsx)(`div`,{onPointerDown:t=>we(e.id,t),className:`absolute bottom-0 right-0 h-4 w-4 cursor-se-resize`,"aria-hidden":`true`})]},e.id)}),ut&&(0,q.jsx)(`div`,{className:`pointer-events-none absolute z-[90] rounded-lg border-2 border-[#7AADFF] bg-[#7AADFF]/20`,style:ut,"aria-hidden":`true`}),(0,q.jsxs)(`nav`,{className:`absolute inset-x-0 bottom-0 z-[100] flex items-center justify-between border-t border-white/10 bg-black/55 px-2 backdrop-blur`,style:{height:Q},"aria-label":`Taskbar`,children:[(0,q.jsxs)(`div`,{className:`flex items-center gap-1`,children:[st.map(e=>{let t=M[e.id],n=t.open,r=ct(e);return(0,q.jsxs)(`button`,{type:`button`,disabled:r,title:r?`Unlocks after you deploy your code`:e.title,"aria-label":r?`${e.title} (locked)`:`${n?`Show`:`Open`} ${e.title}`,onClick:()=>n&&!t.min&&rt===e.id?Y(e.id,{min:!0}):n?he(e.id):ge(e.id),className:`
                    action-buttons !min-h-8   
                    disabled:cursor-not-allowed disabled:opacity-40
disabled:hover:bg-transparent disabled:hover:text-slate-300`,children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:r?`🔒`:e.icon}),(0,q.jsx)(`span`,{className:`max-sm:hidden`,children:e.title}),n&&(0,q.jsx)(`span`,{className:`absolute inset-x-2 bottom-0 h-0.5 rounded`,style:{background:e.color}})]},e.id)}),(0,q.jsx)(`span`,{className:`mx-1 h-5 w-px bg-white/15`,"aria-hidden":`true`}),(0,q.jsx)(`button`,{type:`button`,onClick:()=>J(n.w,n.h),title:`Arrange the open windows side by side`,className:`\r
              action-buttons !min-h-8   `,children:`Tile`})]}),(0,q.jsxs)(`div`,{className:`flex items-center gap-3 pr-1 text-xs text-slate-200`,children:[(0,q.jsxs)(`span`,{className:`flex items-center gap-1`,title:`Scale the app windows`,children:[(0,q.jsx)(`button`,{type:`button`,"aria-label":`Smaller UI`,disabled:d===$[0],onClick:()=>at(-1),className:`h-6 w-6 rounded hover:bg-white/10 disabled:opacity-30`,children:`−`}),(0,q.jsxs)(`span`,{"aria-live":`polite`,className:`w-10 text-center`,children:[Math.round(d*100),`%`]}),(0,q.jsx)(`button`,{type:`button`,"aria-label":`Larger UI`,disabled:d===$[$.length-1],onClick:()=>at(1),className:`h-6 w-6 rounded hover:bg-white/10 disabled:opacity-30`,children:`+`})]}),(0,q.jsxs)(`span`,{title:c?`Robot code is deployed`:`No code deployed yet`,className:`flex items-center gap-1.5`,children:[(0,q.jsx)(`span`,{className:`h-2 w-2 rounded-full ${c?`bg-green-400`:`bg-zinc-500`}`}),`Robot: `,c?`code running`:`no code`]}),(0,q.jsx)(et,{})]})]}),oe&&(0,q.jsx)(`div`,{role:`status`,className:`absolute bottom-12 left-1/2 z-[120] max-w-[85%] -translate-x-1/2 rounded bg-black/80 px-3 py-1.5 text-center text-xs text-white shadow-lg`,children:oe})]})]})}export{nt as default};