// auth.js
import conf from "../conf/conf";
import { Client, Account, ID } from "appwrite";

export class AuthService {
  client = new Client();
  account;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteurl) // ✅ correct endpoint
      .setProject(conf.appwriteProjectId);

    this.account = new Account(this.client);
  }

  // Create a new account
  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name
      );
      if (userAccount) {
        return this.login({ email, password }); // auto login
      }
      return null;
    } catch (err) {
      console.error("Create account error:", err.message);
      throw err;
    }
  }

  // Login
  async login({ email, password }) {
    try {
      return await this.account.createEmailSession(email, password);
    } catch (err) {
      console.error("Login error:", err.message);
      throw err;
    }
  }

  // Get current logged-in user
  async getUser() {
    try {
      return await this.account.get();
    } catch (err) {
      if (err.code === 401) {
        // No active session
        return null;
      }
      console.error("Get user error:", err.message);
      throw err;
    }
  }

  // Logout
  async logout() {
    try {
      await this.account.deleteSessions();
    } catch (err) {
      console.error("Logout error:", err.message);
      throw err;
    }
  }
}

const authService = new AuthService();
export default authService;
