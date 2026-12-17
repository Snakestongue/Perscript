async function isLessonUnlocked(userId, lessonId) {
  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: {
      prerequisites: true
    }
  });

  if (!lesson) return false;

  if (lesson.prerequisites.length === 0) {
    return true;
  }

  const completed = await prisma.lessonCompletion.findMany({
    where: {
      userId,
      lessonId: {
        in: lesson.prerequisites.map(
          p => p.prerequisiteId
        )
      }
    }
  });

  return completed.length === lesson.prerequisites.length;
}
export default isLessonUnlocked;