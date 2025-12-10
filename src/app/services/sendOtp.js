
const mongoose = require("mongoose");
const Verification = mongoose.model("Verification");

const { getDatewithAddedMinutes } = require("../helper/user");

// const accountSid = process.env.TWILIO_ACCOUNT_SID;
// const authToken = process.env.TWILIO_AUTH_TOKEN;
const otpExpiration = 1440  //in min
const authKey = '26d286694cdb2519'

// async function sendTwilioSms(to, text) {
//   console.log("tooooooooooo=>", to);
//   const client = new twilio(accountSid, authToken);
//   await client.messages
//     .create({
//       body: text,
//       to,
//       from: "SK",
//     })
//     .then((message) => console.log(message.sid));
// }

const sendMessaage = async (number, otp) => {
  console.log(number)
  try {
    // const url = `https://api.authkey.io/request?authkey=${authKey}&mobile=${number}&country_code=91&sms=${sms}sender=AUTHKY`
    const url = `https://api.authkey.io/request?authkey=${authKey}&mobile=${number}&country_code=91&sid=17583&otp=${otp}&company=registration`
    const resp = await fetch(url);
    console.log(resp)
    if (!resp.ok) {
      // Handle non-200 responses
      return { success: false, message: 'Something Wrong' }
    }
    const json = await resp.json();
    console.log(json)
    if (!json.LogID) {
      return { success: false, message: json.Message }
      // return response.badReq(res,{ message: json.message})
    }
    console.log(json)
    return { success: true, message: 'OTP sent' }
  }
  catch (err) {
    console.log(err)
  }

}

module.exports = {
  sendOtp: async (phone) => {
    let ver = await Verification.findOne({ phone });
    let ran_otp = Math.floor(1000 + Math.random() * 9000);
    // let ran_otp = '0000';
    console.log(ver)
    if (!ver) {
      const t = `Your verification code is: ${ran_otp}`;
      console.log(t)
      const ress = await sendMessaage(phone, ran_otp);
      if (ress.success) {
        ver = new Verification({
          phone: phone,
          otp: ran_otp,
          expiration_at: getDatewithAddedMinutes(otpExpiration),
        });
        await ver.save();
        ress.ver = ver
      }
      return ress
    } else {
      if (new Date().getTime() > new Date(ver.expiration_at).getTime()) {
        const ress = await sendMessaage(phone, ran_otp);
        if (ress.success) {
          ver = await Verification.findOneAndUpdate(
            { phone },
            {
              otp: ran_otp,
              verified: false,
              expiration_at: getDatewithAddedMinutes(otpExpiration),
            },
            { upsert: true, new: true }
          );
        }
        ress.ver = ver
        return ress
      } else {

        const ress = await sendMessaage(phone, ran_otp);
        if (ress.success) {
          ver = await Verification.findOneAndUpdate(
            { phone },
            {
              otp: ran_otp,
              verified: false,
              expiration_at: getDatewithAddedMinutes(otpExpiration),
            },
            { upsert: true, new: true }
          );
          ress.ver = ver
        }
        return ress
      }
    }

    // await sendTwilioSms(`91${phone}`, t);
  },
};
