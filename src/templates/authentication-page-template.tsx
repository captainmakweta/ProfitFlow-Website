import { Card, Container, Heading, Section, Text } from "@/components/ui";

/**
 * Purpose: A focused template for sign-in and authentication experiences.
 */
export function AuthenticationPageTemplate({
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
      <Container className="flex min-h-[70vh] items-center justify-center">
        <Card className="w-full max-w-md p-8 sm:p-10">
          <div className="space-y-3">
            <Heading as="h1" className="text-3xl">
              {title}
            </Heading>
            {description ? <Text tone="muted">{description}</Text> : null}
          </div>
          <div className="mt-8">{children}</div>
        </Card>
      </Container>
    </Section>
  );
}
