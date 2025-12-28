import type{ Request, Response } from "express";
import type { IStudentService } from "../services/student/IStudentService.js";


export class StudentController{
    constructor(private studentService: IStudentService){};

    getAllStudents = async (req: Request,res:Response):Promise<void>=>{
        try{
            const students = await this.studentService.getAllStudents();
            res.status(200).json({message:"Students fetched", students})
        }catch(err){
            console.log(err)
            res.status(500).json({ error: "Failed to fetch students" });
        }
    };

    getStudentById = async (req: Request,res:Response):Promise<void> =>{
        try{
            const {id} = req.params;
            if(!id){
                res.status(400).json({ error: "Student ID is required" });
                return 
            }
            const student = await this.studentService.getStudentById(id);
            if(!student){
                res.status(404).json({ error: "Student not found" });
                return 
            }
            res.status(200).json({ message: "Student fetched", student })
        }catch(err){
            console.log(err)
            res.status(500).json({ error: "Failed to fetch student" });
        }
    };

    createStudent = async (req: Request,res:Response):Promise<void> =>{
        try{
            const {data}=req.body;
            if(!data){
                res.status(404).json({ error: "No Data " });
                return
            }

            const student = await this.studentService.createStudent(data);
            res.status(201).json({ message: "Student created", student });
        }catch(err){
            res.status(500).json({ error: "Failed to create student" });
        }
    };

    updateStudent = async (req: Request,res:Response):Promise<void> =>{
        try{
            const {id} = req.params;
            const {data} = req.body;
            if(! id || !data){
                res.status(404).json({ error: "No Data or Id " });
                return;
            };
            const student = await this.studentService.updateStudent(id,data);
            if (!student){
                res.status(404).json({ error: "Student not found" });
                return 
            }
            res.status(200).json({ message: "Student updated", student });
        }catch(err){
            console.log(err)
            res.status(500).json({ error: "Failed to Update Student" });
        }
    };

    deleteStudent = async (req: Request,res:Response):Promise<void> =>{
        try{
            const {id} = req.params;
            if(! id ){
                res.status(404).json({ error: "No Id " });
                return;
            };

            const deleted = await this.studentService.deleteStudent(id);
            if(!deleted){
                res.status(404).json({ error: "Student not found" });
                return
            };
            res.json({ message: "Student deleted" });
        }catch(err){
            res.status(500).json({ error: "Failed to delete student" });
        }
    }
}
