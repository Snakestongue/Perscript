import commands2
from phoenix6.hardware import TalonFX
from wpilib import SmartDashboard
from wpimath.controller import PIDController

from constants import ElevatorConstants


class Elevator(commands2.Subsystem):
    def __init__(self):
        super().__init__()
        self.motor = TalonFX(ElevatorConstants.kMotorId)
        self.pid = PIDController(ElevatorConstants.kP, 0.0, ElevatorConstants.kD)
        self.setpointMeters = 0.2

    def getHeightMeters(self):
        return self.motor.get_position().value * ElevatorConstants.kMetersPerRotation

    def setSetpoint(self, meters):
        self.setpointMeters = meters

    def periodic(self):
        self.motor.setVoltage(self.pid.calculate(self.getHeightMeters(), self.setpointMeters))
        # TODO: publish the height so it shows up in the Elastic dashboard
