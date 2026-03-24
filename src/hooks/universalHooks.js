import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { checkSession } from "../redux/auth/auth.action";

export const UseCheckSession = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkSession());
  }, [dispatch]);
};
