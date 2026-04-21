import { Request, Response, NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';

export const errorHandlerMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error('Error:', err);

  const customError = {
    statusCode: err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR,
    msg: err.message || 'Có lỗi xảy ra từ máy chủ, vui lòng thử lại sau',
  };

  // Handle Prisma errors
  if (err.code === 'P2002') {
    customError.msg = `Dữ liệu không được trùng lặp cho trường: ${err.meta?.target || 'unknown'}`;
    customError.statusCode = StatusCodes.BAD_REQUEST;
  }

  return res.status(customError.statusCode).json({ msg: customError.msg });
};
