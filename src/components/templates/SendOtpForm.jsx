import {  toast } from "react-toastify";

import { sendOtp } from "services/auth";

import styles from "./SendOtpForm.module.css"

function SendOtpForm({ mobile, setMobile, setStep }) {
  const submitHandler = async (event) => {
    event.preventDefault();

    if (mobile.length !== 11) return;

    const { response, error } = await sendOtp(mobile);
    console.log({response, error})
    if (response) {
      toast.success(response.data.message, {
        position: "top-center",
      });
      setStep(2);
    }

    if (error)
      toast.error(error.response.data.message, {
        position: "top-center",
      });
  };

  return (
    <form onSubmit={submitHandler} className={styles.form}>
      <p>Login Form</p>
      <span>
        To access Marketo's features, please enter your mobile number. A
        verification code will be sent to you via SMS.
      </span>
      <label htmlFor="input">Enter your mobile number.</label>
      <input
        type="text"
        id="input"
        placeholder="Mobile number"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
      />
      <button type="submit">Send Verification Code</button>
      
    </form>
  );
}

export default SendOtpForm;
