
export default function Footer() {
  return (
    <footer className="relative w-full bg-slate-50 border-t border-slate-200">

      <div className="w-full max-w-7xl mx-auto px-8 py-14">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-slate-900">
              StoreSpark AI
            </h2>

            <p className="text-sm text-slate-500 leading-7 max-w-sm">
              Create better product content with the power of AI.
              Generate engaging descriptions, SEO-friendly titles,
              and marketing content effortlessly.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-5">
            <h3 className="font-semibold text-slate-900">
              Quick Links
            </h3>

            <a href="#home" className="text-sm text-slate-500 hover:text-emerald-600">Home</a>
            <a href="#features" className="text-sm text-slate-500 hover:text-emerald-600">Features</a>
            <a href="#how-it-works" className="text-sm text-slate-500 hover:text-emerald-600">How It Works</a>
            <a href="#contact" className="text-sm text-slate-500 hover:text-emerald-600">Contact</a>
          </div>

          {/* Our Tools */}
          <div className="flex flex-col gap-5">
            <h3 className="font-semibold text-slate-900">
              Our Tools
            </h3>

            <a href="#features" className="text-sm text-slate-500 hover:text-emerald-600">AI Product Descriptions</a>
            <a href="#features" className="text-sm text-slate-500 hover:text-emerald-600">SEO Title Generator</a>
            <a href="#features" className="text-sm text-slate-500 hover:text-emerald-600">Marketing Content Generator</a>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-14 border-t border-slate-200 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-sm text-slate-500 text-center">
            © {new Date().getFullYear()} StoreSpark AI. All rights reserved.
          </p>

          <p className="text-sm text-slate-500 text-center">
            Powered by AI. Built for better e-commerce.
          </p>

        </div>

      </div>
    </footer>
  );
}
