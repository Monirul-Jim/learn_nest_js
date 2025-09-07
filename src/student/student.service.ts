import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
  private students = [
    {
      id: 1,
      name: 'Alice Johnson',
      email: 'alice@example.com',
      password: 'password123',
    },
    {
      id: 2,
      name: 'Bob Smith',
      email: 'bob@example.com',
      password: 'securePass456',
    },
    {
      id: 3,
      name: 'Charlie Brown',
      email: 'charlie@example.com',
      password: 'charlie789',
    },
    {
      id: 4,
      name: 'Diana Prince',
      email: 'diana@example.com',
      password: 'wonderwoman321',
    },
    {
      id: 5,
      name: 'Ethan Hunt',
      email: 'ethan@example.com',
      password: 'impossible007',
    },
  ];
  getAllStudents() {
    return this.students;
  }
  getStudentById(id: number) {
    const student = this.students.find((s) => s.id === id);
    if (!student) {
      throw new NotFoundException('Student with this id not found');
    }
    return student;
  }
  createStudent(data:{name:string;email:string;password:string}){
    const newStudent={
        id:Date.now(),
        ...data,
    }
    this.students.push(newStudent);
    return newStudent
  }
}
