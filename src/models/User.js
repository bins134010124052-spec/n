const fs = require('fs').promises;
const path = require('path');
const crypto = require('crypto');
const { DATA_DIR, JWT_SECRET } = require('../config');

class User {
  static async hashPassword(password) {
    return crypto.createHash('sha256').update(password).digest('hex');
  }

  static async generateToken(user) {
    const payload = { id: user.id, email: user.email, role: user.role };
    const header = { alg: 'HS256', typ: 'JWT' };
    const encodedHeader = Buffer.from(JSON.stringify(header)).toString('base64url');
    const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url');
    const data = `${encodedHeader}.${encodedPayload}`;
    const signature = crypto.createHmac('sha256', JWT_SECRET).update(data).digest('base64url');
    return `${data}.${signature}`;
  }

  static async verifyToken(token) {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;
      const [header, payload, signature] = parts;
      const data = `${header}.${payload}`;
      const expectedSignature = crypto.createHmac('sha256', JWT_SECRET).update(data).digest('base64url');
      if (signature !== expectedSignature) return null;
      return JSON.parse(Buffer.from(payload, 'base64url').toString());
    } catch {
      return null;
    }
  }

  static async getAll() {
    const data = await fs.readFile(path.join(DATA_DIR, 'users.json'), 'utf8');
    return JSON.parse(data);
  }

  static async getById(id) {
    const users = await this.getAll();
    return users.find(u => u.id === id);
  }

  static async getByEmail(email) {
    const users = await this.getAll();
    return users.find(u => u.email === email);
  }

  static async create(userData) {
    const users = await this.getAll();
    const existing = users.find(u => u.email === userData.email);
    if (existing) throw new Error('Email already exists');
    const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    const hashedPassword = await this.hashPassword(userData.password);
    const newUser = {
      id: newId,
      name: userData.name,
      email: userData.email,
      password: hashedPassword,
      role: userData.role || 'user',
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    await fs.writeFile(path.join(DATA_DIR, 'users.json'), JSON.stringify(users, null, 2));
    return newUser;
  }

  static async authenticate(email, password) {
    const user = await this.getByEmail(email);
    if (!user) return null;
    const hashedPassword = await this.hashPassword(password);
    if (user.password !== hashedPassword) return null;
    return user;
  }
}

module.exports = User;