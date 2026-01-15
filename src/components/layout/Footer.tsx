import { Container } from "@/components/shared/Container";
import { Logo } from "@/components/shared/Logo";
import { siteConfig } from "@/lib/constants";

// 푸터 컴포넌트
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/30">
      <Container className="py-12">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <Logo />
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              {siteConfig.description}
            </p>
          </div>

          <div className="md:text-right">
            <p className="text-sm text-muted-foreground">
              &copy; {currentYear} {siteConfig.name}. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
