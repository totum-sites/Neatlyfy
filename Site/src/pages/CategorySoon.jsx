import { useParams } from "react-router-dom";
import PagePlaceholder from "../components/shared/PagePlaceholder";
import { categories } from "../data/categories";

// /categories/:slug — every category besides "cleaning" renders this
// "coming soon" template. No fake pro counts or ratings, ever.
export default function CategorySoon() {
  const { slug } = useParams();
  const category = categories.find((c) => c.slug === slug);
  const name = category ? category.name : slug;

  return (
    <PagePlaceholder
      eyebrow="Coming in Fase 2"
      title={`${name} — coming soon`}
      description="This shared 'coming soon' template ships in Fase 2 — Home + Cleaning, for every category besides Cleaning."
    />
  );
}
