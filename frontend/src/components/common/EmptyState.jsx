export default function EmptyState({ icon, title, subtitle }) {
  return (
    <div className="col-span-full text-center text-gray-500 py-12">
      <div className="text-5xl mb-4">{icon}</div>
      <p className="text-lg font-semibold">{title}</p>
      {subtitle && <p className="text-sm text-gray-400">{subtitle}</p>}
    </div>
  );
}
