import { useEffect, useState } from "react"

type UseKeyboardNavigationProps = {
  itemsCount: number
  isOpen: boolean
  onClose: () => void
  onEnter: (index: number) => void
}

export function useKeyboardNavigation({
  itemsCount,
  isOpen,
  onClose,
  onEnter,
}: UseKeyboardNavigationProps) {
  const [selectedIndex, setSelectedIndex] = useState(-1)

  useEffect(() => {
    if (!isOpen) {
      setSelectedIndex(-1)
    }
  }, [isOpen])

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!isOpen) return

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault()

        setSelectedIndex((previous) =>
          previous < itemsCount - 1 ? previous + 1 : 0
        )
        break

      case "ArrowUp":
        event.preventDefault()

        setSelectedIndex((previous) =>
          previous > 0 ? previous - 1 : itemsCount - 1
        )
        break

      case "Enter":
        if (selectedIndex >= 0) {
          event.preventDefault()
          onEnter(selectedIndex)
        }
        break

      case "Escape":
        onClose()
        break
    }
  }

  return {
    selectedIndex,
    handleKeyDown,
  }
}