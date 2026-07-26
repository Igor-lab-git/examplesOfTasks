"use client";
import { useId, useState } from 'react'
import iconLetter from "../../../shared/assets/icons/auth/icon-letter.svg";
import iconPassword from "../../../shared/assets/icons/auth/icon-password.svg";
import { AUTH_PAGES_CONFIG } from "@/shared/constants/navigation";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { setValueLocalStorage } from "@/shared/lib/storage/storage";
import { useLoginMutation } from "@/store/reducers/melodiesStoreApi";
import { setCredentialsActionSlice } from "@/store/reducers/authSlice";
import useInputState from '../lib/useInputState';
import useValidateFieldInput from '../lib/useValidateFieldInput';
import { IErrorLoginResponse } from '@/store/types/auth';
import { API_STATUS_RESPONSE } from '@/shared/constants/apiErrors';
import { BadCredentialsAuthMessage } from '@/features/bad-credentials-auth-message';
import { ButtonAuthForm, InputAuth } from '@/shared';
import style from "./AuthForm.module.scss";

interface IAuthForm {
    isSignUp?: boolean;
};

const AuthForm = ({ isSignUp }: IAuthForm) => {
    const dispatch = useDispatch();
    const router = useRouter();

    const loginId = useId();
    const passwordId = useId();
    const nameId = useId();

    const [isBlurName, setIsBlurName] = useState<boolean>(false);
    const [isBlurLogin, setIsBlurLogin] = useState<boolean>(false);
    const [isBlurPassword, setIsBlurPassword] = useState<boolean>(false);

    const [badCredentialsAuth, setBadCredentialsAuth] = useState<string>("");

    const nameValue = useInputState();
    const loginValue = useInputState();
    const passwordValue = useInputState();
    
    const nameValidateError = useValidateFieldInput(nameValue.inputValue);
    const loginValidateError = useValidateFieldInput(loginValue.inputValue);
    const passwordValidateError = useValidateFieldInput(passwordValue.inputValue);

    const [loginMutation, { isLoading }] = useLoginMutation();

    const buttonName = isSignUp ? AUTH_PAGES_CONFIG.signUp.buttonName : AUTH_PAGES_CONFIG.login.buttonName;

    const getApiErrorMessage = (statusMessage: number): string => {
        return API_STATUS_RESPONSE[statusMessage] || "Unknown error. Try again later.";
    };

     const resetFormOrBadeRequest = () => {
        loginValue.resetInputCredentials();
        passwordValue.resetInputCredentials();
        setBadCredentialsAuth("");
        setIsBlurName(false);
        setIsBlurLogin(false);
        setIsBlurPassword(false);
    };

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (loginValidateError || passwordValidateError) return;
        try {
            const response = await loginMutation({
                login: loginValue.inputValue,
                password: passwordValue.inputValue,
                rememberMe: true
            }).unwrap();

            setValueLocalStorage('accessToken', response.accessToken);
            setValueLocalStorage('refreshToken', response.refreshToken);
            dispatch(setCredentialsActionSlice({
                accessToken: response.accessToken,
                refreshToken: response.refreshToken,
                user: { loginName: loginValue.inputValue }
            }));

            resetFormOrBadeRequest()
            router.push("/");

        } catch (e: any) {
            const errorLoginResponse = e as IErrorLoginResponse;
            console.error(errorLoginResponse.status);
            console.error(errorLoginResponse.data.message);

            if (errorLoginResponse && errorLoginResponse.data.message) {
                setBadCredentialsAuth(getApiErrorMessage(errorLoginResponse.status));
            };
        }
    };

    return (
        <>
            <form
                className={style.form}
                onSubmit={handleLogin}>

                {badCredentialsAuth && (
                    <BadCredentialsAuthMessage
                        onClick={resetFormOrBadeRequest}
                        badRequestMessage={badCredentialsAuth} />
                )}

                {isSignUp && (
                    <InputAuth
                        value={nameValue.inputValue}
                        onChange={(e) => nameValue.setInputCredentials(e.target.value)}
                        id={nameId}
                        typeInput={"text"}
                        labelInput={"Name"}
                        autoComplete={"new-password"}
                        onBlur={() => setIsBlurName(true)}
                        iconLetter={iconLetter}

                        placeholderInput={"Enter Your Name"}
                        validateTextError={nameValidateError}
                        isFieldBlurred={isBlurName}
                        badCredentialsAuth={badCredentialsAuth}
                    />
                )}

                <InputAuth
                    value={loginValue.inputValue}
                    onChange={(e) => loginValue.setInputCredentials(e.target.value)}
                    onBlur={() => setIsBlurLogin(true)}
                    id={loginId}
                    typeInput={"text"}
                    labelInput={"Login"}
                    autoComplete={"new-password"}
                    iconLetter={iconLetter}
                    placeholderInput={"Enter Your Login"}
                    validateTextError={loginValidateError}
                    isFieldBlurred={isBlurLogin}
                    badCredentialsAuth={badCredentialsAuth} />

                <InputAuth
                    value={passwordValue.inputValue}
                    onChange={(e) => passwordValue.setInputCredentials(e.target.value)}
                    onBlur={() => setIsBlurPassword(true)}
                    id={passwordId}
                    typeInput={"password"}
                    labelInput={"Password"}
                    autoComplete={"new-password"}
                    iconLetter={iconPassword}
                    placeholderInput={"Enter Your PassWord"}
                    validateTextError={passwordValidateError}
                    isFieldBlurred={isBlurPassword}
                    badCredentialsAuth={badCredentialsAuth} />

                <ButtonAuthForm
                    typeButton="submit"
                    isLoading={isLoading}
                    buttonName={buttonName} />
            </form>
        </>
    )
};

export default AuthForm;
