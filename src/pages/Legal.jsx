import { Container, Section, Button } from "../components/ui.jsx";
import { PageHero } from "../components/sections.jsx";

export default function Legal({ title, intro }) {
  return (
    <>
      <PageHero badge="D2D Vertrieb" title={title} subtitle={intro} />
      <Section className="pt-0">
        <Container>
          <div className="mx-auto max-w-2xl rounded-3xl border border-line bg-surface p-8 text-center shadow-soft">
            <p className="text-muted">
              Dieser Bereich ist ein Platzhalter und kann mit den finalen
              rechtlichen Inhalten gefüllt werden.
            </p>
            <Button to="/" variant="secondary" className="mt-6">
              Zurück zur Startseite
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
