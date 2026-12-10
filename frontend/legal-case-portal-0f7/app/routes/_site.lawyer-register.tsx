import { useNavigate } from "react-router";
import { PageHeader, Section, Panel, Field, Input, Select, Textarea, Btn } from "@/components/site/ui";
import { practiceAreas } from "@/data/mock";

export default function LawyerRegister() {
  const nav = useNavigate();
  return (
    <>
      <PageHeader title="Join as a Lawyer" subtitle="Applications are reviewed and verified by our admin team." />
      <Section className="max-w-2xl">
        <Panel><form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); nav("/lawyer-dashboard"); }}>
          <Field label="Full name"><Input required /></Field>
          <Field label="Email"><Input type="email" required /></Field>
          <Field label="Bar council number"><Input required /></Field>
          <Field label="Practice area"><Select>{practiceAreas.map((a) => <option key={a}>{a}</option>)}</Select></Field>
          <Field label="Years of experience"><Input type="number" min={0} /></Field>
          <Field label="City"><Input /></Field>
          <div className="sm:col-span-2"><Field label="Short bio"><Textarea rows={4} /></Field></div>
          <Field label="Password"><Input type="password" required /></Field>
          <div className="sm:col-span-2"><Btn type="submit" className="w-full">Submit Application</Btn></div>
        </form></Panel>
      </Section>
    </>
  );
}
