import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { SlantedPillarsShowcase } from '../components/SlantedPillarsShowcase';
import { FaqSection } from '../components/FaqSection';
import { BreakoutDispatchBand } from '../components/BreakoutDispatchBand';
import type { PageId } from '../utils/router';

interface ProcessPageProps {
  onNavigate: (pageId: PageId) => void;
}

export function ProcessPage({ onNavigate }: ProcessPageProps) {
  return (
    <>
      <PageHeaderBanner
        eyebrow="Protocolo Operativo · 24/7"
        title="Cómo Funciona y"
        accentWord="Seguridad"
        description="Conoce nuestro proceso de despacho en 3 etapas, los estándares de anclaje seguro y las respuestas a las preguntas más frecuentes antes de solicitar una grúa."
        breadcrumb="Cómo Funciona"
        onNavigate={onNavigate}
        bottomFill="#F6F8FC"
      />

      <HowItWorksSection />

      <SlantedPillarsShowcase onSelectService={() => onNavigate('tarifas')} />

      <FaqSection />

      <div className="overflow-x-clip">
        <BreakoutDispatchBand />
      </div>
    </>
  );
}
