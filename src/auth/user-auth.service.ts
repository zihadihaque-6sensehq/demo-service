import { Injectable } from '@nestjs/common';
import { createHash, randomBytes, timingSafeEqual } from 'crypto';

export interface User {
  id: number;
  email: string;
  passwordHash: string;
  salt: string;
}

// Secure password hashing functions (synchronous)
function hashPassword(password: string, salt: string): string {
  return createHash('sha256').update(password + salt).digest('hex');
}

function verifyPassword(password: string, salt: string, hash: string): boolean {
  // The use of timingSafeEqual helps prevent timing attacks.
  const testHash = hashPassword(password, salt);
  return (
    testHash.length === hash.length &&
    timingSafeEqual(Buffer.from(testHash), Buffer.from(hash))
  );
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
    const salt = randomBytes(16).toString('hex');
    const passwordHash = hashPassword(password, salt);
    const user: User = { id: this.nextId++, email, passwordHash, salt };
    this.users.push(user);
    return { user };
  }

  // --- Login ---
  async authenticate(email: string, password: string): Promise<{ user: User } | { error: string }> {
    const user = this.users.find((u) => u.email === email);
    // Always do hash verification to avoid leaking email existence
    let valid = false;
    let safeUserObj: User = user || {
      id: 0,
      email: '',
      passwordHash: '0'.repeat(64),
      salt: randomBytes(16).toString('hex'),
    };
    try {
      valid = verifyPassword(password, safeUserObj.salt, safeUserObj.passwordHash);
    } catch {
      valid = false;
    }
    if (!user || !valid) {
      return { error: 'Invalid credentials' };
    }
    return { user };
  }
}
