"use client"

import { useEffect, useRef, useState } from "react"
import { Search } from "lucide-react"
import { useRouter } from "next/navigation"

import { useDebounce } from "@/hooks/useDebounce"
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavegation"
import { useSearch } from "@/hooks/useSearch"

import SearchResults from "../search/SearchResults"
import NoResults from "../search/NoResults"

export default function SearchBar() {
  const router = useRouter()

  const [query, setQuery] = useState("")

  const debouncedQuery = useDebounce(query)

  const { results } = useSearch(debouncedQuery)

  const searchRef = useRef<HTMLFormElement>(null)

  function handleClose() {
    setQuery("")
  }

  function handleSelect() {
    handleClose()
  }

  const { selectedIndex, handleKeyDown } =
    useKeyboardNavigation({
      itemsCount: results.length,
      isOpen: query.trim().length > 0 && results.length > 0,

      onClose: handleClose,

      onEnter: (index) => {
        router.push(`/productos/${results[index].handle}`)
        handleClose()
      },
    })

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        handleClose()
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    )

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      )
    }
  }, [])

  return (
    <form
      ref={searchRef}
      className="relative flex w-full items-center"
    >
      <Search
        size={18}
        className="absolute left-3 text-neutral-400"
      />

      <input
        type="search"
        placeholder="Buscar productos, categorías y marcas..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={handleKeyDown}
        className="
          h-11
          w-full
          rounded-full
          border
          border-neutral-300
          bg-white
          pl-10
          pr-4
          text-sm
          outline-none
          transition
          focus:border-[#2f3f16]
          focus:ring-2
          focus:ring-[#2f3f16]/20
        "
      />

      {query.trim() &&
        (results.length > 0 ? (
          <SearchResults
            products={results}
            onSelect={handleSelect}
            selectedIndex={selectedIndex}
          />
        ) : (
          <NoResults />
        ))}
    </form>
  )
}