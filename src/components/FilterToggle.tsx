"use client"

import { Button } from "antd"

interface FilterToggleProps {
  showFiltered: boolean
  setShowFiltered: (value: boolean) => void
  hentaiCount?: number
}

export default function FilterToggle({
  showFiltered,
  setShowFiltered,
  hentaiCount
}: FilterToggleProps) {
  return (
    <Button ghost type="primary" onClick={() => setShowFiltered(!showFiltered)} className="showHiddenBtn" style={{ width: "100%", paddingLeft: 30, paddingRight: 30, paddingTop: 20, paddingBottom: 20 }}>
      {showFiltered ? `Hide Hentai (${hentaiCount})` : `Show Hentai (${hentaiCount})`}
    </Button>
  )
}