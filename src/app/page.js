import Image from "next/image";

export default function Home() {
return (
    <div className="bg-light min-vh-100">
      {/* Hero Section */}
      <section className="py-5 text-center container">
        <div className="row py-lg-5">
          <div className="col-lg-7 col-md-8 mx-auto">
            <h1 className="display-3 fw-bold text-dark mb-4">
              Your Network, <span className="text-primary">Organized.</span>
            </h1>
            <p className="lead text-muted mb-5">
              Stop losing phone numbers and emails. ContactPro is the simplest way to manage your 
              business and personal relationships in one secure place.
            </p>
    
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <div className="container px-4 py-5" id="featured-3">
        <h2 className="pb-2 border-bottom fw-bold text-center mb-5">Why Choose ContactPro?</h2>
        <div className="row g-4 py-5 row-cols-1 row-cols-lg-3">
          <div className="feature col text-center">
            <div className="feature-icon d-inline-flex align-items-center justify-content-center fs-2 mb-3">
              🚀
            </div>
            <h3 className="fs-4 fw-bold">Lightning Fast</h3>
            <p>Built with Next.js 15, searching and filtering through thousands of contacts happens in milliseconds.</p>
          </div>
          <div className="feature col text-center">
            <div className="feature-icon d-inline-flex align-items-center justify-content-center fs-2 mb-3">
              🔒
            </div>
            <h3 className="fs-4 fw-bold">Secure Access</h3>
            <p>Your data is protected with secure session management. Only you can access your private directory.</p>
          </div>
          <div className="feature col text-center">
            <div className="feature-icon d-inline-flex align-items-center justify-content-center fs-2 mb-3">
              📱
            </div>
            <h3 className="fs-4 fw-bold">Mobile Ready</h3>
            <p>Fully responsive Bootstrap design. Manage your contacts from your desktop, tablet, or smartphone.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
