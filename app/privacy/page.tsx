import type { Metadata } from "next";
import Link from "next/link";
import LegalDoc, { type LegalSection } from "../components/LegalDoc";
import { company } from "../lib/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Nextwisdom Tech collects, uses and protects personal information shared through this website.",
  alternates: { canonical: `${company.url}/privacy` },
};

const mail = <a href={`mailto:${company.emails[0]}`} style={{ color: "var(--cyan)" }}>{company.emails[0]}</a>;
const ul = { margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6 } as const;

const sections: LegalSection[] = [
  {
    title: "Who we are",
    body: (
      <p style={{ margin: 0 }}>
        This website, {company.url.replace("https://", "")}, is operated by {company.name} (&quot;we&quot;, &quot;us&quot;,
        &quot;our&quot;), a software studio based in {company.office.line1}, {company.office.line2}, India. We are responsible
        for the personal information collected through this website.
      </p>
    ),
  },
  {
    title: "Information we collect",
    body: (
      <>
        <p style={{ margin: 0 }}>We collect only what we need to respond to you and to run the website:</p>
        <ul style={ul}>
          <li>
            <strong>Information you give us</strong> through the contact form, by email or by phone: your name, email
            address, company name (optional), the services you are interested in, and your message.
          </li>
          <li>
            <strong>Technical information</strong> sent automatically by your browser, such as IP address, browser type,
            device type, pages visited and the time of your visit. Our hosting provider records this in server logs for
            security and reliability.
          </li>
          <li>
            <strong>Preferences</strong> stored in your own browser, such as your choice of light or dark theme. This
            stays on your device and is not sent to us.
          </li>
        </ul>
        <p style={{ margin: 0 }}>
          We do not knowingly collect sensitive personal data (such as financial, health or biometric information) through
          this website. Please do not include it in your message.
        </p>
      </>
    ),
  },
  {
    title: "How we use your information",
    body: (
      <ul style={ul}>
        <li>To reply to your enquiry and discuss a possible project with you.</li>
        <li>To prepare proposals, estimates and agreements you ask for.</li>
        <li>To keep the website secure, prevent spam and abuse, and fix technical problems.</li>
        <li>To meet legal, tax and accounting obligations.</li>
      </ul>
    ),
  },
  {
    title: "Legal basis and consent",
    body: (
      <p style={{ margin: 0 }}>
        We process personal data in line with India&apos;s Digital Personal Data Protection Act, 2023 and other applicable
        law. By submitting the contact form you consent to us using the details you provide to respond to your enquiry. You
        can withdraw consent at any time by emailing {mail}; this does not affect anything we did before you withdrew it.
      </p>
    ),
  },
  {
    title: "How we store and share information",
    body: (
      <>
        <p style={{ margin: 0 }}>
          We do not sell or rent your personal information. We share it only with service providers who help us run our
          business, and only as much as they need:
        </p>
        <ul style={ul}>
          <li>
            <strong>Google (Google Workspace / Google Sheets)</strong>, where contact form submissions are stored.
          </li>
          <li>
            <strong>Our website hosting provider</strong>, which serves this site and keeps server logs.
          </li>
          <li>
            <strong>Email and communication tools</strong> we use to reply to you.
          </li>
        </ul>
        <p style={{ margin: 0 }}>
          These providers may store data on servers outside India. We may also disclose information if required by law, or
          to protect our rights, our users or the public.
        </p>
      </>
    ),
  },
  {
    title: "How long we keep it",
    body: (
      <p style={{ margin: 0 }}>
        We keep enquiries for as long as needed to respond and to follow up on a possible project, and in any case no
        longer than 24 months after our last contact, unless you become a client. Client records are kept for as long as
        the law requires (for example, for tax purposes).
      </p>
    ),
  },
  {
    title: "Security",
    body: (
      <p style={{ margin: 0 }}>
        The website is served over an encrypted (HTTPS) connection, and access to submitted enquiries is limited to our
        team. No method of transmission or storage is completely secure, but we take reasonable steps to protect your
        information from loss, misuse and unauthorised access.
      </p>
    ),
  },
  {
    title: "Your rights",
    body: (
      <>
        <p style={{ margin: 0 }}>You can ask us to:</p>
        <ul style={ul}>
          <li>tell you what personal information we hold about you;</li>
          <li>correct or update information that is inaccurate or incomplete;</li>
          <li>delete your information, where we are not required to keep it by law;</li>
          <li>stop using your information for a particular purpose.</li>
        </ul>
        <p style={{ margin: 0 }}>Email {mail} and we will respond within 30 days.</p>
      </>
    ),
  },
  {
    title: "Cookies and third-party links",
    body: (
      <>
        <p style={{ margin: 0 }}>
          This website does not use advertising or tracking cookies. It uses your browser&apos;s local storage only to
          remember your theme preference. If we add analytics in the future, we will update this policy first.
        </p>
        <p style={{ margin: 0 }}>
          Our project pages link to other websites, including those of our clients. We are not responsible for how those
          sites handle your information; please read their privacy policies.
        </p>
      </>
    ),
  },
  {
    title: "Children",
    body: (
      <p style={{ margin: 0 }}>
        This website is meant for businesses and adults. We do not knowingly collect personal information from anyone
        under 18. If you believe a child has sent us their details, contact us and we will delete them.
      </p>
    ),
  },
  {
    title: "Changes to this policy",
    body: (
      <p style={{ margin: 0 }}>
        We may update this policy from time to time. The &quot;Last updated&quot; date at the top shows when it last
        changed. Significant changes will be highlighted on this page.
      </p>
    ),
  },
  {
    title: "Contact and grievances",
    body: (
      <p style={{ margin: 0 }}>
        For any question or complaint about your personal information, contact us at {mail}, call{" "}
        <a href={company.phoneHref} style={{ color: "var(--cyan)" }}>{company.phone}</a> ({company.hours}), or write to{" "}
        {company.name}, {company.office.line1}, {company.office.line2}, India. You can also read our{" "}
        <Link href="/terms" style={{ color: "var(--cyan)" }}>Terms of Service</Link>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalDoc
      title="Privacy Policy"
      updated="4 December 2026"
      intro={
        <p style={{ margin: 0 }}>
          This policy explains what personal information {company.name} collects through this website, why we collect it,
          and the choices you have.
        </p>
      }
      sections={sections}
    />
  );
}
