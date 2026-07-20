import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import DeviceForm from "./components/DeviceForm";
import DeviceList from "./components/DeviceList";
import Statistics from "./components/Statistics";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [devices, setDevices] = useState(() => {
    const savedDevices = localStorage.getItem("devices");

    if (!savedDevices) {
      return [];
    }

    try {
      const parsedDevices = JSON.parse(savedDevices);

      return parsedDevices.map((device, index) => ({
        ...device,
        id: device.id || crypto.randomUUID(),
        serviceNo: device.serviceNo || `PC-${1001 + index}`
      }));
    } catch {
      return [];
    }
  });

  const [editIndex, setEditIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    localStorage.setItem("devices", JSON.stringify(devices));
  }, [devices]);

  useEffect(() => {
    if (!notification) {
      return;
    }

    const timer = setTimeout(() => {
      setNotification(null);
    }, 2500);

    return () => clearTimeout(timer);
  }, [notification]);

  const showNotification = (message, type = "success") => {
    setNotification({
      message,
      type
    });
  };

  const filteredDevices = devices.filter((device) => {
    const searchValue = searchTerm
      .trim()
      .toLocaleLowerCase("tr-TR");

    return (
      String(device.customer)
        .toLocaleLowerCase("tr-TR")
        .includes(searchValue) ||
      String(device.phone)
        .toLocaleLowerCase("tr-TR")
        .includes(searchValue) ||
      String(device.model)
        .toLocaleLowerCase("tr-TR")
        .includes(searchValue) ||
      String(device.serviceNo)
        .toLocaleLowerCase("tr-TR")
        .includes(searchValue)
    );
  });

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <div className="text-center mb-5">
          <h1 className="text-primary fw-bold page-title">
  📱 PhoneCare
</h1>

<p className="text-muted page-subtitle">
  Telefon Servis Takip Sistemi
</p>
        </div>

        {notification && (
          <div
            className={`alert alert-${notification.type} d-flex justify-content-between align-items-center`}
            role="alert"
          >
            <span>{notification.message}</span>

            <button
              type="button"
              className="btn-close"
              aria-label="Kapat"
              onClick={() => setNotification(null)}
            />
          </div>
        )}

        <Statistics devices={devices} />

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <DeviceForm
          devices={devices}
          setDevices={setDevices}
          editIndex={editIndex}
          setEditIndex={setEditIndex}
          showNotification={showNotification}
        />

        <DeviceList
          devices={filteredDevices}
          allDevices={devices}
          setDevices={setDevices}
          setEditIndex={setEditIndex}
          showNotification={showNotification}
        />
      </div>
    </>
  );
}

export default App;