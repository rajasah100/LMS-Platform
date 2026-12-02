"use client";

import { createContext, useContext, useEffect, useState } from "react";
import api, { safeStorage } from "../api/client";

const StudentAuthContext = createContext(null);

export const StudentAuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = safeStorage.getItem("sw_student_token", "local");
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .get("/students/me", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setStudent(res.data))
      // Only an invalid/expired token (401) logs the student out — a rate
      // limit, network blip or server error shouldn't throw the session away.
      .catch((err) => {
        if (err.response?.status === 401) safeStorage.removeItem("sw_student_token", "local");
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/students/login", { email, password });
    safeStorage.setItem("sw_student_token", data.token, "local");
    setStudent(data);
    return data;
  };

  const register = async (payload) => {
    const { data } = await api.post("/students/register", payload);
    safeStorage.setItem("sw_student_token", data.token, "local");
    setStudent(data);
    return data;
  };

  const refresh = async () => {
    const { data } = await api.get("/students/me");
    setStudent(data);
  };

  const logout = () => {
    safeStorage.removeItem("sw_student_token", "local");
    setStudent(null);
  };

  return (
    <StudentAuthContext.Provider value={{ student, loading, login, register, logout, refresh }}>
      {children}
    </StudentAuthContext.Provider>
  );
};

export const useStudentAuth = () => useContext(StudentAuthContext);
