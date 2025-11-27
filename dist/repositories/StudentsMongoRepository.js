import { Student } from "../models/student.model.js";
export class StudentMongoRepository {
    async findAll() {
        return Student.find();
    }
    ;
    async findById(id) {
        return Student.findById(id);
    }
    ;
    async create(data) {
        const student = new Student(data);
        return student.save();
    }
    ;
    async update(id, data) {
        return Student.findByIdAndUpdate(id, data, { new: true });
    }
    ;
    async delete(id) {
        const result = await Student.findByIdAndDelete(id);
        return result !== null;
    }
}
//# sourceMappingURL=StudentsMongoRepository.js.map