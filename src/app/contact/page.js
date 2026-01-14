"use server"
import React from 'react'
import { deleteContact, getAllContacts } from '../api/contact'
import Link from 'next/link'

const Contact =async () => {
    const contacts = await getAllContacts()

  return (
    
<div className="container mt-5">
    <div className='pull-right'>
    <Link href="/contact/add_contact" className='btn btn-primary' >Add new contact</Link>
    </div>
  <div className="card shadow-sm border-0">
    <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
      <h5 className="mb-0 fw-bold">Contact Directory</h5>
      <span className="badge bg-primary rounded-pill">Total: {contacts.length}</span>
    </div>
    <div className="card-body p-0">
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th className="ps-4" style={{ width: '30%' }}>Name</th>
              <th style={{ width: '25%' }}>Email</th>
              <th style={{ width: '20%' }}>Phone</th>
              <th className="text-end pe-4" style={{ width: '25%' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr key={contact.id}>
                <td className="ps-4">
                  <div className="d-flex align-items-center">
                    {/* Circle Avatar with Initial */}
                    <div 
                      className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3" 
                      style={{ width: '40px', height: '40px', fontSize: '1.1rem' }}
                    >
                      {contact.name}
                    </div>
                    <div>
                      <div className="fw-bold">{contact.name}</div>
                    </div>
                  </div>
                </td>
                <td className="text-secondary">{contact.email}</td>
                <td className="text-secondary">{contact.phone}</td>
                <td className="text-end pe-4">
                  <div className="btn-group " role="group" style={{ display: 'flex', justifyContent: 'space-evenly' }}>
                    <Link href={`/contact/${contact.id}`} className='btn btn-success'>View</Link>
                    <Link href={`/contact/update_contact/${contact.id}`} className='btn btn-primary'>Edit</Link>
                    <form action = {deleteContact}> 
                        <input type = "hidden" name ="id" value={contact.id}></input>
                        <button className="btn btn-danger px-4" type="submit" >Delete</button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>
  )
}

export default Contact
