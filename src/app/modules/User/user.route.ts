import { Router } from "express";
import { UserController } from "./user.controller";
import { fileUploader } from "../../../helpers/fileUploader";
import textToJSONParser from "../../middlewares/textToJsonParser";

const router = Router();

router.post(
  "/register",
  fileUploader.upload.fields([{ name: "photoUrl", maxCount: 1 }]),
  textToJSONParser,
  UserController.registerUser,
);

export const UserRoutes = router;
