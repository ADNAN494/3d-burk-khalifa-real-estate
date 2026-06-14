'use client'

export default function Loader() {
  return (
    <div className="loader-screen absolute inset-0 z-40 flex flex-col items-center justify-center gap-5">
      <div className="loader-spire">
        <span />
        <span />
        <span />
      </div>
      <p className="loader-text">Rendering the tower…</p>
    </div>
  )
}
