import type { IStudentService } from "./IStudentService.js";
import type { IStudentRepository } from "../../repositories/IStudentRepository.js";
import type { StudentDetails } from "../../models/student.model.js";
export declare class StudentService implements IStudentService {
    private repo;
    constructor(repo: IStudentRepository);
    getAllStudents(): Promise<StudentDetails[]>;
    getStudentById(id: string): Promise<StudentDetails | null>;
    createStudent(data: Partial<StudentDetails>): Promise<StudentDetails>;
    updateStudent(id: string, data: Partial<StudentDetails>): Promise<StudentDetails | null>;
    deleteStudent(id: string): Promise<boolean>;
}
//# sourceMappingURL=StudentService.d.ts.map