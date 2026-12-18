import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';

export interface User {
  id: number;
  email: string;
  passwordHash: string;
}

@Injectable()
export class UserAuthService {
  private users: User[] = [];
  private nextId = 1;

  // --- Signup ---
  async signup(email: string, password: string): Promise<{ user: User } | { error: string }> {
    // Check for duplicate email
    if (this.users.find((u) => u.email === email)) {
      return { error: 'Signup failed' };
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user: User = { id: this.nextId++, email, passwordHash };
    this.users.push(user);
    return { user };
  }

  // --- Login ---
  async authenticate(email: string, password: string): Promise<{ user: User } | { error: string }> {
    const user = this.users.find((u) => u.email === email);
    if (!user) {
      // Do a fake compare to avoid leaking which emails exist
      await bcrypt.compare(password, '$2a$10$fakehashforusernotfoundxx0000000000000000000000000');
      return { error: 'Invalid credentials' };
    }
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return { error: 'Invalid credentials' };
    }
    return { user };
  }
}
