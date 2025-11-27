import { Student } from "../models/student.model.js";
import type { IStudentRepository } from "./IStudentRepository.js";
import type { StudentDetails } from "../models/student.model.js";

export class StudentMongoRepository implements IStudentRepository{
    async findAll(): Promise<StudentDetails[]> {
        return Student.find()
    };

    async findById(id: string): Promise<StudentDetails | null> {
        return Student.findById(id)
    };

    async create(data: Partial<StudentDetails>): Promise<StudentDetails> {
        const student = new Student(data);
        return student.save();
    };

    async update(id: string, data: Partial<StudentDetails>): Promise<StudentDetails|null> {
        return Student.findByIdAndUpdate(id,data,{new:true})
    };

    async delete(id: string): Promise<boolean> {
        const result = await Student.findByIdAndDelete(id);
        return result !== null;
    }
}