#include "subsystems/Elevator.h"

#include <frc/smartdashboard/SmartDashboard.h>
#include <units/voltage.h>

double Elevator::GetHeightMeters() {
  return motor.GetPosition().GetValueAsDouble() * ElevatorConstants::kMetersPerRotation;
}

void Elevator::SetSetpoint(double meters) {
  setpointMeters = meters;
}

void Elevator::Periodic() {
  motor.SetVoltage(units::volt_t{pid.Calculate(GetHeightMeters(), setpointMeters)});
  // TODO: publish the height so it shows up in the Elastic dashboard
}
