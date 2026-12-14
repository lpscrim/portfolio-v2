import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";

export const metadata: Metadata = {
  title: "Terms and conditions | Lewis Scrimgeour",
  description:
    "The terms for website design and build projects with Lewis Scrimgeour: quotes, payment, content, revisions, hosting, ownership and cancellation.",
  alternates: { canonical: "/terms" },
};

const updated = "December 2026";

const sections: { title: string; points: string[] }[] = [
  {
    title: "Quotes and scope",
    points: [
      "Quotes are valid for 30 days from the date they are sent.",
      "The agreed brief sets the scope of the project: the pages, features and content listed in your quote.",
      "Work outside the brief is extra. This includes new pages or features, and redesigning work that was already approved. I will tell you before doing any of it, and either quote it separately or charge it at my hourly rate, which I'll confirm in writing first.",
    ],
  },
  {
    title: "Payment",
    points: [
      "A 50% deposit is due before work starts. It secures your slot in my schedule and covers initial planning and design, so it is not refundable once work has started.",
      "The remaining 50% is due before launch. Your site goes live once it is paid.",
      "For larger projects, the quote may split payment into three stages instead: 40% deposit, 30% when the design is approved and 30% before launch.",
      "Invoices are due within 14 days.",
      "For business clients, late payments may carry interest and compensation under the Late Payment of Commercial Debts (Interest) Act 1998.",
      "I may pause work while an invoice is overdue.",
    ],
  },
  {
    title: "Your content",
    points: [
      "Your brief, text, photos, logo and any logins I need are due within 10 working days of paying the deposit, or by the start date in your quote if that is later.",
      "If your content arrives late, your project moves to my next available slot, and the original launch date no longer applies.",
      "If I receive nothing within 6 months of the deposit, the project is treated as cancelled and the deposit is kept.",
    ],
  },
  {
    title: "Revisions, feedback and delays",
    points: [
      "The price includes 2 rounds of changes at the design stage and 1 round at the build stage. A round is one set of feedback, sent together.",
      "Extra rounds, or changes that go outside the brief, are quoted separately or charged at my hourly rate, confirmed with you first.",
      "Please reply to requests for feedback or approval within 5 working days.",
      "If the project stalls on your side for more than 10 working days, I pause it and reschedule it to my next available slot.",
      "If your site is finished and waiting on you for more than 30 days, the final invoice becomes due.",
    ],
  },
  {
    title: "Launch and fixes",
    points: [
      "Launching the site counts as your sign-off on the finished work.",
      "Bugs you report within 30 days of launch are fixed free. A bug is something that doesn't work as agreed in the brief. New features and changes of mind are not bugs.",
      "After 30 days, fixes and changes are covered by a maintenance plan, or quoted separately.",
    ],
  },
  {
    title: "Third-party costs",
    points: [
      "You pay for your domain name, payment fees (such as Stripe), platform subscriptions (such as Shopify) and any paid services your site uses.",
      "Where possible, these accounts are set up in your name, so you own them.",
    ],
  },
  {
    title: "Hosting and maintenance",
    points: [
      "Hosting is included in my monthly maintenance plans. The plan and its price are set out in your quote.",
      "Plans run month to month. You can cancel with 30 days' notice.",
      "Each plan includes a set amount of time for changes each month. Unused time doesn't carry over to the next month.",
      "If you don't take a plan, or you cancel one, I move your site to your own hosting account free of charge.",
    ],
  },
  {
    title: "Ownership",
    points: [
      "Once you have paid in full, you own your site's design and content.",
      "I keep the rights to reusable code, tools and components I've developed, and you have a permanent licence to use them as part of your site.",
      "I may show your site in my portfolio and social media, unless you ask me not to.",
    ],
  },
  {
    title: "Your responsibilities",
    points: [
      "You confirm you have the right to use any text, images and logos you give me.",
      "Your shop or booking terms, privacy policy and legal compliance (such as VAT and consumer law) are your responsibility. I can add the pages to your site, but I don't write legal text.",
    ],
  },
  {
    title: "Cancellation",
    points: [
      "If you cancel, the deposit is kept, and any work done beyond what the deposit covers is invoiced.",
      "If I cancel, I refund anything you have paid for work not yet done.",
      "If you are buying as a private individual rather than a business, you have 14 days from accepting the quote to cancel. If you ask me to start work within those 14 days and then cancel, you pay for the work done up to that point.",
    ],
  },
  {
    title: "Liability",
    points: [
      "My total liability for a project is limited to the fee you paid for it.",
      "I'm not responsible for lost sales, bookings or downtime caused by third-party services, such as Stripe, Shopify, Vercel or Airbnb.",
      "Nothing in these terms limits your statutory rights.",
    ],
  },
  {
    title: "Law",
    points: [
      "These terms are governed by the law of Scotland, and the Scottish courts deal with any dispute.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="w-full bg-background text-foreground px-4 sm:px-8 pt-32 pb-24 min-h-svh">
        <article className="max-w-2xl mx-auto flex flex-col gap-6 text-base sm:text-lg leading-relaxed text-foreground/80">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Terms and conditions</h1>
          <p className="text-sm text-foreground/60">Last updated: {updated}</p>

          <p>
            These terms apply to every website I design and build for you, unless your quote says
            otherwise. They are between me, Lewis Scrimgeour, and the person or business named on
            your quote. Paying the deposit means
            you accept these terms and the quote. Where the quote and these terms differ, the quote
            wins.
          </p>

          {sections.map((section, i) => (
            <section key={section.title} className="flex flex-col gap-3">
              <h2 className="text-xl font-semibold text-foreground pt-4">
                {i + 1}. {section.title}
              </h2>
              <ol className="list-decimal pl-6 flex flex-col gap-2">
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ol>
            </section>
          ))}

          <p className="pt-4">
            Questions about these terms? Email{" "}
            <a href="mailto:hello@lewisscrimgeour.com" className="underline underline-offset-4">
              hello@lewisscrimgeour.com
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
