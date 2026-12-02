import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[100svh] flex items-center">
      <Container className="text-center">
        <p className="text-xs font-mono uppercase tracking-widest text-accent">404</p>
        <h1 className="mt-4 font-display font-bold tracking-tight text-[clamp(2.5rem,8vw,6rem)]">
          Page not found
        </h1>
        <p className="mt-4 text-text-muted">The page you&apos;re looking for doesn&apos;t exist or moved.</p>
        <div className="mt-8">
          <Button href="/">Go home</Button>
        </div>
      </Container>
    </div>
  );
}
