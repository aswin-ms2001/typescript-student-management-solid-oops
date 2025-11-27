import type { StudentDetails } from "../models/student.model.js";
export interface IStudentRepository {
    findAll(): Promise<StudentDetails[]>;
    findById(id: string): Promise<StudentDetails | null>;
    create(data: Partial<StudentDetails>): Promise<StudentDetails>;
    update(id: string, data: Partial<StudentDetails>): Promise<StudentDetails | null>;
    delete(id: string): Promise<boolean>;
}
//# sourceMappingURL=IStudentRepository.d.ts.map