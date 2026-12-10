import { PageHeader, Section, Panel } from "@/components/site/ui";

export default function About() {
  return (
    <>
      <PageHeader title="About Us" subtitle="Making legal help accessible and transparent." />
      <Section><Panel><p className="text-muted-foreground">Legal Case Portal connects clients with verified lawyers and gives both sides a shared workspace for cases, appointments and hearing notes. Our mission is to take the confusion out of legal processes.</p></Panel></Section>
    </>
  );
}
