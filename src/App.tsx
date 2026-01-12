import { useState } from "react"
import { LoginPage } from "./pages/LoginPage.tsx";

function App() {
  const [mode, setMode] = useState<boolean>(false);
  return (
    <div className={`${mode && 'dark'}`}>
      <LoginPage mode={mode} setMode={setMode} />
    </div>
  )
}

export default App
