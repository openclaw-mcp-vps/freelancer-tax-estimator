export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Freelancer Fintech
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Real-time quarterly tax estimates<br />
          <span className="text-[#58a6ff]">for freelancers</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Connect your bank accounts, let us categorize your transactions, and get accurate quarterly tax estimates with automatic IRS deadline reminders — so you never get caught off guard.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start Free Trial — $29/mo
          </a>
          <a
            href="#faq"
            className="inline-block border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-medium px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required for trial. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-10">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-2xl font-bold text-[#58a6ff] mb-1">Plaid</div>
            <div className="text-sm text-[#8b949e]">Secure bank connection &amp; auto transaction categorization</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#58a6ff] mb-1">IRS-Aligned</div>
            <div className="text-sm text-[#8b949e]">Calculations follow current IRS self-employment guidelines</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#58a6ff] mb-1">Reminders</div>
            <div className="text-sm text-[#8b949e]">Automated alerts before every quarterly deadline</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-4xl mx-auto px-6 py-20 flex flex-col items-center">
        <h2 className="text-3xl font-bold text-white mb-3 text-center">Simple, transparent pricing</h2>
        <p className="text-[#8b949e] mb-12 text-center">One plan. Everything included.</p>
        <div className="w-full max-w-sm bg-[#161b22] border border-[#30363d] rounded-2xl p-8 flex flex-col items-center shadow-xl">
          <span className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-4">Pro Plan</span>
          <div className="flex items-end gap-1 mb-2">
            <span className="text-5xl font-extrabold text-white">$29</span>
            <span className="text-[#8b949e] mb-2">/mo</span>
          </div>
          <p className="text-sm text-[#8b949e] mb-8 text-center">Everything you need to stay on top of quarterly taxes</p>
          <ul className="w-full space-y-3 mb-8 text-sm">
            {[
              "Plaid bank account integration",
              "Automatic transaction categorization",
              "Quarterly tax estimates (IRS guidelines)",
              "Deadline reminders via email & SMS",
              "Accountant collaboration access",
              "Encrypted financial data storage"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="w-full text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white mb-10 text-center">Frequently asked questions</h2>
        <div className="space-y-6">
          <div className="border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the bank connection work?</h3>
            <p className="text-[#8b949e] text-sm">We use Plaid, the industry-standard bank integration layer trusted by thousands of apps. Your credentials are never stored — Plaid handles authentication securely and passes read-only transaction data to us.</p>
          </div>
          <div className="border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How accurate are the tax estimates?</h3>
            <p className="text-[#8b949e] text-sm">Our calculations follow current IRS self-employment tax rules including SE tax, income tax brackets, and the QBI deduction. We update our models whenever IRS guidelines change, so your estimates stay current.</p>
          </div>
          <div className="border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can my accountant access my data?</h3>
            <p className="text-[#8b949e] text-sm">Yes. The Pro plan includes role-based accountant collaboration. You can invite your CPA with read-only or full access, and they can review your categorized transactions and tax estimates directly in the dashboard.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-8 text-center text-sm text-[#8b949e]">
        <p>&copy; {new Date().getFullYear()} FreelanceTax. All rights reserved.</p>
      </footer>
    </main>
  );
}
