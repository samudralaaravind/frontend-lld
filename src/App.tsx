import "./App.css";
import NotificationWrapper from "./notification/NotificationWrapper";
import { useNotification } from "./notification/context";
import type { Position } from "./notification/types";

const MyComponent = () => {
  const showNotification = useNotification();

  const handleShowNotification = (position: Position) => {
    showNotification({
      title: `Notification ${position}`,
      description: `This is a notification at ${position}.`,
      visibleDuration: 5000,
      type: "info",
      position: position,
    });
  };

  return (
    <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
      <button onClick={() => handleShowNotification("top-left")}>
        Show Top-Left
      </button>
      <button onClick={() => handleShowNotification("top-right")}>
        Show Top-Right
      </button>
      <button onClick={() => handleShowNotification("bottom-left")}>
        Show Bottom-Left
      </button>
      <button onClick={() => handleShowNotification("bottom-right")}>
        Show Bottom-Right
      </button>
    </div>
  );
};

function App() {
  return (
    <>
      <NotificationWrapper>
        <MyComponent />
      </NotificationWrapper>
    </>
  );
}

export default App;
