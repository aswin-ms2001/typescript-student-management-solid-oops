import mongoose from "mongoose";
import { Schema } from "mongoose";
;
const StudentSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: String,
        required: true
    },
    place: {
        type: String,
        required: true
    }
});
export const Student = mongoose.model("Student", StudentSchema);
//# sourceMappingURL=student.model.js.map