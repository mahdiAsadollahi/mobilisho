import connectToDB from "@/configs/db";
import { generateAuthCode, hashAuthCode, validatePhone } from "@/utils/auth";
import UserModel from "@/models/User";
import OTP from "@/models/OTP"


export async function POST(req) {
  try {
    const { phone, purpose = "REGISTER" } = await req.json();

    const OTP_EXPIRES_IN = 120;
    const OTP_RESEND_SECONDS = 60;

    if (!validatePhone(phone)) {
      return Response.json(
        {
          success: false,
          message: "شماره موبایل معتبر نیست",
        },
        { status: 400 }
      );
    }

    if (!["REGISTER", "LOGIN", "RESET_PASSWORD"].includes(purpose)) {
      return Response.json(
        {
          success: false,
          message: "نوع درخواست معتبر نیست",
        },
        { status: 400 }
      );
    }

    await connectToDB();

    const user = await UserModel.findOne({ phone });

    if (purpose === "REGISTER" && user) {
      return Response.json(
        {
          success: false,
          message: "این شماره موبایل قبلاً ثبت شده است",
        },
        { status: 409 }
      );
    }

    if (purpose !== "REGISTER" && !user) {
      return Response.json(
        {
          success: false,
          message: "کاربری با این شماره یافت نشد",
        },
        { status: 404 }
      );
    }

    const existingOTP = await OTP.findOne({ phone, purpose });

    if (existingOTP) {
      const elapsed = Math.floor(
        (Date.now() - existingOTP.updatedAt.getTime()) / 1000
      );

      if (elapsed < OTP_RESEND_SECONDS) {
        return Response.json(
          {
            success: false,
            message: "لطفاً برای دریافت مجدد کد صبر کنید",
            retryAfter: OTP_RESEND_SECONDS - elapsed,
          },
          { status: 429 }
        );
      }
    }

    const code = generateAuthCode();

    const codeHash = await hashAuthCode(code);

    await OTP.findOneAndUpdate(
      { phone, purpose },
      {
        $set: {
          codeHash,
          expiresAt: new Date(Date.now() + OTP_EXPIRES_IN * 1000),
          attempts: 0,
          verifiedAt: null,
        },
      },
      {
        upsert: true,
        new: true,
        runValidators: true,
      }
    );

    console.log("================================");
    console.log("Phone:", phone);
    console.log("Purpose:", purpose);
    console.log("OTP Code:", code);
    console.log("================================");

    return Response.json(
      {
        success: true,
        message: "کد تأیید ایجاد شد",
        expiresIn: OTP_EXPIRES_IN,
        resendAfter: OTP_RESEND_SECONDS,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Send code error:", err);
    return Response.json(
      {
        message: "خطا در ارسال کد تایید",
      },
      { status: 500 }
    );
  }
}
