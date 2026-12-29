import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy policy | ${site.fullName}`,
};

const sections = [
  {
    title: "1. Information we collect",
    paragraphs: [
      "When you place an order, we collect the details needed to process and deliver it, such as your name, mobile number, email if provided, delivery address, pincode, and the products and quantities ordered.",
      "If you contact us through the contact form, your submitted message and the contact details you choose to provide are passed to WhatsApp to open a conversation with our store. If you subscribe to updates, we keep the email address you enter. Guest order tracking uses the mobile number and pincode entered on the tracking page.",
    ],
  },
  {
    title: "2. How we use information",
    paragraphs: [
      "We use order and contact information to receive and manage orders, arrange delivery, respond to questions, provide order status, prevent misuse, and meet legal or accounting obligations.",
      "The store may use your pincode to look up the associated postal area so you can complete your delivery address. The lookup is performed through a postal-code service and does not send your name, phone number, or order details.",
    ],
  },
  {
    title: "3. Sharing information",
    paragraphs: [
      "We do not sell your personal information. We share only what is needed with service providers that support the store, such as hosting, database, delivery, and postal lookup providers, or when required by law.",
      "If you choose a WhatsApp contact or follow-up option, the information included in that action is shared with WhatsApp under its own privacy terms.",
    ],
  },
  {
    title: "4. Browser storage and cookies",
    paragraphs: [
      "The shopping cart and your saved items are kept in your browser so they remain available as you navigate the store. Essential cookies may be used for administrative sign-in and site operation. Clearing browser storage or cookies may remove saved cart contents and saved items, or sign you out.",
    ],
  },
  {
    title: "5. Order lookup and data security",
    paragraphs: [
      "Guest tracking requires both the mobile number and pincode supplied with an order. The tracking page displays order status and a limited item summary, not the full delivery address.",
      "We use reasonable measures to protect information, but no internet transmission or storage system can be guaranteed completely secure. Please do not share your order details or tracking information publicly.",
    ],
  },
  {
    title: "6. Retention and your choices",
    paragraphs: [
      "We keep order records for as long as needed to fulfill orders, provide support, resolve disputes, and satisfy legal obligations. You may contact us to request access, correction, or deletion where applicable; some records may need to be retained by law.",
    ],
  },
  {
    title: "7. Children’s privacy",
    paragraphs: [
      "Orders should be placed by an adult. We do not knowingly seek personal information directly from children.",
    ],
  },
  {
    title: "8. Changes to this policy",
    paragraphs: [
      "We may update this policy when our practices or legal requirements change. The latest version and its update date will be posted on this page.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="December 29, 2026"
      intro={`This policy describes how ${site.fullName} handles information when you browse the store, place an order, contact us, or check an order’s status.`}
      sections={sections}
      contactNote="For privacy questions or requests, contact us:"
    >
      For store rules and order terms, read our <Link href="/terms">Terms and Conditions</Link>.
    </LegalPage>
  );
}
