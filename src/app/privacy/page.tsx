import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Clea Solutions",
  description: "How Clea Solutions handles the information you share with us.",
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="container-narrow">
        <div className="eyebrow" style={{ marginBottom: "1.5rem" }}>
          Privacy policy
        </div>
        <h1
          className="display"
          style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", marginBottom: "2.5rem" }}
        >
          Plain-language privacy.
        </h1>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", color: "var(--ink-muted)", lineHeight: 1.7 }}>
          <p>
            This is the same standard we hold our AI systems to: nothing collected that
            isn&rsquo;t needed, nothing shared that wasn&rsquo;t given for that purpose.
            Customer documents for a pilot stay in your tenant. They are not uploaded here.
          </p>
          <div>
            <h2 style={{ fontSize: "1.15rem", color: "var(--ink)", marginBottom: "0.5rem" }}>
              What we collect
            </h2>
            <p>
              The contact form asks for your name, company, email address, an optional
              phone number, and your message.
            </p>
            <p style={{ marginTop: "0.85rem" }}>
              We count visits with Cloudflare Web Analytics. It shows us which pages get
              opened, which site people came from, and their country, browser and type of
              device. Cloudflare says it{" "}
              <a href="https://developers.cloudflare.com/web-analytics/about/" target="_blank" rel="noopener noreferrer" className="btn-link">
                doesn&rsquo;t collect or use visitors&rsquo; personal data
              </a>
              . We don&rsquo;t use advertising pixels.
            </p>
          </div>
          <div>
            <h2 style={{ fontSize: "1.15rem", color: "var(--ink)", marginBottom: "0.5rem" }}>
              What happens to it
            </h2>
            <p>
              This site is hosted on Vercel. Your message is delivered to us by email
              through Resend, an email delivery service, and kept as ordinary business
              correspondence. We use it to reply to you and for nothing else. We never
              sell it, rent it, or share it with anyone.
            </p>
          </div>
          <div>
            <h2 style={{ fontSize: "1.15rem", color: "var(--ink)", marginBottom: "0.5rem" }}>
              Cookies
            </h2>
            <p>
              The contact form does not set a cookie. We do not set a tracking cookie.
              The host may set a cookie required to serve the site.
            </p>
          </div>
          <div>
            <h2 style={{ fontSize: "1.15rem", color: "var(--ink)", marginBottom: "0.5rem" }}>
              Your choices
            </h2>
            <p>
              If you&rsquo;d like your correspondence deleted, email{" "}
              <a href="mailto:contact@clea-solutions.ai">contact@clea-solutions.ai</a> and
              we&rsquo;ll take care of it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
