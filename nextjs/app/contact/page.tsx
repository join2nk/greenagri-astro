import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { contact } from "@/lib/data";

export const metadata: Metadata = { title: "Contact Us" };

const inputs = [
  { name: "name", type: "text", label: "Your Name" },
  { name: "email", type: "email", label: "Your Email Address" },
  { name: "phone", type: "tel", label: "Phone No" },
  { name: "address", type: "text", label: "Your Address" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="/bgcontact.png"
        eyebrow="Contact Us"
        title="Get In Touch With Us"
        intro="If you have questions or need assistance, reach out to our dedicated support team. We're here to help!"
      />

      <section className="mx-auto max-w-6xl space-y-10 px-6 py-16">
        <SectionHeading title="Submit Your Query Here!" />
        {/* No backend yet: point `action` at a form service (e.g. Formspree) with method="post". */}
        <form className="card p-8" data-aos="fade-up">
          <div className="mb-6 grid gap-6 sm:grid-cols-2">
            {inputs.map((input) => (
              <input
                key={input.name}
                type={input.type}
                name={input.name}
                placeholder={input.label}
                aria-label={input.label}
                className="field"
              />
            ))}
          </div>
          <textarea name="message" rows={6} placeholder="Message" aria-label="Message" className="field mb-6" />
          <div className="flex justify-center">
            <Button type="submit">Submit</Button>
          </div>
        </form>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="card grid gap-8 p-8 md:grid-cols-3" data-aos="fade-up">
          <div>
            <h3 className="mb-2 text-2xl font-bold text-brand-dark">Factory Address</h3>
            <p>
              {contact.company}
              <br />
              {contact.location}
            </p>
          </div>
          <div>
            <h3 className="mb-2 text-2xl font-bold text-brand-dark">Phone</h3>
            <p>{contact.phone}</p>
          </div>
          <div>
            <h3 className="mb-2 text-2xl font-bold text-brand-dark">Email Address</h3>
            {contact.emails.map((email) => (
              <p key={email}>
                <a href={`mailto:${email}`}>{email}</a>
              </p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
