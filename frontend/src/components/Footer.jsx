function Footer() {
  return (
    <footer className="bg-primary text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <img src="/assets/logo.png" alt="Logo" className="h-16" />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
            <p>Email: info@saintanna.org</p>
            <p>Phone: +123 456 7890</p>
            <p>Address: 123 Hospice Lane, City, Country</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-accent">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a href="#" className="hover:text-accent">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              </a>
              <a href="#" className="hover:text-accent">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16.5 3a5.5 5.5 0 015.5 5.5v7a5.5 5.5 0 01-5.5 5.5h-7a5.5 5.5 0 01-5.5-5.5v-7A5.5 5.5 0 019.5 3h7zm0 2h-7a3.5 3.5 0 00-3.5 3.5v7a3.5 3.5 0 003.5 3.5h7a3.5 3.5 0 003.5-3.5v-7A3.5 3.5 0 0016.5 5zm-8 3.5a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1h-6a1 1 0 01-1-1v-6zm7.5 1.5a3 3 0 00-3-3 3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <p className="text-center mt-8">© 2025 Saint Anna Hospice and Community Services</p>
      </div>
    </footer>
  );
}

export default Footer;
