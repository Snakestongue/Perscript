#pragma once

#include <frc2/command/CommandPtr.h>

#include "subsystems/Elevator.h"
#include "subsystems/Intake.h"

class RobotContainer {
 public:
  RobotContainer();
  frc2::CommandPtr GetAutonomousCommand();

 private:
  void ConfigureBindings();

  Elevator elevator;
  Intake intake;
};
