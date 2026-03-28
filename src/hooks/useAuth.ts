"use client";

import { useMutation } from "@tanstack/react-query";
import { signupAPI, loginAPI } from "@/services/auth.service";
import { useDispatch } from "react-redux";
import { setAuth } from "@/store/authSlice";

// export const useSignup = () => {
//   const dispatch = useDispatch();

//   return useMutation({
//     mutationFn: signupAPI,
//     onSuccess: (data) => {
//         localStorage.setItem("token", data.token);
//       dispatch(setAuth(data));
//     },
//   });
// };
// export const useLogin = () => {
//   const dispatch = useDispatch();

//   return useMutation({
//     mutationFn: loginAPI,
//     onSuccess: (data) => {
//       localStorage.setItem("token", data.token);
//       dispatch(setAuth(data));
//     },
//   });
// };


export const useSignup = () => {
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: signupAPI,
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      dispatch(setAuth(data));
    },
  });
};

export const useLogin = () => {
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: loginAPI,
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      dispatch(setAuth(data));
    },
  });
};