import { prefetchAuthData } from "./hooks/queries/auth.queries"
import { useQueryClient } from "@tanstack/react-query"

const App = () => {
  const queryClient = useQueryClient()

  return (
    <>
      coucou
    </>
  )
}

export default App
