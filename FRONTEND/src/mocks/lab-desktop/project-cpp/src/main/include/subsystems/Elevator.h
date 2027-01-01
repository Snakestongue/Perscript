#pragma once

#include <ctre/phoenix6/TalonFX.hpp>
#include <frc/controller/PIDController.h>
#include <frc2/command/SubsystemBase.h>

#include "Constants.h"

class Elevator : public frc2::SubsystemBase {
 public:
  double GetHeightMeters();
  void SetSetpoint(double meters);
  void Periodic() override;

 private:
  ctre::phoenix6::hardware::TalonFX motor{ElevatorConstants::kMotorId};
  frc::PIDController pid{ElevatorConstants::kP, 0.0, ElevatorConstants::kD};
  double setpointMeters = 0.2;
};
