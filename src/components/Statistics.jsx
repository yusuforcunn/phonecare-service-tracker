function Statistics({ devices }) {
  const totalDevices = devices.length;

  const waitingDevices = devices.filter(
    (device) => device.status === "Bekliyor"
  ).length;

  const repairingDevices = devices.filter(
    (device) => device.status === "Tamirde"
  ).length;

  const deliveredDevices = devices.filter(
    (device) => device.status === "Teslim Edildi"
  ).length;

  return (
    <div className="row g-3 mb-5">

      <div className="col-12 col-md-6 col-lg-3">
        <div className="card text-center shadow-sm border-primary">
          <div className="card-body">
            <h6 className="text-muted">Toplam Cihaz</h6>
            <h2 className="text-primary">{totalDevices}</h2>
          </div>
        </div>
      </div>

      <div className="col-12 col-md-6 col-lg-3">
        <div className="card text-center shadow-sm border-danger">
          <div className="card-body">
            <h6 className="text-muted">Bekliyor</h6>
            <h2 className="text-danger">{waitingDevices}</h2>
          </div>
        </div>
      </div>

      <div className="col-12 col-md-6 col-lg-3">
        <div className="card text-center shadow-sm border-warning">
          <div className="card-body">
            <h6 className="text-muted">Tamirde</h6>
            <h2 className="text-warning">{repairingDevices}</h2>
          </div>
        </div>
      </div>

      <div className="col-12 col-md-6 col-lg-3">
        <div className="card text-center shadow-sm border-success">
          <div className="card-body">
            <h6 className="text-muted">Teslim Edildi</h6>
            <h2 className="text-success">{deliveredDevices}</h2>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Statistics;