import courses from "./courses.json";
import modules from "./modules.json";
import assignments from "./assignments.json";
import users from "./users.json";
import enrollments from "./enrollments.json";
// Barrel: one mutable object the DAOs read and replace arrays on
export default { courses, modules, assignments, users, enrollments };
