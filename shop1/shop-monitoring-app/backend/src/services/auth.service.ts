import { User } from '../models/user.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export class AuthService {
    private users: User[] = [];

    async register(username: string, password: string): Promise<User> {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser: User = { username, password: hashedPassword };
        this.users.push(newUser);
        return newUser;
    }

    async login(username: string, password: string): Promise<string | null> {
        const user = this.users.find(user => user.username === username);
        if (user && await bcrypt.compare(password, user.password)) {
            return this.generateToken(user);
        }
        return null;
    }

    private generateToken(user: User): string {
        return jwt.sign({ username: user.username }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
    }

    async getUser(username: string): Promise<User | undefined> {
        return this.users.find(user => user.username === username);
    }
}