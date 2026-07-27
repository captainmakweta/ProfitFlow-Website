import { Container, Divider, Heading, Section, Text } from "@/components/ui";

/**
 * Purpose: A conservative template for policy, compliance, and legal pages.
 */
export function LegalPageTemplate({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated?: string;
  children?: React.ReactNode;
}) {
  return (
    <Section>
      <Container className="space-y-8">
        <div className="max-w-3xl space-y-4">
          <Heading as="h1" className="text-3xl sm:text-4xl">
            {title}
          </Heading>
          {lastUpdated ? <Text tone="muted">Last updated: {lastUpdated}</Text> : null}
        </div>
        <Divider />
        <div className="prose prose-slate max-w-none space-y-6">{children}</div>
      </Container>
    </Section>
  );
}
