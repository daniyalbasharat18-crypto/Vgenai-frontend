import { Box } from "@mui/material";
import { RouterProvider } from "react-router-dom";
import Routers from "./routes";
import ReduxProvider from "./store/provider";
import { UseCheckSession } from "./hooks/universalHooks";

function App() {
  return (
    <Box>
      <ReduxProvider>
        <UseCheckSession />
        <RouterProvider router={Routers} />
      </ReduxProvider>
    </Box>
  );
}

export default App;
