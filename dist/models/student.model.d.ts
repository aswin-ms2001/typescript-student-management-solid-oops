import mongoose from "mongoose";
import { type Document } from "mongoose";
export interface StudentDetails extends Document {
    name: string;
    age: number;
    place: string;
}
export declare const Student: mongoose.Model<StudentDetails, {}, {}, {}, mongoose.Document<unknown, {}, StudentDetails, {}, mongoose.DefaultSchemaOptions> & StudentDetails & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any, StudentDetails>;
//# sourceMappingURL=student.model.d.ts.map