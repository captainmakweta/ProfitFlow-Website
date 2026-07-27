import { Badge, Card, Container, Divider, Heading, Section, Text } from "@/components/ui";

/**
 * Purpose: A reusable template for high-level product and marketing landing experiences.
 */
export function LandingPageTemplate({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <Section>
      <Container className="space-y-10">
        <div className="max-w-3xl space-y-5">
          {eyebrow ? <Badge>{eyebrow}</Badge> : null}
          <Heading as="h1" className="text-4xl sm:text-5xl">
            {title}
          </Heading>
          {description ? <Text tone="muted" className="text-lg">
            {description}
          </Text> : null}
        </div>
        <Divider />
        <Card className="p-8 sm:p-10">{children}</Card>
      </Container>
    </Section>
  );
}
