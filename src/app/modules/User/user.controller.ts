import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import httpStatus from "http-status";
import { UserServices } from "./user.service";
import { IFile } from "../../../interfaces/file";

const registerUser = catchAsync(async (req, res) => {
  const files = req.files as {
    photoUrl?: Express.Multer.File[];
  };
  const photoFile = files.photoUrl ? (files.photoUrl[0] as IFile) : undefined;
  const result = await UserServices.createUserIntoDB(req.body, photoFile!);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: `User registered successfully`,
    data: result,
  });
});
export const UserController = {
  registerUser,
};
