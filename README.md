# Heritage Laundry and Cleaning

A responsive Next.js website for laundry, dry cleaning, garment care, and pickup/delivery services.

## Local development

```bash
bun install
bun run dev
```

Open http://localhost:3000.

## Production checks

```bash
bun run lint
bun run build
bun run start
```

## Deployment

This project can be deployed directly to Vercel or another Next.js-compatible hosting provider. Confirm that all service prices, business hours, contact details, and pickup availability are accurate before publishing.

The pickup request form is currently a client-side demo and does not send messages to a backend or email provider. Connect it to an API, form provider, or WhatsApp endpoint before accepting real customer requests.
