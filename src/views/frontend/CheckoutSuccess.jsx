import { Link } from "react-router-dom";

function CheckoutSuccess() {
  return (
    <div className="container">
      <div
        style={{
          minHeight: "400px",
          backgroundImage:
            "url(https://cdn.jsdelivr.net/gh/cooodingLab/2025React_week2-2_images@master/checkout-success-1-1.jpeg)",
          backgroundSize: "cover", 
          backgroundPosition: "center", 
          backgroundRepeat: "no-repeat",
        }}
      ></div>
      <div className="mt-5 mb-7">
        <div className="row">
          <div className="col-md-6">
            <h2>感謝您的訂購</h2>
            <p>
              我們已收到訂單，正為您的毛孩細心準備這份專屬禮遇。
              物流配送詳情將寄至您的電子信箱，請與寶貝一同期待這份美好驚喜。
            </p>
            <Link
              to="/"
              class="btn btn-outline-dark me-2 rounded-0 mb-4"
            >
              回到首頁
            </Link>
          </div>
          <div className="col-md-6">
            <div className="card rounded-0 py-4">
              <div className="card-header border-bottom-0 bg-white px-4 py-0">
                <h2>訂單明細</h2>
              </div>
              <div className="card-body px-4 py-0">
                <ul className="list-group list-group-flush">
                  <li className="list-group-item px-0">
                    <div className="d-flex mt-2">
                      <img
                        src="https://images.unsplash.com/photo-1502743780242-f10d2ce370f3?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1916&q=80"
                        alt=""
                        className="me-2"
                        style={{
                          width: "60px",
                          height: "60px",
                          objectFit: "cover",
                        }}
                      />
                      <div className="w-100 d-flex flex-column">
                        <div className="d-flex justify-content-between fw-bold">
                          <h5>Lorem ipsum</h5>
                          <p className="mb-0">x10</p>
                        </div>
                        <div className="d-flex justify-content-between mt-auto">
                          <p className="text-muted mb-0">
                            <small>NT$12,000</small>
                          </p>
                          <p className="mb-0">NT$12,000</p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="list-group-item px-0">
                    <div className="d-flex mt-2">
                      <img
                        src="https://cdn.jsdelivr.net/gh/cooodingLab/2025React_week2-2_images@master/checkout-success-1-1.jpeg"
                        alt=""
                        className="me-2"
                        style={{
                          width: "60px",
                          height: "60px",
                          objectFit: "cover",
                        }}
                      />
                      <div className="w-100 d-flex flex-column">
                        <div className="d-flex justify-content-between fw-bold">
                          <h5>Lorem ipsum</h5>
                          <p className="mb-0">x10</p>
                        </div>
                        <div className="d-flex justify-content-between mt-auto">
                          <p className="text-muted mb-0">
                            <small>NT$12,000</small>
                          </p>
                          <p className="mb-0">NT$12,000</p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="list-group-item px-0 pb-0">
                    <table className="table text-muted">
                      <tbody>
                        <tr>
                          <th
                            scope="row"
                            className="border-0 px-0 font-weight-normal"
                          >
                            小計
                          </th>
                          <td className="text-end border-0 px-0">NT$24,000</td>
                        </tr>
                        <tr>
                          <th
                            scope="row"
                            className="border-0 px-0 pt-0 font-weight-normal"
                          >
                            Payment
                          </th>
                          <td className="text-end border-0 px-0 pt-0">
                            ApplePay
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <div className="d-flex justify-content-between mt-2">
                      <p className="mb-0 h4 fw-bold">總計</p>
                      <p className="mb-0 h4 fw-bold">NT$24,000</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutSuccess;
