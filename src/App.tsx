import { Sidebar } from "./componentes/SideBar";
import AppRoutes from "./routes/AppRoutes";


function App() {
  return (
    <>
      <Sidebar>
        <AppRoutes />
      </Sidebar>
    </>
  );
}

export default App;
