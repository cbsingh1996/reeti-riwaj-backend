import * as repository from "./auth.repository.js";
import { hashPassword, comparePassword } from "../../utils/bcrypt.js";
import { generateToken } from "../../utils/jwt.js";

export const register = async (data) => {
  const { name, email, password } = data;

  const existingUser = await repository.findByEmail(email);

  if (existingUser) {
    throw new Error("Email already exists");
  }

  const hashedPassword = await hashPassword(password);

  const user = await repository.createUser({
    name,
    email,
    password: hashedPassword,
  });

  const token = generateToken({
    id: user._id,
    email: user.email,
  });

  return { token, user };
};

export const login = async (data) => {
  const { email, password } = data;

  const user = await repository.findByEmail(email);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const match = await comparePassword(password, user.password);

  if (!match) {
    throw new Error("Invalid email or password");
  }

  const token = generateToken({
    id: user._id,
    email: user.email,
  });

  return { token, user };
};