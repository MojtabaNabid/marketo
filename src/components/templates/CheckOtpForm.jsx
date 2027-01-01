import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


import { checkOtp } from "services/auth";
import { getProfile } from "services/user";
import { setCookie } from "utils/cookie";

import styles from "./CheckOtpForm.module.css"

function CheckOtpForm({ code, setCode, setStep, mobile }) {
  const navigate = useNavigate();
  const { refetch } = useQuery({ queryKey: ["profile"], queryFn: getProfile });

  const submitHandler = async (event) => {
    event.preventDefault();

    if (code.length !== 5) return;

    const { response, error } = await checkOtp(mobile, code);

    // const {
    //   response: { data },
    // } = response;

    // console.log({ code, mobile, response });

    if (response) {
      toast.success(response?.data?.message, {
        position: "top-center",
      });
      setCookie(response.data);
      navigate("/");
      refetch();
    }
    if (error)
      toast.error(error?.response?.data?.message ?? error.message, {
        position: "top-center",
      });
  };
  return (
    <form onSubmit={submitHandler} className={styles.form}>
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
      <button onClick={() => setStep(1)} className={styles.backButton}>Change Mobile Number</button>
    </form>
  );
}

export default CheckOtpForm;
