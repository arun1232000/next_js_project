"use server"
import { deleteContact, ViewContact } from '@/app/api/contact';

import Link from 'next/link';
import React from 'react'

 async function Page({ params }) {
    const {id} = await params;
    console.log(id)
    const contacts = await ViewContact(id); 
  
return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8 col-lg-6">
                    {/* Back Button */}
                    <Link href="/contact" className="btn btn-link text-decoration-none mb-3 p-0">
                        ← Back to Directory
                    </Link>
        {contacts.map((contact)=>(
                        <div key={contact.id} className="card shadow border-0 overflow-hidden">
                        {/* Profile Header (Color strip) */}
                        <div className="bg-primary" style={{ height: '100px' }}></div>
                        
                        <div className="card-body pt-0 text-center">
                            {/* Large Avatar */}
                            <div 
                                className="rounded-circle bg-white border border-4 border-white shadow-sm d-flex align-items-center justify-content-center mx-auto" 
                                style={{ width: '120px', height: '120px', marginTop: '-60px', fontSize: '3rem' }}
                            >
                                <div className="rounded-circle bg-primary text-white w-100 h-100 d-flex align-items-center justify-content-center">
                                    {contact.name}
                                </div>
                            </div>

                            <h2 className="mt-3 fw-bold">{contact.name}</h2>
                            <p className="text-muted mb-4">Contact Personal Profile</p>

                            <hr />

                            {/* Contact Info List */}
                            <div className="text-start px-3">
                                <div className="mb-3">
                                    <label className="small text-uppercase text-muted fw-bold">Email Address</label>
                                    <p className="fs-5">{contact.email}</p>
                                </div>
                                
                                <div className="mb-3">
                                    <label className="small text-uppercase text-muted fw-bold">Phone Number</label>
                                    <p className="fs-5">{contact.phone || '(No phone provided)'}</p>
                                </div>

                                <div className="mb-3">
                                    <label className="small text-uppercase text-muted fw-bold">User Association</label>
                                    <p className="text-secondary">Linked to User ID: {contact.userId}</p>
                                </div>
                            </div>

                            <hr />

                            {/* Action Buttons */}
                            <div className="d-flex gap-2 justify-content-center py-3">
                                <Link href={`/contact/update_contact/${contact.id}`} className="btn btn-primary px-4">
                                    Edit Contact
                                </Link>
                                <form action = {deleteContact}> 
                                    <input type = "hidden" name ="id" value={contact.id}></input>
                                    <button className="btn btn-danger px-4" type="submit" >Delete</button>
                                </form>
                            </div>
                        </div>
                    </div>
        ))}
                </div>
            </div>
        </div>
    );

}
export default Page;
