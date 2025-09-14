'use client';
import { setLoggedIn } from "@/store/slices/authSlice";
import { faUser } from "@fortawesome/free-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { CredentialResponse, GoogleLogin } from "@react-oauth/google";
import { useDispatch, useSelector } from "react-redux";

export const Login = () => {
  const isLoggedIn = useSelector((state: any) => state.auth.isLoggedIn);
  const dispatch = useDispatch();

  const onSuccess = (credentialResponse: CredentialResponse) => {
    dispatch(setLoggedIn(true));
    // prepareLogin(credentialResponse.credential)
    //       .then((resp) => console.log('response', resp))
    //       .catch((err) => console.error(err));
  }

  const onError = () => {
    console.error("Login Failed:");
  }  

  return isLoggedIn ? (
    <FontAwesomeIcon icon={faUser} className="text-gray-500 dark:text-gray-400 w-4 h-4" />
  ) : 
  <GoogleLogin onSuccess={onSuccess} onError={onError} />;
}