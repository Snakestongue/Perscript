import commands2
from wpilib import SmartDashboard


class Intake(commands2.Subsystem):
    def __init__(self):
        super().__init__()
        self.running = False

    def periodic(self):
        SmartDashboard.putBoolean("Intake Running", self.running)

    def setRunning(self, running):
        self.running = running

    def runIntakeCommand(self):
        """Spins the intake for one second, then stops."""
        return self.startEnd(lambda: self.setRunning(True), lambda: self.setRunning(False)).withTimeout(1.0)
