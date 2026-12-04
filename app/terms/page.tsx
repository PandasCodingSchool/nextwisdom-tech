import type { Metadata } from "next";
import Link from "next/link";
import LegalDoc, { type LegalSection } from "../components/LegalDoc";
import { company } from "../lib/site-data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that apply when you use the Nextwisdom Tech website.",
  alternates: { canonical: `${company.url}/terms` },
};

const mail = <a href={`mailto:${company.emails[0]}`} style={{ color: "var(--cyan)" }}>{company.emails[0]}</a>;
const ul = { margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6 } as const;

const sections: LegalSection[] = [
  {
    title: "About these terms",
    body: (
      <p style={{ margin: 0 }}>
        These terms apply to your use of {company.url.replace("https://", "")} (the &quot;website&quot;), operated by{" "}
        {company.name}, {company.office.line1}, {company.office.line2}, India. By using the website you agree to these
        terms. If you do not agree, please do not use the website.
      </p>
    ),
  },
  {
    title: "Our services and project agreements",
    body: (
      <p style={{ margin: 0 }}>
        The website describes the software development, design, cloud and AI services we offer. It is for information only
        and is not an offer to provide services. Any project we take on is governed by a separate written proposal,
        statement of work or contract agreed with the client. If that agreement conflicts with these terms, the agreement
        applies.
      </p>
    ),
  },
  {
    title: "Using the website",
    body: (
      <>
        <p style={{ margin: 0 }}>You agree not to:</p>
        <ul style={ul}>
          <li>use the website for anything unlawful, fraudulent or harmful;</li>
          <li>send spam, malicious code or false information through the contact form;</li>
          <li>try to gain unauthorised access to the website, its servers or connected systems;</li>
          <li>disrupt the website or overload it, for example with automated requests.</li>
        </ul>
      </>
    ),
  },
  {
    title: "Intellectual property",
    body: (
      <>
        <p style={{ margin: 0 }}>
          The website&apos;s content, including text, design, graphics, the {company.name} name and logo, and the names of
          our in-house products (such as MoodFood and Panda Coding School), belongs to {company.name} or is used with
          permission. You may view and share pages for personal or internal business use, but you may not copy, modify or
          republish them for commercial purposes without our written permission.
        </p>
        <p style={{ margin: 0 }}>
          Client names, logos and website screenshots shown in our project pages belong to their respective owners and are
          shown with their permission.
        </p>
      </>
    ),
  },
  {
    title: "Enquiries you send us",
    body: (
      <p style={{ margin: 0 }}>
        When you send us an enquiry, you confirm that the information is accurate and that you are allowed to share it.
        Sending an enquiry does not create a client relationship or any obligation for either side. We will treat project
        details you share as confidential and use them only to respond to you. How we handle personal information is
        explained in our <Link href="/privacy" style={{ color: "var(--cyan)" }}>Privacy Policy</Link>.
      </p>
    ),
  },
  {
    title: "Third-party websites",
    body: (
      <p style={{ margin: 0 }}>
        The website links to other websites, including our clients&apos; sites and our own products. We do not control
        third-party websites and are not responsible for their content, availability or practices.
      </p>
    ),
  },
  {
    title: "Accuracy of information",
    body: (
      <p style={{ margin: 0 }}>
        We try to keep the website accurate and up to date, but we do not guarantee that all information is complete or
        current. Figures such as project counts, timelines and FAQ answers are general guidance; your proposal will give
        the details for your project.
      </p>
    ),
  },
  {
    title: "Disclaimer and limitation of liability",
    body: (
      <>
        <p style={{ margin: 0 }}>
          The website is provided &quot;as is&quot; and &quot;as available&quot;. To the extent the law allows, we make no
          warranties about it, including that it will always be available or free of errors.
        </p>
        <p style={{ margin: 0 }}>
          To the extent the law allows, {company.name} is not liable for any indirect, incidental or consequential loss,
          or loss of data, profits or business, arising from your use of the website. Nothing in these terms limits
          liability that cannot be limited by law.
        </p>
      </>
    ),
  },
  {
    title: "Changes",
    body: (
      <p style={{ margin: 0 }}>
        We may update these terms at any time. The &quot;Last updated&quot; date shows when they last changed. Using the
        website after a change means you accept the updated terms.
      </p>
    ),
  },
  {
    title: "Governing law",
    body: (
      <p style={{ margin: 0 }}>
        These terms are governed by the laws of India. Any dispute relating to the website is subject to the exclusive
        jurisdiction of the courts in Bangalore, Karnataka.
      </p>
    ),
  },
  {
    title: "Contact",
    body: (
      <p style={{ margin: 0 }}>
        Questions about these terms? Email {mail} or call{" "}
        <a href={company.phoneHref} style={{ color: "var(--cyan)" }}>{company.phone}</a> ({company.hours}).
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDoc
      title="Terms of Service"
      updated="4 December 2026"
      intro={<p style={{ margin: 0 }}>Please read these terms before using the {company.name} website.</p>}
      sections={sections}
    />
  );
}
