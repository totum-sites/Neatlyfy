import { useParams } from "react-router-dom";
import PagePlaceholder from "../components/shared/PagePlaceholder";
import { pros } from "../data/pros";

export default function ProProfile() {
  const { id } = useParams();
  const pro = pros.find((p) => String(p.id) === id || p.slug === id);

  return (
    <PagePlaceholder
      eyebrow="Coming in Fase 3"
      title={pro ? pro.name : `Pro profile — ${id}`}
      description="Full profile with services, reviews, and the request-a-quote panel ships in Fase 3 — Marketplace flow."
    />
  );
}
