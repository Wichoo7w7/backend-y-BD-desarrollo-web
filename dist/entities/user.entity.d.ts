import { Task } from './task.entity';
export declare class User {
    id: number;
    email: string;
    password: string;
    createdAt: Date;
    tasks: Task[];
    hashPassword(): Promise<void>;
    validatePassword(password: string): Promise<boolean>;
}
