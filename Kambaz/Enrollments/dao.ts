import { v4 as uuidv4 } from "uuid";
export default function EnrollmentsDao(db) {
  function isEnrolled(userId, courseId) {
    return db.enrollments.some(
      (enrollment) => enrollment.user === userId && enrollment.course === courseId,
    );
  }
  function enrollUserInCourse(userId, courseId) {
    if (isEnrolled(userId, courseId)) return;
    db.enrollments.push({ _id: uuidv4(), user: userId, course: courseId });
  }
  function unenrollUserFromCourse(userId, courseId) {
    db.enrollments = db.enrollments.filter(
      (enrollment) => !(enrollment.user === userId && enrollment.course === courseId),
    );
  }
  function findUsersForCourse(courseId) {
    return db.users.filter((user) => isEnrolled(user._id, courseId));
  }
  return { enrollUserInCourse, unenrollUserFromCourse, findUsersForCourse };
}
