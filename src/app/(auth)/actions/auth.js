
"use server"
import { deleteSession, setSession } from '@/app/lib/session'
import axios from 'axios'
import { redirect } from 'next/navigation'


import React from 'react'

const API_URL = "http://localhost:3001"
export const LoginAction = async (formData) => {
    let loginSuccessful = false;

    try {
        const email = formData.get("email");
        const password = formData.get("password");
        const response = await axios.get(`${API_URL}/users`, {
            params: {email,password}
        });

        if (response.data && response.data.length > 0) {
            await setSession(response.data)
            loginSuccessful = true;
        } else { 
            throw new Error("Invalid credentials");
        }

    } catch (error) {
        if (error.message === "NEXT_REDIRECT") throw error;
        console.error("Login Error:", error.message);
        throw new Error("Login failed. Please check your connection or credentials.");
    }

    if (loginSuccessful) {
        redirect("/contact");
    }
}

export const Logout = async() => {
  await deleteSession();

}





