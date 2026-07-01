export default function ProductFilters() {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-3">
      <button type="button">Filtrar</button>
      <select className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm">
        <option>Marca</option>
        <option>HEM</option>
        <option>Healthy America</option>
      </select>

      <select className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm">
        <option>Ordenar</option>
        <option>Menor precio</option>
        <option>Mayor precio</option>
      </select>
    </div>
  )
}