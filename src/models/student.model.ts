import mongoose  from "mongoose";
import {Schema, type Document} from "mongoose";

export interface StudentDetails extends Document{
    name:string,
    age:number,
    place:string
};

const StudentSchema = new Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:String,
        required:true
    },
    place:{
        type:String,
        required:true
    }
});

export const Student = mongoose.model<StudentDetails>("Student",StudentSchema);