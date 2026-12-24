import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";

export const metadata: Metadata = {
  title: "Privacy notice | Lewis Scrimgeour",
  description: "How Lewis Scrimgeour Web Design uses the information you send through this website.",
  alternates: { canonical: "/privacy" },
};

const updated = "December 2026";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="w-full bg-background text-foreground px-4 sm:px-8 pt-32 pb-24 min-h-svh">
        <article className="max-w-2xl mx-auto flex flex-col gap-6 text-base sm:text-lg leading-relaxed text-foreground/80">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Privacy notice</h1>
          <p className="text-sm text-foreground/60">Last updated: {updated}</p>

          <p>
            This notice explains what information I collect through lewisscrimgeour.com, why, and
            what you can ask me to do with it. I&apos;m Lewis Scrimgeour, a freelance web designer
            and developer on the Isle of Skye, and I&apos;m responsible for this information. You
            can contact me at{" "}
            <a href="mailto:hello@lewisscrimgeour.com" className="underline underline-offset-4">
              hello@lewisscrimgeour.com
            </a>
            .
          </p>

          <h2 className="text-xl font-semibold text-foreground pt-4">What I collect</h2>
          <p>
            If you use the contact form, I receive the name, company, email address, project
            details, timeline, website link and message you enter. If you email me directly, I receive your email address and anything you include
            in the email.
          </p>

          <h2 className="text-xl font-semibold text-foreground pt-4">How I use it</h2>
          <p>
            I use it only to reply to your enquiry and, if we work together, to manage the project.
            The legal basis is my legitimate interest in responding to enquiries, or taking steps
            to enter into a contract at your request. I don&apos;t use it for marketing, and I
            don&apos;t sell or share it with anyone else.
          </p>

          <h2 className="text-xl font-semibold text-foreground pt-4">Who processes it</h2>
          <p>
            The website is hosted by Vercel. Contact form messages are sent to my inbox by Resend,
            an email delivery service. Both may process data outside the UK, under their own
            safeguards for international transfers.
          </p>

          <h2 className="text-xl font-semibold text-foreground pt-4">How long I keep it</h2>
          <p>
            I keep enquiries that don&apos;t lead to a project for up to 12 months, then delete
            them. If we work together, I keep project correspondence for as long as needed for the
            project and for my business records.
          </p>

          <h2 className="text-xl font-semibold text-foreground pt-4">Cookies and tracking</h2>
          <p>
            This website doesn&apos;t use cookies or tracking for advertising. I use Vercel Web
            Analytics to count visits and enquiries. It doesn&apos;t use cookies, and it
            doesn&apos;t identify you or follow you across other websites.
          </p>

          <h2 className="text-xl font-semibold text-foreground pt-4">Your rights</h2>
          <p>
            You can ask me for a copy of the information I hold about you, or ask me to correct or
            delete it. Email me and I&apos;ll respond within one month. If you&apos;re unhappy with
            how I&apos;ve handled your information, you can complain to the Information
            Commissioner&apos;s Office (ICO) at{" "}
            <a
              href="https://ico.org.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              ico.org.uk
            </a>
            .
          </p>

          <p className="pt-6">
            <Link href="/" className="underline underline-offset-4">
              Back to the homepage
            </Link>
          </p>
        </article>
      </main>
      <div className="relative bg-foreground">
        <Footer />
      </div>
    </>
  );
}
