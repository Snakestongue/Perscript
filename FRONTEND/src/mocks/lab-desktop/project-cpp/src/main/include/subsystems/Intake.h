#pragma once

#include <frc2/command/CommandPtr.h>
#include <frc2/command/SubsystemBase.h>

class Intake : public frc2::SubsystemBase {
 public:
  void Periodic() override;

  // Spins the intake for one second, then stops.
  frc2::CommandPtr RunIntakeCommand();

 private:
  bool running = false;
};
