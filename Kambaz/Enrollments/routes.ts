import EnrollmentsDao from "./dao";
// §5.4.8 (On your own): enroll / unenroll, plus the People roster (§5.4.9)
export default function EnrollmentRoutes(app, db) {
  const dao = EnrollmentsDao(db);
  // "current" means the signed-in user from the session
  const resolveUserId = (req, res) => {
    const { userId } = req.params;
    if (userId !== "current") return userId;
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return null;
    }
    return currentUser._id;
  };
  const enroll = (req, res) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    dao.enrollUserInCourse(userId, req.params.courseId);
    res.sendStatus(200);
  };
  const unenroll = (req, res) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    dao.unenrollUserFromCourse(userId, req.params.courseId);
    res.sendStatus(200);
  };
  const findUsersForCourse = (req, res) => {
    res.json(dao.findUsersForCourse(req.params.courseId));
  };
  app.post("/api/users/:userId/courses/:courseId", enroll);
  app.delete("/api/users/:userId/courses/:courseId", unenroll);
  app.get("/api/courses/:courseId/users", findUsersForCourse);
}
