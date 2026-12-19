import React from "react";

import { toast } from "react-toastify";

import { checkOtp } from "../../services/auth";

function CheckOtpForm({ code, setCode, setStep, mobile }) {
  const submitHandler = async (event) => {
    event.preventDefault();
    const response = await checkOtp(code, mobile);
    const {
      response: { data },
    } = response;

    console.log({ code, mobile, response });

    if (response) {
      toast.success(data.message);
    }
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
