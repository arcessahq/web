import { Button } from "@/components/button";
import { Container, Heading } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-40 text-center">
      <p className="font-display text-7xl font-light text-brand">404</p>
      <Heading className="mt-4 text-3xl">This page couldn&apos;t be found.</Heading>
      <p className="mt-3 text-grey">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <div className="mt-8">
        <Button href="/">Back to home</Button>
      </div>
    </Container>
  );
}
