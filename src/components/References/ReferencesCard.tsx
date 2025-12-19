interface Props {
  review: {
    name: string;
    role: string;
    content: string;
  };
}

export default function ReviewCard({ review }: Props) {
  return (
    <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition flex flex-col h-full justify-between">
      <p className="text-gray-600 mb-6 italic">
        “{review.content}”
      </p>

      <div className="flex items-center gap-4">
        <div>
          <h4 className="font-semibold">{review.name}</h4>
          <span className="text-sm text-gray-500">
            {review.role}
          </span>
        </div>
      </div>
    </div>
  );
}
