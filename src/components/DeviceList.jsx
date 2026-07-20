function DeviceList({
  devices,
  allDevices,
  setDevices,
  setEditIndex,
  showNotification
}) {
  const deleteDevice = (deviceToDelete) => {
    const confirmDelete = window.confirm(
      `${deviceToDelete.serviceNo} numaralı kayıt silinsin mi?`
    );

    if (!confirmDelete) {
      return;
    }

    const newDevices = allDevices.filter(
      (device) => device.id !== deviceToDelete.id
    );

    setDevices(newDevices);

    showNotification(
      `${deviceToDelete.serviceNo} numaralı kayıt silindi.`,
      "danger"
    );
  };

  const editDevice = (deviceToEdit) => {
    const originalIndex = allDevices.findIndex(
      (device) => device.id === deviceToEdit.id
    );

    setEditIndex(originalIndex);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const getStatusColor = (status) => {
    if (status === "Bekliyor") {
      return "bg-danger";
    }

    if (status === "Tamirde") {
      return "bg-warning text-dark";
    }

    if (status === "Teslim Edildi") {
      return "bg-success";
    }

    return "bg-secondary";
  };

  return (
    <div className="mt-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">
          Kayıtlı Cihazlar
        </h3>

        <span className="badge bg-primary fs-6">
          {devices.length} kayıt
        </span>
      </div>

      {devices.length === 0 ? (
        <div className="alert alert-warning">
          Kayıt bulunamadı.
        </div>
      ) : (
        devices.map((device) => (
          <div
            key={device.id}
            className="card mb-3 shadow-sm"
          >
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <h5 className="mb-0">
                  {device.customer}
                </h5>

                <span className="badge bg-dark fs-6">
                  {device.serviceNo}
                </span>
              </div>

              <p className="mb-2">
                <strong>Telefon:</strong>{" "}
                {device.phone}
              </p>

              <p className="mb-2">
                <strong>Model:</strong>{" "}
                {device.model}
              </p>

              <p className="mb-2">
                <strong>Arıza:</strong>{" "}
                {device.problem}
              </p>

              <p className="mb-3">
                <strong>Ücret:</strong>{" "}
                {device.price} ₺
              </p>

              <span
                className={`badge ${getStatusColor(
                  device.status
                )}`}
              >
                {device.status}
              </span>

              <div className="mt-3 d-flex gap-2 flex-wrap">
                <button
                  type="button"
                  className="btn btn-warning"
                  onClick={() => editDevice(device)}
                >
                  ✏️ Düzenle
                </button>

                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => deleteDevice(device)}
                >
                  🗑 Sil
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default DeviceList;
