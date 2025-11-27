import type { IStudentService } from "./IStudentService.js";
import type { IStudentRepository } from "../../repositories/IStudentRepository.js";
import type { StudentDetails } from "../../models/student.model.js";

export class StudentService implements IStudentService{
    constructor(private repo:IStudentRepository){}

    getAllStudents(): Promise<StudentDetails[]> {
        return this.repo.findAll();
    };

    getStudentById(id: string): Promise<StudentDetails | null> {
        return this.repo.findById(id)
    };

    createStudent(data: Partial<StudentDetails>): Promise<StudentDetails> {
        return this.repo.create(data)
    };

    updateStudent(id: string, data: Partial<StudentDetails>): Promise<StudentDetails | null> {
        return this.repo.update(id,data)
    };
    
    deleteStudent(id: string): Promise<boolean> {
        return this.repo.delete(id);
    }
}
