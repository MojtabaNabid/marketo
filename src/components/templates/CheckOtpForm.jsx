import React from "react";

import { toast } from "react-toastify";

import { checkOtp } from "../../services/auth";
import { setCookie } from "../../utils/cookie";

function CheckOtpForm({ code, setCode, setStep, mobile }) {
  const submitHandler = async (event) => {
    event.preventDefault();

    if (code.length !== 5) return;

    const { response, error } = await checkOtp(mobile, code);

    // const {
    //   response: { data },
    // } = response;

    console.log({ code, mobile, response });

    if (response) {
      toast.success(response.data.message, {
        position: "top-center",
      });
      setCookie(response.data);
    }
    if (error)
      toast.error(error.response.data.message, {
        position: "top-center",
      });
  };
  return (
    <form onSubmit={submitHandler}>
      <p>Verify Your Mobile Number</p>
      <span>
        Enter the verification code sent to your mobile number {mobile} via SMS.
      </span>
      <label htmlFor="input">Enter the verification code.</label>
      <input
        type="text"
        id="input"
        value={code}
        placeholder="Verification code"
        onChange={(e) => setCode(e.target.value)}
      />
      <button type="submit">Enter</button>
      <button onClick={() => setStep(1)}>Change Mobile Number</button>
    </form>
  );
}

export default CheckOtpForm;
