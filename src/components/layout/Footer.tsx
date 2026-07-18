export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-ivory mt-12">
      <div className="px-5 py-10">
        <img
          src="/bkplogo.jpg"
          alt="BKP Homes Furniture logo"
          className="w-12 h-12 rounded-full object-cover mb-3"
        />
        <h3 className="font-display text-lg font-semibold mb-2">BKP Homes</h3>
        <p className="text-sm text-ivory/70 font-sans mb-8">
          Furniture and interiors for the way you live.
        </p>

        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <h4 className="font-semibold text-xs mb-3 tracking-wide uppercase">Shop</h4>
            <ul className="space-y-2 text-sm text-ivory/70 font-sans">
              <li><a href="#/shop?category=sofa" className="hover:text-ivory transition-smooth">Sofas</a></li>
              <li><a href="#/shop?category=lounge-chair" className="hover:text-ivory transition-smooth">Chairs</a></li>
              <li><a href="#/shop?category=dining-table" className="hover:text-ivory transition-smooth">Tables</a></li>
              <li><a href="#/shop?category=lighting" className="hover:text-ivory transition-smooth">Lighting</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-xs mb-3 tracking-wide uppercase">Services</h4>
            <ul className="space-y-2 text-sm text-ivory/70 font-sans">
              <li><a href="#/design-studio" className="hover:text-ivory transition-smooth">Design Studio</a></li>
              <li><a href="#/room-planner" className="hover:text-ivory transition-smooth">Room Planner</a></li>
              <li><a href="#/inspiration" className="hover:text-ivory transition-smooth">Inspiration</a></li>
              <li><a href="#" className="hover:text-ivory transition-smooth">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-ivory/20 pt-6 text-center text-xs text-ivory/60 font-sans">
          <p>&copy; {currentYear} BKP Homes &amp; Interiors. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
