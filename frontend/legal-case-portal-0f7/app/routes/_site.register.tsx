import { Link, useNavigate } from "react-router";
import { PageHeader, Section, Panel, Field, Input, Btn } from "@/components/site/ui";

export default function ClientRegister() {
  const nav = useNavigate();
  return (
    <>
      <PageHeader title="Create a Client Account" subtitle="Find lawyers and manage your cases." />
      <Section className="max-w-xl">
        <Panel><form className="space-y-4" onSubmit={(e) => { e.preventDefault(); nav("/dashboard"); }}>
          <Field label="Full name"><Input required placeholder="Meera Sharma" /></Field>
          <Field label="Email"><Input type="email" required placeholder="you@example.com" /></Field>
          <Field label="Phone"><Input placeholder="+91 98765 43210" /></Field>
          <Field label="Password"><Input type="password" required /></Field>
          <Btn type="submit" className="w-full">Register</Btn>
          <p className="text-center text-sm text-muted-foreground">Already registered? <Link to="/login" className="font-medium text-action">Login</Link> · Are you a lawyer? <Link to="/lawyer-register" className="font-medium text-action">Join here</Link></p>
        </form></Panel>
      </Section>
    </>
  );
}
