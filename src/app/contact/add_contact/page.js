"use client" // Only keep this if you plan to add client-side state later
import { addContactAction } from '@/app/api/contact';
import Link from 'next/link';
import React from 'react'

// 1. REMOVED 'async' from the component definition
const AddContact = () => {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <Link href="/contacts" className="btn btn-link text-decoration-none mb-3 p-0">
            ← Back to List
          </Link>
          <div className="card shadow border-0">
            <div className="card-header bg-white py-3">
              <h4 className="mb-0 fw-bold text-primary">Add New Contact</h4>
            </div>
            <div className="card-body p-4">
              {/* 2. Form action remains the same */}
              <form action={addContactAction}>
                
                {/* 3. FIXED: Changed 'form-control' wrapper to 'mb-3' */}
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    className="form-control" 
                    id="nameInput" 
                    required 
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input 
                    type="email" 
                    name="email" 
                    className="form-control" 
                    id="emailInput" 
                    required 
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Phone Number (Optional)</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    className="form-control" 
                    id="phoneInput" 
                  />
                </div>

                <div className="d-grid gap-2">
                  <button type="submit" className="btn btn-primary">
                    Save Contact
                  </button>
                  <Link href="/contacts" className="btn btn-light">
                    Cancel
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddContact;