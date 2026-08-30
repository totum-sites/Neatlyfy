import { useParams } from "react-router-dom";
import PagePlaceholder from "../components/shared/PagePlaceholder";

export default function OrderDetail() {
  const { id } = useParams();

  return (
    <PagePlaceholder
      eyebrow="Coming in Fase 5"
      title={`Order #${id}`}
      description="View, edit, and delete this order ships in Fase 5 — ERP visual."
    />
  );
}
