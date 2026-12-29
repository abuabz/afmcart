import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms and conditions | ${site.fullName}`,
};

const sections = [
  {
    title: "1. Acceptance of these terms",
    paragraphs: [
      "These Terms and Conditions apply to your use of the Avera Fashion Store website. By browsing the site or placing an order, you agree to these terms. If you do not agree, please do not use the site.",
    ],
  },
  {
    title: "2. Products, prices, and availability",
    paragraphs: [
      "We aim to keep product descriptions, photographs, prices, and stock information accurate. Colours and appearance may vary by screen. Products are subject to availability, and we may correct an error or update a listing before accepting an order.",
      "Prices are shown in Indian rupees. Delivery charges, when applicable, are shown in the order total before you place the order.",
    ],
  },
  {
    title: "3. Orders and payment",
    paragraphs: [
      "When you submit checkout, we save an order request and show an order number. We may contact you to confirm availability, delivery details, or other information. An order is accepted when Avera Fashion Store confirms it.",
      "Online payment availability and payment instructions will be shown at checkout when offered. Do not send payment details through public messages. WhatsApp follow-up, if enabled, is optional and does not replace the saved order record.",
    ],
  },
  {
    title: "4. Delivery and order tracking",
    paragraphs: [
      "Please provide a complete delivery address, reachable mobile number, and correct pincode. Pincode lookup helps fill in a postal area; please review the suggested town, district, and state before submitting.",
      "You can look up an order using the mobile number and pincode supplied at checkout. Delivery estimates are approximate and may be affected by courier or other circumstances outside our control.",
    ],
  },
  {
    title: "5. Cancellations, returns, and issues",
    paragraphs: [
      "For a cancellation, return, refund, damaged item, or incorrect order, contact us as soon as possible with your order number. Requests are handled under applicable law and any product-specific terms communicated by Avera Fashion Store.",
    ],
  },
  {
    title: "6. Intellectual property",
    paragraphs: [
      "Unless content is supplied by you or otherwise identified, Avera Fashion Store and its licensors own the website’s text, branding, graphics, and other materials. You may view and use the site for personal shopping. You may not republish, sell, sublicense, or commercially reuse site materials without written permission.",
    ],
  },
  {
    title: "7. Acceptable use",
    paragraphs: [
      "Do not use the site unlawfully, interfere with its operation, submit false order details, scrape or harvest site data, upload malicious content, or attempt to access systems or accounts without authorization.",
    ],
  },
  {
    title: "8. Website availability and liability",
    paragraphs: [
      "We may update, suspend, or discontinue parts of the site to maintain or improve the service. To the extent allowed by applicable law, Avera Fashion Store is not liable for indirect or consequential loss arising from site use. Nothing in these terms limits rights or remedies that cannot legally be excluded.",
    ],
  },
  {
    title: "9. Governing law",
    paragraphs: [
      "These terms are governed by the laws of India. Subject to applicable law, courts of competent jurisdiction in Kerala, including Malappuram, may hear disputes relating to these terms or the site.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and conditions"
      updated="December 29, 2026"
      intro={`These terms explain the basic rules for using this website and placing an order with ${site.fullName}.`}
      sections={sections}
      contactNote="Questions about these terms? Contact us:"
    >
      For details about information used to process orders and tracking requests, read our <Link href="/privacy">Privacy Policy</Link>.
    </LegalPage>
  );
}
