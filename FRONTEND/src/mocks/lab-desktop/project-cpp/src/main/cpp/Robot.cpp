#include "Robot.h"

#include <frc2/command/CommandScheduler.h>

void Robot::RobotPeriodic() {
  frc2::CommandScheduler::GetInstance().Run();
}

void Robot::AutonomousInit() {
  autonomousCommand = container.GetAutonomousCommand();
  frc2::CommandScheduler::GetInstance().Schedule(autonomousCommand.value());
}

void Robot::TeleopInit() {
  if (autonomousCommand) {
    autonomousCommand->Cancel();
  }
}

#ifndef RUNNING_FRC_TESTS
int main() {
  return frc::StartRobot<Robot>();
}
#endif
