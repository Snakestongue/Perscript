
import prisma from "../prisma.js";
const courses = [
  {
    slug: "frc-java-fundamentals",
    title: "FRC Java Fundamentals",
    description:
      "Learn Java programming from the ground up, with examples designed for FRC robotics.",
    level: "Beginner",
    order: 1,
    lessons: [
      {
        slug: "java-introduction",
        title: "Introduction to Java",
        description: "Understand Java and how it is used in FRC.",
        order: 1,
        minutes: 10,
      },
      {
        slug: "java-variables",
        title: "Variables and Data Types",
        description: "Learn variables, primitive types, and strings.",
        order: 2,
        minutes: 15,
      },
      {
        slug: "java-conditionals",
        title: "Conditionals",
        description: "Learn if statements, else statements, and comparisons.",
        order: 3,
        minutes: 15,
        prerequisites: ["java-variables"],
      },
      {
        slug: "java-loops",
        title: "Loops",
        description: "Learn for loops and while loops.",
        order: 4,
        minutes: 15,
        prerequisites: ["java-conditionals"],
      },
      {
        slug: "java-classes-objects",
        title: "Classes and Objects",
        description: "Understand object-oriented programming in Java.",
        order: 5,
        minutes: 20,
        prerequisites: ["java-variables"],
      },
    ],
  },
  {
    slug: "frc-command-based",
    title: "FRC Command-Based Programming",
    description:
      "Learn how to structure an FRC robot using WPILib's command-based framework.",
    level: "Intermediate",
    order: 2,
    lessons: [
      {
        slug: "robot-project-structure",
        title: "Robot Project Structure",
        description: "Understand the organization of an FRC Java project.",
        order: 1,
        minutes: 15,
      },
      {
        slug: "subsystems",
        title: "Subsystems",
        description: "Learn how to create and organize robot subsystems.",
        order: 2,
        minutes: 20,
        prerequisites: ["robot-project-structure"],
      },
      {
        slug: "commands",
        title: "Commands",
        description: "Learn initialize, execute, end, and isFinished.",
        order: 3,
        minutes: 20,
        prerequisites: ["subsystems"],
      },
      {
        slug: "triggers",
        title: "Triggers and Controller Bindings",
        description: "Connect controller buttons to robot commands.",
        order: 4,
        minutes: 20,
        prerequisites: ["commands"],
      },
    ],
  },
];

async function seed() {
  console.log("Seeding learning paths...");

  for (const courseData of courses) {
    const { lessons, ...courseFields } = courseData;

    const course = await prisma.course.upsert({
      where: { slug: courseFields.slug },
      update: courseFields,
      create: courseFields,
    });

    console.log(`Created course: ${course.title}`);

    for (const lessonData of lessons) {
      const { prerequisites = [], minutes, ...fields } = lessonData;

      await prisma.lesson.upsert({
        where: { slug: fields.slug },
        update: {
          ...fields,
          estimatedMinutes: minutes,
          courseId: course.id,
        },
        create: {
          ...fields,
          estimatedMinutes: minutes,
          courseId: course.id,
        },
      });
    }
  }

  // Create lesson prerequisites after all lessons exist.
  for (const courseData of courses) {
    for (const lessonData of courseData.lessons) {
      for (const prerequisiteSlug of lessonData.prerequisites || []) {
        const lesson = await prisma.lesson.findUnique({
          where: { slug: lessonData.slug },
        });

        const prerequisite = await prisma.lesson.findUnique({
          where: { slug: prerequisiteSlug },
        });

        if (!lesson || !prerequisite) {
          throw new Error(
            `Missing lesson or prerequisite: ${lessonData.slug}`
          );
        }

        await prisma.lessonPrerequisite.upsert({
          where: {
            lessonId_prerequisiteId: {
              lessonId: lesson.id,
              prerequisiteId: prerequisite.id,
            },
          },
          update: {},
          create: {
            lessonId: lesson.id,
            prerequisiteId: prerequisite.id,
          },
        });
      }
    }
  }

  console.log("Learning paths seeded successfully!");
}

seed()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
