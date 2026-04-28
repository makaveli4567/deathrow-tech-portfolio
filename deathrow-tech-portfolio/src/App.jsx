import './App.css'

const capabilitySections = [
  {
    title: 'Commerce & Access Control',
    description:
      'Handle payments, verify completion, and grant time-bound access to purchased files without exposing unencrypted content.',
    points: [
      'Integrate with Stripe, Lemon Squeezy, or Telegram Payments for digital goods.',
      'Generate signed receipts or payment intents that the bot can validate before delivery.',
      'Issue per-purchase download tokens that expire after a single successful request.'
    ]
  },
  {
    title: 'Encryption Pipeline',
    description:
      'Keep source files encrypted at rest and only decrypt on a secure backend when fulfilling verified orders.',
    points: [
      'Use strong symmetric encryption (AES-256-GCM) with per-file keys stored in a hardware security module or vault.',
      'Separate encryption keys from application servers; fetch short-lived decryption keys when needed.',
      'Log every decrypt/download event with user, timestamp, and fingerprint to detect abuse.'
    ]
  },
  {
    title: 'Customer Experience',
    description:
      'Guide buyers through browsing, paying, and retrieving files entirely inside Telegram while keeping messaging conversational.',
    points: [
      'Offer inline menus for catalogue navigation, preview snippets, and pricing.',
      'Provide localized messages, receipts, and reminders with a consistent brand voice.',
      'Allow optional email delivery or web download portal for redundancy.'
    ]
  }
]

const workflow = [
  {
    title: 'Order placement & verification',
    body:
      'The customer picks a file, completes the payment, and shares the payment identifier with the bot.',
    notes: [
      'Use deep links or inline buttons to pass product IDs into your payment provider.',
      'Validate webhook signatures before trusting payment confirmations.',
      'Persist successful orders with a unique claim token tied to the buyer and file.'
    ]
  },
  {
    title: 'Secure fulfillment',
    body:
      'Once the order is confirmed, the backend requests a temporary decryption key, streams the decrypted bytes, and immediately re-encrypts for transit.',
    notes: [
      'Perform decryption in memory on a locked-down worker or serverless function.',
      'Send the customer an expiring download link hosted behind signed URLs (e.g., AWS S3 + CloudFront).',
      'Optionally provide an encrypted ZIP plus a one-time password delivered through a separate channel.'
    ]
  },
  {
    title: 'Post-delivery hardening',
    body:
      'Mitigate reselling and leakage by watermarking, auditing usage, and rotating credentials regularly.',
    notes: [
      'Inject invisible watermarks or customer IDs into documents prior to encryption.',
      'Throttle download attempts and revoke tokens after a maximum number of uses.',
      'Rotate bot tokens, API keys, and encryption keys on a scheduled cadence.'
    ]
  }
]

const implementationTips = [
  {
    heading: 'Bot & backend stack',
    bullets: [
      'Telegram Bot API wrapper (grammY, Telegraf, or aiogram) running on Node.js, Deno, or Python.',
      'Webhook endpoint behind HTTPS (Fastify, Express, or FastAPI) with retry-safe handlers.',
      'Background jobs or serverless workers for encryption and file delivery tasks.'
    ]
  },
  {
    heading: 'Secrets & infrastructure',
    bullets: [
      'Secrets manager (HashiCorp Vault, AWS KMS, or GCP Secret Manager) for bot token and encryption keys.',
      'Object storage (S3, Backblaze, or Cloudflare R2) with default server-side encryption and signed URLs.',
      'Monitoring stack (Grafana, Prometheus, or hosted alternatives) for payment, bot, and delivery metrics.'
    ]
  },
  {
    heading: 'Compliance & trust',
    bullets: [
      'Provide clear terms of service, refund policy, and customer support contact within the bot.',
      'Respect regional payment regulations (e.g., PSD2 strong customer authentication in the EU).',
      'Store only necessary customer data and purge expired records per your privacy policy.'
    ]
  }
]

function App() {
  return (
    <div className="page">
      <header className="page-header">
        <p className="eyebrow">Solution blueprint</p>
        <h1>Sell encrypted files securely with a Telegram bot</h1>
        <p className="intro">
          Yes—by combining Telegram&apos;s conversational interface with a hardened backend, you can sell
          encrypted digital goods safely. The outline below highlights the capabilities, workflow, and
          infrastructure required to keep your content protected while offering a smooth purchase
          experience.
        </p>
        <div className="pill-list">
          <span className="pill">Telegram Bot API</span>
          <span className="pill">End-to-end encryption</span>
          <span className="pill">Payment verification</span>
          <span className="pill">Secure delivery</span>
        </div>
      </header>

      <section className="section">
        <h2>What the bot needs to do</h2>
        <div className="card-grid">
          {capabilitySections.map((section) => (
            <article key={section.title} className="card">
              <h3>{section.title}</h3>
              <p>{section.description}</p>
              <ul>
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Encrypted delivery workflow</h2>
        <ol className="workflow">
          {workflow.map((step) => (
            <li key={step.title}>
              <div className="workflow-step">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <ul>
                  {step.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2>Implementation checklist</h2>
        <div className="card-grid compact">
          {implementationTips.map((tip) => (
            <article key={tip.heading} className="card">
              <h3>{tip.heading}</h3>
              <ul>
                {tip.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section callout">
        <h2>Launch confidently</h2>
        <p>
          Start with a private beta to validate pricing and delivery performance, then automate
          onboarding and customer support. Regular penetration testing, strict key management, and
          real-time monitoring will keep both your revenue stream and customers&apos; files safe.
        </p>
      </section>
    </div>
  )
}

export default App
