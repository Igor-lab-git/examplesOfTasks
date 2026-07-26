"use client";
import style from "./BadCredentialsAuthMessage.module.scss";

interface IBadCredentialsAuthMessage {
  onClick: () => void;
  badRequestMessage: string;
};

const BadCredentialsAuthMessage = ({ onClick, badRequestMessage }: IBadCredentialsAuthMessage) => {
  return (
    <div
      className={style.authErrorContainer}
      onClick={onClick}>
      <span
       className={style.authErrorMessage}>
        {badRequestMessage}
      </span>
      <button
        className={`reset-button ${style.authErrorbutton}`}
        type='button'
        title="Try again"
        aria-label="Try again">
        <span></span>
      </button>
    </div>
  )
};

export default BadCredentialsAuthMessage;
