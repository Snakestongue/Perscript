import commands2

from robotcontainer import RobotContainer


class Robot(commands2.TimedCommandRobot):
    def robotInit(self):
        self.container = RobotContainer()
        self.autonomousCommand = None

    def autonomousInit(self):
        self.autonomousCommand = self.container.getAutonomousCommand()
        if self.autonomousCommand is not None:
            commands2.CommandScheduler.getInstance().schedule(self.autonomousCommand)

    def teleopInit(self):
        if self.autonomousCommand is not None:
            self.autonomousCommand.cancel()
