/* eslint-disable @next/next/no-img-element -- static export, no image optimizer */
import Link from "next/link";
import { contact } from "@/lib/data";
import Button from "./ui/Button";

export default function Footer() {
  return (
    <footer className="border-t-4 border-gold bg-cream">
      <div className="mx-auto max-w-6xl px-6 pt-14 pb-6">
        <div className="flex flex-col justify-between gap-8 border-b border-ink/10 pb-10 md:flex-row md:items-center">
          <div data-aos="fade-up">
            <h2 className="text-2xl font-bold text-brand-dark">Sign Up for our Newsletter</h2>
            <p className="mt-2 max-w-xl">
              We will keep you posted with the latest news, events &amp; new
              developments in paddy growing and processing technologies.
            </p>
          </div>
          {/* No backend yet: point `action` at a form service (e.g. Formspree). */}
          <form className="flex flex-col gap-3 sm:flex-row" data-aos="fade-up">
            <input type="email" name="email" required placeholder="Your E-mail" aria-label="Your E-mail" className="field sm:w-64" />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>

        <div className="flex flex-col gap-10 py-10 md:flex-row md:justify-between">
          <div>
            <Link href="/">
              <img className="h-20" src="/green.png" alt="Green Agri Corp logo" />
            </Link>
            <p className="mt-4 max-w-md">
              GREEN AGRI PVT. LTD was founded in 2016 with a visionary goal to
              transform and elevate the diverse facets of the rice industry.
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-2xl font-bold text-brand-dark">Contact Us</h3>
            <ul className="space-y-2">
              <li>{contact.location}</li>
              <li>{contact.phone}</li>
              {contact.emails.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`} className="hover:text-brand-dark">{email}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="border-t border-ink/10 pt-6 text-center text-sm">
          © {new Date().getFullYear()} {contact.company} All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
