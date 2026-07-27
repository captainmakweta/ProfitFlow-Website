import { Container, Divider, Heading, Section, Text } from "@/components/ui";

/**
 * Purpose: A structured template for informational and editorial content pages.
 */
export function ContentPageTemplate({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <Section>
      <Container className="space-y-8">
        <div className="max-w-3xl space-y-4">
          <Heading as="h1" className="text-3xl sm:text-4xl">
            {title}
          </Heading>
          {intro ? <Text tone="muted" className="text-lg">
            {intro}
          </Text> : null}
        </div>
        <Divider />
        <div className="max-w-3xl space-y-6">{children}</div>
      </Container>
    </Section>
  );
}
