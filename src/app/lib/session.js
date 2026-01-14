"use server"
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import React from 'react'

export const setSession =async (user) => {
  (await cookies()).set("session", JSON.stringify(user),{
    httpOnly:true,
    secure:process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 *7,
    path:"/",
  });
}


export const getSession = async() => {
  const session = ((await cookies()).get("session"))
  if(!session) return null;
  const user = JSON.stringify(session)
  return user; 
}


export const deleteSession = async() => {
  const cookieStore = await cookies();
  cookieStore.delete("session");
  redirect("/login");
}






