import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto): Promise<{
        access_token: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        access_token: string;
    }>;
    getProfile(req: any): {
        id: any;
        email: any;
        createdAt: any;
    };
    getAuthHealth(): {
        status: string;
        timestamp: string;
        endpoints: {
            register: string;
            login: string;
            profile: string;
            users: string;
            health: string;
        };
    };
    getAllUsers(): Promise<import("../entities/user.entity").User[]>;
}
