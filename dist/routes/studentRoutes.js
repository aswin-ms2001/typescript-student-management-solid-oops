import express from "express";
import { StudentController } from "../controllers/StudentController.js";
import { StudentMongoRepository } from "../repositories/StudentsMongoRepository.js";
import { StudentService } from "../services/student/StudentService.js";
const studentRoutes = express.Router();
const repo = new StudentMongoRepository();
const service = new StudentService(repo);
const controller = new StudentController(service);
studentRoutes.get("/", controller.getAllStudents);
studentRoutes.get("/:id", controller.getStudentById);
studentRoutes.post("/", controller.createStudent);
studentRoutes.put("/:id", controller.updateStudent);
studentRoutes.delete("/:id", controller.deleteStudent);
export default studentRoutes;
//# sourceMappingURL=studentRoutes.js.map