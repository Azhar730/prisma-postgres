import ApiError from "../../../errors/ApiError";
import httpStatus from "http-status";
import bcrypt from "bcrypt";
import { prisma } from "../../../shared/prisma";
import { User, UserRole } from "@prisma/client";
import { fileUploader } from "../../../helpers/fileUploader";
import { IFile } from "../../../interfaces/file";

const createUserIntoDB = async (payload: User,photoUrl:IFile) => {
    if (photoUrl) {
    const uploadPhoto = await fileUploader.uploadToCloudinary(photoUrl);
    payload.photoUrl = uploadPhoto?.secure_url ?? "";
  }

    const user = await prisma.user.findUnique({
        where: {
            email: payload?.email,
        },
    })
    if (user) {
        throw new ApiError(httpStatus.CONFLICT, "User already exists");
    }
    payload.role = UserRole.USER
    const hashedPassword: string = await bcrypt.hash(payload.password, 12);
    payload.password = hashedPassword;
    const result = await prisma?.user.create({
        data: payload,
    });
    return result;
}
 
export const UserServices = {
    createUserIntoDB
}