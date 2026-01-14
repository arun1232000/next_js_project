"use server"
import axios from "axios"
import { getSession } from "../lib/session"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

const API_URL = "http://localhost:3001"


export const getAllContacts =async () => {
    const userSession = await getSession()
  const response = await axios.get(`${API_URL}/contacts`,{
      userId : userSession?.id
  })
  return response.data;;
}

export const ViewContact = async (id) =>{
    const userSession = await getSession()
    const response = await axios.get(`${API_URL}/contacts`,{
       params:{
          id :parseInt(id, 10)
       } 
    })
    return response.data;
}

export const deleteContact = async(formData) => {
    const id = formData.get("id")
  try{
    const response = await axios.delete(`${API_URL}/contacts/${id}`,{
            params:{
                id : parseInt(id,10)
            }
        })
  }
  catch(error){
    throw new error;
  }
        
}

export const addContactAction = async(formData) =>{
    const userSession = await getSession()
    const response = await axios.post(`${API_URL}/contacts`,{
     name : formData.get("name"),
     email : formData.get("email"),
     userId : userSession?.id,
     phone : formData.get("phone")
    })
        
    return response.data
   
    
}

export const updateContactAction = async(formData) =>{
    const id = formData.get("id")
    const name = formData.get("name")
    const phone = formData.get("phone")
    const email = formData.get("email")
    const userSession = await getSession()
        const response = await axios.put(`${API_URL}/contacts/${id}`,{
        id : id,
        name : name,
        email : email,
        userId : userSession?.id,
        phone : phone
    })
   revalidatePath('/contact');
    redirect('/contact');
}





