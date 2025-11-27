export class StudentService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    getAllStudents() {
        return this.repo.findAll();
    }
    ;
    getStudentById(id) {
        return this.repo.findById(id);
    }
    ;
    createStudent(data) {
        return this.repo.create(data);
    }
    ;
    updateStudent(id, data) {
        return this.repo.update(id, data);
    }
    ;
    deleteStudent(id) {
        return this.repo.delete(id);
    }
}
//# sourceMappingURL=StudentService.js.map