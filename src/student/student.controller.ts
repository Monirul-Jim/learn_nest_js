import { Controller, Get, Param } from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('student')
export class StudentController {
    constructor(private readonly studentServices:StudentService){}
    @Get()
    getAllStudent(){
        return this.studentServices.getAllStudents();
    }
    @Get(':id')
    getSingleStudent(@Param('id') id:string){
        return this.studentServices.getStudentById(Number(id))
    }
}
