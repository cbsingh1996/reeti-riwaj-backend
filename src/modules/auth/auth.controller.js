import * as service from "./auth.service.js";
import { successResponse, errorResponse } from "../../utils/response.js";

export const register = async (req, res) => {
  try {
    const data = await service.register(req.body);

    return successResponse(res, "User registered successfully", data, 201);
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
};

export const login = async (req, res) => {
  try {
    const data = await service.login(req.body);

    return successResponse(res, "Login successful", data);
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
};