
import { ThemeProvider } from "./context/themeContext.js"
import AppLayout from './app/_layout.jsx';


export default function App() {
  return (
    <ThemeProvider>
      <AppLayout/>
    </ThemeProvider>
  );
}
