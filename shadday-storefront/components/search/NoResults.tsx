export default function NoResults() {
  return (
    <div className="absolute left-0 right-0 top-full z-50 mt-2 rounded-2xl border border-neutral-200 bg-white p-6 text-center shadow-xl">
      <p className="font-medium text-neutral-700">
        No encontramos productos.
      </p>

      <p className="mt-1 text-sm text-neutral-500">
        Intenta con otro nombre o marca.
      </p>
    </div>
  )
}