import { useEffect, useState } from "react";

function DeviceForm({
  devices,
  setDevices,
  editIndex,
  setEditIndex,
  showNotification
}) {
  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [model, setModel] = useState("");
  const [problem, setProblem] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("Bekliyor");

  useEffect(() => {
    if (editIndex !== null) {
      const selectedDevice = devices[editIndex];

      if (!selectedDevice) {
        setEditIndex(null);
        return;
      }

      setCustomer(selectedDevice.customer);
      setPhone(selectedDevice.phone);
      setModel(selectedDevice.model);
      setProblem(selectedDevice.problem);
      setPrice(selectedDevice.price);
      setStatus(selectedDevice.status);
    }
  }, [editIndex, devices, setEditIndex]);

  const clearForm = () => {
    setCustomer("");
    setPhone("");
    setModel("");
    setProblem("");
    setPrice("");
    setStatus("Bekliyor");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      customer,
      phone,
      model,
      problem,
      price,
      status
    };

    if (editIndex !== null) {
      const currentDevice = devices[editIndex];

      const updatedDevices = devices.map((device, index) => {
        if (index === editIndex) {
          return {
            ...device,
            ...formData
          };
        }

        return device;
      });

      setDevices(updatedDevices);
      setEditIndex(null);

      showNotification(
        `${currentDevice.serviceNo} numaralı cihaz güncellendi.`,
        "success"
      );
    } else {
      const serviceNumbers = devices
        .map((device) => {
          const number = String(device.serviceNo || "")
            .replace("PC-", "");

          return Number(number);
        })
        .filter((number) => !Number.isNaN(number));

      const nextServiceNumber =
        serviceNumbers.length > 0
          ? Math.max(...serviceNumbers) + 1
          : 1001;

      const newDevice = {
        id: crypto.randomUUID(),
        serviceNo: `PC-${nextServiceNumber}`,
        ...formData
      };

      setDevices([...devices, newDevice]);

      showNotification(
        `${newDevice.serviceNo} numaralı cihaz eklendi.`,
        "success"
      );
    }

    clearForm();
  };

  const cancelEdit = () => {
    setEditIndex(null);
    clearForm();
  };

  return (
    <div className="card shadow mx-auto device-form-card">
      <div className="card-body p-3">
        <h3 className="mb-4 text-center">
          {editIndex !== null
            ? "Cihazı Güncelle"
            : "Yeni Cihaz Ekle"}
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <label className="form-label">
                Müşteri Adı
              </label>

              <input
                type="text"
                className="form-control"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                required
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label">
                Telefon
              </label>

              <input
                type="text"
                className="form-control"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label">
                Cihaz Modeli
              </label>

              <input
                type="text"
                className="form-control"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                required
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label">
                Ücret
              </label>

              <input
                type="number"
                className="form-control"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                min="0"
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label">
                Arıza
              </label>

              <textarea
                rows="3"
                className="form-control"
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label">
                Durum
              </label>

              <select
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Bekliyor">
                  Bekliyor
                </option>

                <option value="Tamirde">
                  Tamirde
                </option>

                <option value="Teslim Edildi">
                  Teslim Edildi
                </option>
              </select>
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button
              type="submit"
              className={`btn ${
                editIndex !== null
                  ? "btn-success"
                  : "btn-primary"
              } flex-grow-1`}
            >
              {editIndex !== null
                ? "Güncelle"
                : "Cihazı Kaydet"}
            </button>

            {editIndex !== null && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={cancelEdit}
              >
                İptal
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default DeviceForm;
