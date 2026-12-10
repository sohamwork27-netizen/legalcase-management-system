import { useState } from "react";
import { IconMail, IconPhone, IconMapPin } from "@tabler/icons-react";
import { PageHeader, Section, Panel, Field, Input, Textarea, Btn } from "@/components/site/ui";

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHeader title="Contact Us" subtitle="Questions? We'd love to hear from you." />
      <Section className="grid gap-6 md:grid-cols-3">
        <Panel className="space-y-4 text-sm"><div className="flex gap-2"><IconMail size={18} />support@legalcaseportal.com</div><div className="flex gap-2"><IconPhone size={18} />+1 (555) 010-2030</div><div className="flex gap-2"><IconMapPin size={18} />12 Court Street, Mumbai</div></Panel>
        <Panel className="md:col-span-2">
          {sent ? <p className="font-medium text-emerald-700">Thanks! We'll reply within one business day.</p> : (
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <div className="grid gap-4 sm:grid-cols-2"><Field label="Name"><Input required /></Field><Field label="Email"><Input type="email" required /></Field></div>
              <Field label="Message"><Textarea rows={5} required /></Field>
              <Btn type="submit">Send Message</Btn>
            </form>
          )}
        </Panel>
      </Section>
    </>
  );
}
