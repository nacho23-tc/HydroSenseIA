import { User } from "../types";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

interface AuthAccount {
  password: string;
  user: User;
}

export const authAccounts: Record<string, AuthAccount> = {
  admin: {
    password: "admin123",
    user: {
      id: "admin",
      name: "demo_admin",
      role: "Admin",
      school: "HydroSense IA"
    }
  }
};

export async function login(username: string, password: string): Promise<User> {
  await wait(650);
  const account = authAccounts[username.trim().toLowerCase()];

  if (!account || account.password !== password) {
    throw new Error("Usuario o contraseña incorrectos.");
  }

  return account.user;
}
