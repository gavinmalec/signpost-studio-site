import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { CONTACT_EMAIL, PHONE_DISPLAY } from "@/lib/contact-details";
import { breadcrumbJsonLd, jsonLdScript, pageHead } from "@/lib/seo";

const TITLE = "Privacy Policy | Signpost Studio";
const DESCRIPTION =
  "How Signpost Studio collects, uses and protects your personal data under Kenya's Data Protection Act, 2019, and how to exercise your rights.";
const UPDATED = "22 November 2026";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    ...pageHead({ title: TITLE, description: DESCRIPTION, path: "/privacy" }),
    scripts: [
      jsonLdScript(
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy policy", path: "/privacy" },
        ]),
      ),
    ],
  }),
  component: Privacy,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl text-foreground md:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 text-muted-foreground">{children}</div>
    </section>
  );
}

function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-12 leading-relaxed md:pt-20">
        <h1 className="text-3xl text-foreground md:text-5xl">Privacy policy</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated {UPDATED}</p>
        <p className="mt-6 text-muted-foreground">
          This policy explains what personal data Signpost Studio collects when you use this website
          or contact us, why we collect it, who we share it with and the rights you have under
          Kenya's Data Protection Act, 2019. We keep it short and in plain language.
        </p>

        <Section title="Who we are">
          <p>
            Signpost Studio designs and builds websites for businesses in Kenya. For anything in
            this policy you can reach us at{" "}
            <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>{" "}
            or on {PHONE_DISPLAY}.
          </p>
        </Section>

        <Section title="What we collect">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-foreground">When you send an enquiry:</strong> your name,
              business name, email address, phone number, the package you are interested in and your
              message. You agree to us calling, WhatsApping or emailing you about your enquiry when
              you tick the box on the form.
            </li>
            <li>
              <strong className="text-foreground">
                When you message or call us on WhatsApp or phone:
              </strong>{" "}
              your phone number, your name as it appears on WhatsApp and what you send us.
            </li>
            <li>
              <strong className="text-foreground">When you become a client:</strong> the details we
              need to build your website and invoice you, such as your business details, the content
              you give us and payment records.
            </li>
            <li>
              <strong className="text-foreground">When you browse the site:</strong> our hosting
              provider keeps standard technical logs (such as IP address, browser and pages
              requested) to keep the site secure and working. We do not use advertising or tracking
              cookies, and we do not run analytics that profile you.
            </li>
          </ul>
          <p>
            The demo websites on this site are examples. Their booking and quote forms do not send
            or store anything.
          </p>
        </Section>

        <Section title="Why we use it">
          <ul className="list-disc space-y-2 pl-5">
            <li>To reply to your enquiry and send you a quote, because you asked us to.</li>
            <li>To build, launch and support your website under our agreement with you.</li>
            <li>To invoice you and keep the financial records Kenyan law requires.</li>
            <li>To keep this website secure and prevent spam and abuse.</li>
          </ul>
          <p>
            We do not sell your data, and we do not send marketing messages unless you ask us to.
          </p>
        </Section>

        <Section title="Who we share it with">
          <p>We only share your data with services that help us run the business:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Resend and Web3Forms, which deliver the enquiry form to our email inbox.</li>
            <li>Google (Gmail), where we receive and answer email.</li>
            <li>WhatsApp (Meta), if you choose to message us there.</li>
            <li>Cloudflare, which hosts and protects this website.</li>
            <li>
              Google Fonts, which serves the fonts used on this site and sees your IP address when
              it does.
            </li>
          </ul>
          <p>
            Some of these providers store data outside Kenya. We use well-known providers with
            recognised security safeguards, and we only share what each one needs. We will also
            disclose data if the law requires it.
          </p>
        </Section>

        <Section title="How long we keep it">
          <p>
            Enquiries that do not lead to a project are deleted within 24 months. For clients, we
            keep project records for as long as we support your website, and invoices and payment
            records for at least five years, as Kenyan tax law requires.
          </p>
        </Section>

        <Section title="Your rights">
          <p>Under the Data Protection Act, 2019 you can ask us to:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>tell you what personal data we hold about you and give you a copy;</li>
            <li>correct data that is wrong or incomplete;</li>
            <li>delete your data, where we no longer have a reason to keep it;</li>
            <li>stop or limit how we use it, or withdraw consent you gave;</li>
            <li>move your data to another provider where that applies.</li>
          </ul>
          <p>
            Email{" "}
            <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>{" "}
            and we will respond within 14 days. If you are not happy with our response you can
            complain to the Office of the Data Protection Commissioner (ODPC) at{" "}
            <a
              className="underline"
              href="https://www.odpc.go.ke"
              target="_blank"
              rel="noopener noreferrer"
            >
              odpc.go.ke
            </a>
            .
          </p>
        </Section>

        <Section title="Security">
          <p>
            This site is served only over an encrypted connection (HTTPS), and access to our email
            and project files is protected. No system is perfectly secure, but if a breach ever
            affects your data we will tell you and the ODPC as the law requires.
          </p>
        </Section>

        <Section title="Changes">
          <p>
            If we change how we handle personal data we will update this page and the date at the
            top.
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
