import { Badge, Card, Container, Divider, Heading, Section, Text } from "@/components/ui";

/**
 * Purpose: A structured template for support and help-center experiences.
 */
export function SupportPageTemplate({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <Section>
      <Container className="space-y-8">
        <div className="max-w-3xl space-y-4">
          <Badge>Support</Badge>
          <Heading as="h1" className="text-3xl sm:text-4xl">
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
