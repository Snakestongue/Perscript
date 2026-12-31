#include "RobotContainer.h"

#include <frc2/command/Commands.h>
#include <pathplanner/lib/auto/NamedCommands.h>
#include <pathplanner/lib/commands/PathPlannerAuto.h>

RobotContainer::RobotContainer() {
  // TODO 1: register the command PathPlanner calls "runIntake" so autos can run it by name.
  ConfigureBindings();
}

void RobotContainer::ConfigureBindings() {
  // TODO: bind a button to elevator.SetSetpoint(1.0)
}

frc2::CommandPtr RobotContainer::GetAutonomousCommand() {
  // TODO 2: return the PathPlanner auto named "Score Auto".
  return frc2::cmd::None();
}
