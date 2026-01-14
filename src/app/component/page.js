
import Link from 'next/link'
import React from 'react'
import { getSession } from '../lib/session'
import { Logout } from '../(auth)/actions/auth'
import Login from '../(auth)/login/page'

const Navigation =async () => {
    const loginSession = await getSession()
    
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
            <div className="container">
                <a className="navbar-brand fw-bold" href="#">ContactPro</a>
                <div className="navbar-nav ms-auto">
                <Link href={"/"} className= "nav-link active">Home</Link>
                <Link href={"/contact"} className= "nav-link active">Contacts</Link>
                {loginSession ? (
                    <button 
                        onClick={Logout} 
                        className="nav-link btn btn-danger text-white ms-2"
                    >
                        Logout
                    </button>
                    ) : (
                    <Link 
                        href="/login" 
                        className="nav-link btn btn-primary text-white ms-2"
                    >
                        Login
                    </Link>
                    )}
                </div>
            </div>
        </nav>
    )
}

export default Navigation
