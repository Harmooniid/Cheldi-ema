import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App.tsx"
import GuestSharePage from "./pages/GuestSharePage.tsx"
import "./index.css"
import {BrowserRouter, Route, Routes} from "react-router-dom"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/kirim" element={<GuestSharePage />}></Route>
        <Route path="/terkirim" element={<GuestSharePage />}></Route>
        <Route path="/:slug?" element={<App />}></Route>
        <Route path="/" element={<App />}></Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
