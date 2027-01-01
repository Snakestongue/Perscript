#include "subsystems/Intake.h"

#include <frc/smartdashboard/SmartDashboard.h>
#include <units/time.h>

void Intake::Periodic() {
  frc::SmartDashboard::PutBoolean("Intake Running", running);
}

frc2::CommandPtr Intake::RunIntakeCommand() {
  return StartEnd([this] { running = true; }, [this] { running = false; }).WithTimeout(1.0_s);
}
