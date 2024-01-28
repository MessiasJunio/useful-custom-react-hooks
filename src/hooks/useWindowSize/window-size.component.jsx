import useWindowSize from "./useWindowSize"

export default function WindowSize() {
  const { width, height } = useWindowSize()

  return (
    <div>
      {width} x {height}
    </div>
  )
}