import type { Request, Response } from "express";
import type { IStudentService } from "../services/student/IStudentService.js";
export declare class StudentController {
    private studentService;
    constructor(studentService: IStudentService);
    getAllStudents: (req: Request, res: Response) => Promise<void>;
    getStudentById: (req: Request, res: Response) => Promise<void>;
    createStudent: (req: Request, res: Response) => Promise<void>;
    updateStudent: (req: Request, res: Response) => Promise<void>;
    deleteStudent: (req: Request, res: Response) => Promise<void>;
}
//# sourceMappingURL=StudentController.d.ts.map