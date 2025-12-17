export default function StatCard({ label, value }) {
  return (
    <div className="rounded-lg border p-4 bg-white">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-semibold">{value}</p>
    </div>
  );
}
