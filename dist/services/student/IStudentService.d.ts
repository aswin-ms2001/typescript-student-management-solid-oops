import type { StudentDetails } from "../../models/student.model.js";
export interface IStudentService {
    getAllStudents(): Promise<StudentDetails[]>;
    getStudentById(id: string): Promise<StudentDetails | null>;
    createStudent(data: Partial<StudentDetails>): Promise<StudentDetails>;
    updateStudent(id: string, data: Partial<StudentDetails>): Promise<StudentDetails | null>;
    deleteStudent(id: string): Promise<boolean>;
}
//# sourceMappingURL=IStudentService.d.ts.map