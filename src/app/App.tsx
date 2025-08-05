// package
import { ThemeProvider } from "styled-components";
import { RouterProvider } from "react-router-dom";
// slice
import GlobalStyle from "./GlobalStyle";
import theme from "./theme";
import Router from "./Router";

function App() {
  return (
    <>
      <ThemeProvider theme={theme}>
          <RouterProvider router={Router}/>
          <GlobalStyle />
      </ThemeProvider>
    </>
  );
}

export default App;
