"use client"
import Link from 'next/link';
import React from 'react'
import { LoginAction } from '../actions/auth';

const Login = () => {
      return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="card p-4 shadow" style={{ width: '400px' }}>
            <h3 className="text-center mb-4">Login</h3>
            <form action={LoginAction} className='form'> 
            <div className="mb-3">
                <label className="form-label">Email address</label>
                <input name="email" type="email" className="form-control" placeholder="name@example.com" required />
            </div>
            <div className="mb-3">
                <label className="form-label">Password</label>
                <input name="password" type="password" className="form-control" placeholder="••••••••" required />
            </div>
           
            <button type="submit" className="btn btn-primary w-100">Sign In</button>
            </form>
            <p className="mt-3 text-center">
           <Link href={'/signup'}> Don't have an account? </Link>
            </p>
        </div>
        </div>
    );
}

export default Login
