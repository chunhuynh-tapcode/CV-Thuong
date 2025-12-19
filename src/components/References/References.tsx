import { references } from "./references.data";
import ReferencesCard from "./ReferencesCard";

export default function References() {
  return (
    <section id="references" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-left">
          References
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {references.map((review) => (
            <ReferencesCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
