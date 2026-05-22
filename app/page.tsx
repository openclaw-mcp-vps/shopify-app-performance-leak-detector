export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Shopify Performance
        </span>
        <h1 className="text-4xl font-bold text-white mb-5 leading-tight">
          Find the Apps Killing Your<br />
          <span className="text-[#58a6ff]">Store Conversions</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Pinpoint exactly which third-party Shopify apps are slowing your store, costing you sales, and fix them in minutes — not weeks.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Monitoring — $19/mo
        </a>
        <p className="text-[#8b949e] text-xs mt-3">No credit card required for 7-day trial. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
        {[
          { icon: "⚡", title: "Real-Time Monitoring", desc: "Track page load times and Core Web Vitals 24/7 across your entire store." },
          { icon: "🔍", title: "App-Level Breakdown", desc: "See exactly which installed apps add the most load time and script weight." },
          { icon: "💰", title: "Revenue Impact", desc: "Estimate lost conversions and revenue tied to each performance bottleneck." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-3">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] text-sm mb-6">/month per store</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited page scans",
              "App-by-app performance breakdown",
              "Core Web Vitals tracking",
              "Conversion impact estimates",
              "Weekly email reports",
              "Slack & email alerts"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-5">
          {[
            {
              q: "How does it detect which apps are causing slowdowns?",
              a: "We inject a lightweight monitoring script into your store that profiles every third-party script, tracking load time, execution time, and network requests per app."
            },
            {
              q: "Will the monitoring script slow down my store?",
              a: "No. The script is under 2KB, loads asynchronously after your page is interactive, and has zero impact on your Core Web Vitals scores."
            },
            {
              q: "What Shopify plans are supported?",
              a: "All Shopify plans are supported — Basic, Shopify, Advanced, and Plus. You just need to be able to add a script tag to your theme."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-white font-semibold mb-2">{item.q}</p>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Shopify App Performance Leak Detector. All rights reserved.
      </footer>
    </main>
  );
}
