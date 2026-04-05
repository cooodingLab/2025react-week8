
function Home() {
    return(
        <>
            <div className="container">
            <div className="row flex-md-row-reverse flex-column">
                <div className="col-md-6">
                <img
                    src="https://cdn.jsdelivr.net/gh/cooodingLab/2025React_week2-2_images@master/index-1-1.jpeg"
                    alt=""
                    className="img-fluid"
                    />
                </div>
                <div className="col-md-6 d-flex flex-column justify-content-center mt-md-0 mt-3">
                <h2 className="fw-bold">給寶貝，全世界最好的寵愛</h2>
                <h5 className="font-weight-normal text-muted mt-2">
                    選用天然純粹的高級質材，讓細膩的呵護融入日常，為你與牠開啟每一天的幸福儀式感。
                </h5>
                {/* <div className="input-group mb-0 mt-4">
                    <input type="text" className="form-control rounded-0" placeholder="預約寵物美容" />
                    <div className="input-group-append">
                    <button className="btn btn-dark rounded-0" type="button" id="search">
                        找服務
                    </button>
                    </div>
                </div> */}
                </div>
            </div>
            <div className="row mt-5">
                <div className="col-md-6 mt-md-4">
                <div className="card border-0 mb-4 position-relative position-relative">
                    <img
                    src="https://cdn.jsdelivr.net/gh/cooodingLab/2025React_week2-2_images@master/index-2-1.jpeg"
                    className="card-img-top rounded-0"
                    alt="..."
                    />
                    <div className="card-body p-0">
                    <h4 className="mb-0 mt-4">櫃檯接待區</h4>
                    <div className="d-flex justify-content-between mt-3">
                        <p className="card-text text-muted mb-0 w-75">
                        簡約優雅的迎賓前台，由專業顧問提供客製化諮詢，為您與愛寵開啟頂級生活序幕。
                        </p>
                        {/* <button className="btn btn-outline-dark rounded-0 text-nowrap">
                        Lorem ipsum
                        </button> */}
                    </div>
                    </div>
                </div>
                </div>
                <div className="col-md-6 mt-md-4">
                <div className="card border-0 mb-4 position-relative position-relative">
                    <img src="https://cdn.jsdelivr.net/gh/cooodingLab/2025React_week2-2_images@master/index-2-2.jpeg" className="card-img-top rounded-0" alt="..."
                    />
                    <div className="card-body p-0">
                    <h4 className="mb-0 mt-4">貓咪住宿區</h4>
                    <div className="d-flex justify-content-between mt-3">
                        <p className="card-text text-muted mb-0 w-75">
                        打造五星級透明獨立套房，配合柔和冷光與恆溫系統，讓貓咪享受如家般的安穩靜謐。
                        </p>
                        {/* <button className="btn btn-outline-dark rounded-0 text-nowrap">
                        Lorem ipsum
                        </button> */}
                    </div>
                    </div>
                </div>
                </div>
                <div className="col-md-6 mt-md-4">
                <div className="card border-0 mb-4 position-relative position-relative">
                    <img
                    src="https://cdn.jsdelivr.net/gh/cooodingLab/2025React_week2-2_images@master/index-2-3.jpeg"
                    className="card-img-top rounded-0"
                    alt="..."
                    />
                    <div className="card-body p-0">
                    <h4 className="mb-0 mt-4">寵物商品區</h4>
                    <div className="d-flex justify-content-between mt-3">
                        <p className="card-text text-muted mb-0 w-75">
                        嚴選全球頂尖設計師品牌與有機天然良食，將極簡美學融入愛寵日常，彰顯獨特品味。
                        </p>
                        {/* <button className="btn btn-outline-dark rounded-0 text-nowrap">
                        Lorem ipsum
                        </button> */}
                    </div>
                    </div>
                </div>
                </div>
                <div className="col-md-6 mt-md-4">
                <div className="card border-0 mb-4 position-relative position-relative">
                    <img src="https://cdn.jsdelivr.net/gh/cooodingLab/2025React_week2-2_images@master/index-2-4.jpeg" className="card-img-top rounded-0" alt="..."
                    />
                    <div className="card-body p-0">
                    <h4 className="mb-0 mt-4">貓咪美容區</h4>
                    <div className="d-flex justify-content-between mt-3">
                        <p className="card-text text-muted mb-0 w-75">
                        堅持職人級溫柔手法與頂級進口洗護，在純淨無菌的 SPA 空間中，給予貓咪極致寵愛。
                        </p>
                        {/* <button className="btn btn-outline-dark rounded-0 text-nowrap">
                        Lorem ipsum
                        </button> */}
                    </div>
                    </div>
                </div>
                </div>
            </div>
            </div>
            <div className="bg-light mt-7">
            <div className="container">
                <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel" data-bs-interval="6000">
                <div className="carousel-inner">
                    <div className="carousel-item active">
                    <div className="row justify-content-center py-7">
                        <div className="col-md-8 d-flex">
                        <img src="https://cdn.jsdelivr.net/gh/cooodingLab/2025React_week2-2_images@master/index-3-1-circle.png" alt="" className="rounded-circle me-5" style={{
                            width: "160px",
                            height: "160px",
                            objectFit: "cover",
                        }} />
                        <div className="d-flex flex-column">
                            <p className="h5">“這裡的服務很專業也很親切，讓平時怕生的 Mochi 也能放下戒心享受被照顧，看到 Mochi 開心，媽咪也開心。”</p>
                            <p className="mt-auto text-muted">室內設計師</p>
                        </div>
                        </div>
                    </div>
                    </div>
                    <div className="carousel-item">
                    <div className="row justify-content-center py-7">
                        <div className="col-md-8 d-flex">
                        <img src="https://cdn.jsdelivr.net/gh/cooodingLab/2025React_week2-2_images@master/index-3-2-circle.png" alt="" className="rounded-circle me-5" style={{
                            width: "160px",
                            height: "160px",
                            objectFit: "cover",
                        }} />
                        <div className="d-flex flex-column">
                            <p className="h5">“洗完後毛髮蓬鬆、香氣自然，完全沒有緊繃感。還會安撫雪球的情緒，真的讓人很放心。”</p>
                            <p className="mt-auto text-muted">高中老師</p>
                        </div>
                        </div>
                    </div>
                    </div>
                    <div className="carousel-item">
                    <div className="row justify-content-center py-7">
                        <div className="col-md-8 d-flex">
                        <img src="https://cdn.jsdelivr.net/gh/cooodingLab/2025React_week2-2_images@master/index-3-3-circle.png" alt="" className="rounded-circle me-5" style={{
                            width: "160px",
                            height: "160px",
                            objectFit: "cover",
                        }} />
                        <div className="d-flex flex-column">
                            <p className="h5">“本來擔心主子換環境會不爽，結果空間超大、質感滿分，簡直是寵物界的精品飯店。看到牠在監視器裡爽到不想家的樣子，我就知道這錢花得值。真心推，專業程度沒話說！”</p>
                            <p className="mt-auto text-muted">機構工程師</p>
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
                <a className="carousel-control-prev" href="#carouselExampleControls"  role="button" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="sr-only">Previous</span>
                </a>
                <a className="carousel-control-next" href="#carouselExampleControls" role="button" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="sr-only">Next</span>
                </a>
                </div>
            </div>
            </div>
            <div className="container my-7">
            <div className="row">
                <div className="col-md-4">
                <img src="https://cdn.jsdelivr.net/gh/cooodingLab/2025React_week2-2_images@master/index-4-1.png" alt="" style={{
                    width: "48px",
                    height: "48px",
                    objectFit: "cover",
                }} />
                <h4 className="mt-4">溫柔照護</h4>
                <p className="text-muted">像家人般細膩呵護，以緩慢節奏撫平貓咪情緒。在純淨的冷色調空間中，給予愛寵最溫馨的安全感。</p>
                </div>
                <div className="col-md-4">
                <img src="https://cdn.jsdelivr.net/gh/cooodingLab/2025React_week2-2_images@master/index-4-2.png" alt="" style={{
                    width: "48px",      
                    height: "48px",
                    objectFit: "cover",
                }} />
                <h4 className="mt-4">專業服務</h4>
                <p className="text-muted">資深顧問團隊量身規劃，精準掌握不同品種的護理需求。從諮詢到美容，全程展現卓越的職人素養。</p>
                </div>
                <div className="col-md-4">
                <img src="https://cdn.jsdelivr.net/gh/cooodingLab/2025React_week2-2_images@master/index-4-3.png" alt="" style={{
                    width: "48px",
                    height: "48px",
                    objectFit: "cover",
                }} />
                <h4 className="mt-4">天然成分</h4>
                <p className="text-muted">嚴選全球有機良食與溫和洗劑，拒絕化學添加。堅持純淨配方，將天然修復力帶入愛寵的每一天。</p>
                </div>
            </div>
            </div>
            <div className="bg-light py-7">
            <div className="container">
                <div className="row justify-content-center">
                <div className="col-md-4 text-center">
                    <h3>定義頂級寵物生活新標準</h3>
                    <p className="text-muted">專注於高品質的溫柔照護與專業服務，我們以天然成分與科學護理為核心，守護每一份珍貴的信任。</p>
                    {/* <button className="btn btn-dark mt-4 rounded-0">Lorem ipsum</button> */}
                    <div className="btn btn-dark mt-4 rounded-0">歡迎洽詢</div>
                </div>
                </div>
            </div>
            </div>
        </>
    )
}

export default Home;