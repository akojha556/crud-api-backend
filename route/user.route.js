import express from "express";
import { createUser, fetch, updateUser, deleteUser } from "../controller/user.controller.js";

const route = express.Router();

route.get("/get-all-users", fetch);
route.post("/create-user", createUser);
route.put("/update-user/:id", updateUser);
route.delete("/delete-user/:id", deleteUser);

export default route;