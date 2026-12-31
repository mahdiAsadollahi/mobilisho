import connectToDB from "@/configs/db";
import UserModel from "@/models/User";
import OTPModel from "@/models/OTP";
import {
  hashPassword,
  verifyAuthCode,
  validatePhone,
  validatePassword,
  validateUsername,
  generateAccessToken,
  generateRefreshToken,
} from "@/utils/auth";

const MAX_OTP_ATTEMPTS = 5;

export async function POST(req) {
  try {
    const { username, phone, verificationCode, password } = await req.json();

    if (!validatePhone(phone)) {
      return Response.json(
        { success: false, message: "شماره موبایل معتبر نیست" },
        { status: 400 }
      );
    }

    if (!validateUsername(username)) {
      return Response.json(
        { success: false, message: "نام کاربری معتبر نیست" },
        { status: 400 }
      );
    }

    if (!validatePassword(password)) {
      return Response.json(
        {
          success: false,
          message:
            "رمز عبور باید حداقل ۸ کاراکتر و شامل حروف بزرگ، کوچک، عدد و کاراکتر ویژه باشد",
        },
        { status: 400 }
      );
    }

    if (!verificationCode || !/^\d{5}$/.test(String(verificationCode))) {
      return Response.json(
        { success: false, message: "کد تأیید معتبر نیست" },
        { status: 400 }
      );
    }

    await connectToDB();

    const existingUser = await UserModel.findOne({
      $or: [{ phone }, { username: username.toLowerCase() }],
    });

    if (existingUser) {
      const message =
        existingUser.phone === phone
          ? "این شماره موبایل قبلاً ثبت شده است"
          : "این نام کاربری قبلاً استفاده شده است";

      return Response.json({ success: false, message }, { status: 409 });
    }

    const otp = await OTPModel.findOne({
      phone,
      purpose: "REGISTER",
    }).select("+codeHash");

    if (!otp) {
      return Response.json(
        {
          success: false,
          message: "کد تأیید یافت نشد. لطفاً دوباره درخواست دهید",
        },
        { status: 404 }
      );
    }

    if (otp.verifiedAt) {
      return Response.json(
        { success: false, message: "این کد قبلاً استفاده شده است" },
        { status: 400 }
      );
    }

    if (otp.expiresAt.getTime() < Date.now()) {
      return Response.json(
        { success: false, message: "کد تأیید منقضی شده است" },
        { status: 400 }
      );
    }

    if (otp.attempts >= MAX_OTP_ATTEMPTS) {
      return Response.json(
        { success: false, message: "تعداد تلاش‌های مجاز به پایان رسیده است" },
        { status: 429 }
      );
    }

    const isCodeValid = await verifyAuthCode(
      String(verificationCode),
      otp.codeHash
    );

    if (!isCodeValid) {
      await OTPModel.updateOne({ _id: otp._id }, { $inc: { attempts: 1 } });

      return Response.json(
        { success: false, message: "کد تأیید اشتباه است" },
        { status: 400 }
      );
    }

    const hashedPassword = await hashPassword(password);

    const usersCount = await UserModel.countDocuments();

    const role = usersCount === 0 ? "ADMIN" : "USER";

    const payload = {
      id: null,
      role,
    };

    const accessToken = generateAccessToken({
      id: "pending",
      role,
    });
    const refreshToken = generateRefreshToken({
      id: "pending",
      role,
    });

    const user = await UserModel.create({
      username: username.toLowerCase().trim(),
      phone: phone.trim(),
      password: hashedPassword,
      role,
      refreshTokens: [refreshToken],
    });

    await OTPModel.updateOne(
      { _id: otp._id },
      { $set: { verifiedAt: new Date() } }
    );

    const finalAccessToken = generateAccessToken({
      id: user._id.toString(),
      role: user.role,
    });

    const finalRefreshToken = generateRefreshToken({
      id: user._id.toString(),
      role: user.role,
    });

    await UserModel.updateOne(
      { _id: user._id },
      { $set: { refreshTokens: [finalRefreshToken] } }
    );

    return Response.json(
      {
        success: true,
        message: "ثبت‌نام با موفقیت انجام شد",
        user: {
          id: user._id,
          username: user.username,
          phone: user.phone,
          role: user.role,
        },
        accessToken: finalAccessToken,
      },
      {
        status: 201,
        headers: {
          "Set-Cookie": `refreshToken=${finalRefreshToken}; HttpOnly; Path=/; Max-Age=${
            7 * 24 * 60 * 60
          }; SameSite=Lax${
            process.env.NODE_ENV === "production" ? "; Secure" : ""
          }`,
        },
      }
    );
  } catch (err) {
    console.error("Signup error:", err);

    if (err?.code === 11000) {
      return Response.json(
        { success: false, message: "اطلاعات وارد شده قبلاً ثبت شده است" },
        { status: 409 }
      );
    }

    return Response.json(
      { success: false, message: "خطا در ثبت‌نام" },
      { status: 500 }
    );
  }
}
