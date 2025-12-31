import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import httpStatus from "http-status";
import { UserServices } from "./user.service";
 
const registerUser = catchAsync(async (req, res) => {
    const result = await UserServices.createUserIntoDB(req.body);
    console.log(result)
    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: `User registered successfully`,
        data: result,
    });
})
export const UserController = {
    registerUser
}