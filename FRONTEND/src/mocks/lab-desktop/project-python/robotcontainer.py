import commands2
from pathplannerlib.auto import NamedCommands, PathPlannerAuto

from subsystems.elevator import Elevator
from subsystems.intake import Intake


class RobotContainer:
    def __init__(self):
        self.elevator = Elevator()
        self.intake = Intake()

        # TODO 1: register the command PathPlanner calls "runIntake" so autos can run it by name.
        self.configureBindings()

    def configureBindings(self):
        # TODO: bind a button to self.elevator.setSetpoint(1.0)
        pass

    def getAutonomousCommand(self):
        # TODO 2: return the PathPlanner auto named "Score Auto".
        return commands2.cmd.none()
