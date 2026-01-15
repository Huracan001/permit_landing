'use client'

export default function Footer() {
  return (
    <footer className="py-16 px-6 lg:px-8 border-t border-white/10 bg-dark-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="text-2xl font-bold gradient-text">PermitIQX</div>
            <p className="text-white/60 text-sm">
              Construction Opportunity Intelligence Platform
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-semibold mb-4">Products</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition">Platform</a></li>
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition">API</a></li>
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition">Analytics</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-white/60 hover:text-white text-sm transition">About</a></li>
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition">Blog</a></li>
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition">Careers</a></li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-white font-semibold mb-4">Socials</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition">Twitter</a></li>
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition">Discord</a></li>
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition">Telegram</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} PermitIQX. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 hover:text-white/60 text-sm transition">Privacy</a>
            <a href="#" className="text-white/40 hover:text-white/60 text-sm transition">Terms</a>
            <a href="#" className="text-white/40 hover:text-white/60 text-sm transition">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
