import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { CONTACT_EMAIL, PHONE_DISPLAY } from "@/lib/contact-details";
import { CARE_PLAN_MONTHLY, DEPOSIT_PERCENT, formatKsh } from "@/lib/pricing";
import { breadcrumbJsonLd, jsonLdScript, pageHead } from "@/lib/seo";

const TITLE = "Terms and Conditions | Signpost Studio";
const DESCRIPTION =
  "The terms for website design, hosting and maintenance services from Signpost Studio in Kenya: payments, deposits, refunds, ownership, timelines and liability.";
const UPDATED = "22 November 2026";

export const Route = createFileRoute("/terms")({
  head: () => ({
    ...pageHead({ title: TITLE, description: DESCRIPTION, path: "/terms" }),
    scripts: [
      jsonLdScript(
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms and conditions", path: "/terms" },
        ]),
      ),
    ],
  }),
  component: Terms,
});

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="mt-10" id={`s${n}`}>
      <h2 className="text-xl text-foreground md:text-2xl">
        {n}. {title}
      </h2>
      <div className="mt-3 space-y-3 text-muted-foreground">{children}</div>
    </section>
  );
}

const B = ({ children }: { children: ReactNode }) => (
  <strong className="text-foreground">{children}</strong>
);

function Terms() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-12 leading-relaxed md:pt-20">
        <h1 className="text-3xl text-foreground md:text-5xl">Terms and conditions</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated {UPDATED}</p>
        <p className="mt-6 text-muted-foreground">
          These terms apply to the website design, hosting and maintenance services provided by
          Signpost Studio ("we", "us") to you, the client ("you"), and to your use of this website.
          By sending an enquiry, accepting a quote or paying a deposit, you agree to these terms.
          Please read section 5 (No refunds) carefully.
        </p>

        <Section n={1} title="Our services">
          <p>
            We design and build websites, and on request provide hosting, domain management and
            maintenance. What is included in your project is what is listed in your package on this
            website and in the written quote we send you (by email or WhatsApp). If the two differ,
            the quote applies.
          </p>
        </Section>

        <Section n={2} title="Quotes and scope">
          <ul className="list-disc space-y-2 pl-5">
            <li>Quotes are valid for 14 days and are in Kenya Shillings (KSh).</li>
            <li>
              Work that is not in the quote, such as extra pages, features, rounds of changes or
              content writing beyond what is listed, is quoted and charged separately before we do
              it.
            </li>
            <li>
              Approvals and instructions you give by WhatsApp, SMS or email count as written
              approval.
            </li>
          </ul>
        </Section>

        <Section n={3} title="Payment">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              A <B>{DEPOSIT_PERCENT}% deposit</B> is due to book your project. We start work once it
              is received.
            </li>
            <li>
              The <B>balance is due before the website goes live</B> or is handed over. We do not
              launch or transfer a website that is not paid in full.
            </li>
            <li>We accept M-Pesa and bank transfer. You pay any transaction charges.</li>
            <li>
              If an invoice is more than 14 days overdue we may pause work, and for hosting or
              maintenance plans we may suspend the website until it is paid.
            </li>
          </ul>
        </Section>

        <Section n={4} title="Timelines">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Most one-page websites are ready in about 7 working days from when we receive your
              deposit and all your content (text, logo, photos, prices and login details we ask
              for). Timelines are estimates, not guarantees.
            </li>
            <li>
              Delays in sending content or feedback move the timeline back by at least the same
              amount.
            </li>
            <li>
              If we do not hear from you for 30 days during a project, we may close it. Your deposit
              is kept for the work already done, and restarting may need a new quote.
            </li>
          </ul>
        </Section>

        <Section n={5} title="No refunds">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <B>All payments, including the deposit, are non-refundable once work has started.</B>{" "}
              Work starts when we begin planning, designing or building your website after receiving
              the deposit.
            </li>
            <li>
              <B>No refunds are given after you approve a design or after the website goes live.</B>
            </li>
            <li>
              Hosting and maintenance fees are non-refundable, including for part months. You can
              cancel at any time and the plan ends at the end of the month already paid for.
            </li>
            <li>
              Fees paid to third parties on your behalf, such as domain registration, paid themes,
              plugins or stock photos, are non-refundable.
            </li>
            <li>
              If you are unhappy with the work, tell us in writing and we will make reasonable
              corrections within the scope of your package. That is our remedy, not a refund.
            </li>
          </ul>
          <p>
            Nothing in these terms takes away any right you have under Kenyan law that cannot
            legally be excluded, including under the Consumer Protection Act, 2012.
          </p>
        </Section>

        <Section n={6} title="Your responsibilities">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              You provide accurate content on time and confirm that you own it or have permission to
              use it (text, logos, photos, music, videos, trademarks).
            </li>
            <li>
              You are responsible for what your website says and sells, including prices, offers,
              health or financial claims, and for following the laws that apply to your business.
            </li>
            <li>
              You will not ask us to build anything unlawful, misleading, defamatory, or that
              infringes anyone else's rights. We may refuse or stop such work.
            </li>
            <li>
              You agree to cover any claims, losses or costs we face because of content or
              instructions you gave us.
            </li>
          </ul>
        </Section>

        <Section n={7} title="Changes and revisions">
          <p>
            Each package includes the number of rounds of changes listed on the pricing section. A
            round is one consolidated list of changes sent at once. Extra rounds, and changes after
            launch that are not covered by a maintenance plan, are charged at our current rates.
          </p>
        </Section>

        <Section n={8} title="Domains, hosting and third-party services">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              We register your domain in your name or your business's name wherever the registrar
              allows, so you keep control of it.
            </li>
            <li>
              Your website relies on third parties such as domain registrars, hosting providers,
              Google, WhatsApp and form or email services. Their terms apply, and we are not
              responsible for their outages, price changes or decisions.
            </li>
            <li>
              Without a maintenance plan, renewing your domain and hosting on time is your
              responsibility. We are not liable if a website or domain lapses because a renewal was
              not paid.
            </li>
          </ul>
        </Section>

        <Section
          n={9}
          title={`Hosting and maintenance plan (${formatKsh(CARE_PLAN_MONTHLY)}/month)`}
        >
          <p>
            The plan covers hosting, renewal of a standard domain, SSL security, backups and small
            updates (such as text, prices, opening hours or a few photos). New pages, redesigns and
            new features are quoted separately. Fees are paid monthly in advance. The plan continues
            until you cancel, and prices may change with 30 days' notice.
          </p>
        </Section>

        <Section n={10} title="Ownership">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Once you have <B>paid in full</B>, you own the final design and content of your
              website, and we give you everything needed to move it if you wish.
            </li>
            <li>
              Until you have paid in full, all rights in our work stay with us, and you may not use
              it.
            </li>
            <li>
              We keep ownership of our own tools, code libraries, templates and know-how, and give
              you a permanent licence to use them as part of your website.
            </li>
            <li>
              We may show your website in our portfolio and marketing, unless you ask us in writing
              not to.
            </li>
          </ul>
        </Section>

        <Section n={11} title="Warranty and what we cannot promise">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              We fix errors in our own work that you report within 14 days of launch, free of
              charge.
            </li>
            <li>
              We do not guarantee search rankings, traffic, enquiries, sales or results from
              advertising, because these depend on factors outside our control.
            </li>
            <li>
              We take reasonable security measures, but no website is completely immune to hacking,
              outages or data loss caused by third parties.
            </li>
          </ul>
        </Section>

        <Section n={12} title="Limitation of liability">
          <p>
            To the extent the law allows, we are not liable for indirect or consequential losses
            such as lost profits, lost business or lost data, and our total liability for any claim
            about a project is limited to the amount you paid us for that project (or, for a
            maintenance plan, the fees paid in the previous three months).
          </p>
        </Section>

        <Section n={13} title="Ending a project">
          <p>
            Either of us may end a project by written notice. You pay for all work done up to that
            date, and payments already made are not refunded (see section 5). We may end a project
            immediately if invoices are unpaid, if we are asked to do something unlawful, or if you
            or your staff are abusive to us.
          </p>
        </Section>

        <Section n={14} title="Privacy and confidentiality">
          <p>
            We keep your business information confidential and handle personal data as set out in
            our{" "}
            <Link to="/privacy" className="underline">
              privacy policy
            </Link>
            , in line with the Data Protection Act, 2019. If your website collects personal data
            from your own customers, you are the data controller for that data.
          </p>
        </Section>

        <Section n={15} title="Using this website">
          <p>
            The content on this website is for general information. The demo websites show the kind
            of work we do and describe fictional businesses. Prices shown can change, and the price
            in your written quote is the one that applies.
          </p>
        </Section>

        <Section n={16} title="Law and disputes">
          <p>
            These terms are governed by the laws of Kenya. If there is a disagreement, we will first
            try to resolve it in good faith by talking. If that fails within 30 days, either of us
            may refer it to mediation, and if that also fails, to the courts of Kenya in Nairobi.
          </p>
        </Section>

        <Section n={17} title="Changes to these terms">
          <p>
            We may update these terms. The version on this page when you accept a quote or pay a
            deposit applies to that project.
          </p>
        </Section>

        <Section n={18} title="Contact">
          <p>
            Questions about these terms:{" "}
            <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>{" "}
            or {PHONE_DISPLAY}.
          </p>
        </Section>

        <p className="mt-12">
          <Link to="/" className="underline">
            Back to Signpost Studio
          </Link>
        </p>
      </main>
      <Footer />
    </div>
  );
}
