<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SWUPPI ORDER</title>
  <style>
    * {margin:0;padding:0;box-sizing:border-box;font-family:Arial,sans-serif;}
    body {background:#0f0f0f;color:#fff;padding:15px;}

    /* === Loading Screen === */
    #loading {
      position: fixed;top:0;left:0;width:100%;height:100%;
      background:#0d1117;display:flex;flex-direction:column;
      justify-content:center;align-items:center;z-index:9999;overflow:hidden;
    }
    #loading::before {
      content:"";position:absolute;top:-50%;left:-50%;
      width:200%;height:200%;
      background:conic-gradient(from 0deg,#1da1f2,transparent,#00ffea,transparent,#1da1f2);
      animation:rotate 4s linear infinite;z-index:1;
    }
    #loading::after {
      content:"";position:absolute;inset:5px;
      background:#0d1117;z-index:2;
    }
    #loading-content {position:relative;z-index:3;text-align:center;}
    #loading img {
      width:120px;height:120px;border-radius:50%;
      border:3px solid #1da1f2;margin-bottom:20px;
      box-shadow:0 0 15px rgba(29,161,242,0.8);
    }
    #loading h1 {color:#1da1f2;font-size:22px;animation:pulse 1.5s infinite;}
    @keyframes rotate {0%{transform:rotate(0);}100%{transform:rotate(360deg);}}
    @keyframes pulse {0%{opacity:1;}50%{opacity:0.5;}100%{opacity:1;}}

    /* === Profile === */
    .profile {text-align:center;margin-bottom:20px;}
    .profile img {
      width:130px;height:130px;border-radius:50%;
      border:3px solid #1da1f2;margin-bottom:12px;
    }
    .name {
      font-size:22px;font-weight:bold;
      display:flex;justify-content:center;align-items:center;gap:6px;
    }
    .verified {
      display:inline-flex;align-items:center;justify-content:center;
      width:20px;height:20px;border-radius:50%;
      background:#1da1f2;color:#fff;font-size:12px;font-weight:bold;
      box-shadow:0 0 8px rgba(29,161,242,0.8);
    }

    /* === Card Style === */
    .card {
      background:#1a1a1a;border-radius:12px;
      padding:15px;margin-bottom:15px;text-align:center;
    }
    .card h3 {margin-bottom:10px;color:#4da6ff;font-size:15px;}
    .status {
      color:lime;font-weight:bold;margin-bottom:8px;
      display:flex;justify-content:center;align-items:center;gap:6px;
    }
    .partner-item {
      display:flex;justify-content:space-between;
      padding:6px 0;border-bottom:1px solid #333;
    }
    .partner-item:last-child {border-bottom:none;}
    .partner-item span {display:flex;align-items:center;gap:6px;}
    .about p,.contact p {font-size:14px;line-height:1.4em;color:#ccc;}
    .contact a {
      display:block;background:#1da1f2;color:#fff;text-decoration:none;
      padding:10px;border-radius:8px;margin-top:10px;transition:0.3s;
    }
    .contact a:hover {background:#0d8ddb;}
    canvas {margin-top:5px;}

    /* === Produk === */
    .products {display:grid;gap:15px;}
    .product-item {
      background:#141414;border:1px solid #1da1f2;border-radius:12px;
      padding:15px;text-align:center;transition:0.3s;
    }
    .product-item:hover {background:#1a1f2e;}
    .product-item img {
      width:100%;aspect-ratio:16/9;object-fit:cover;
      border-radius:10px;margin-bottom:10px;border:2px solid #1da1f2;
    }
    .product-name {
      font-size:16px;font-weight:bold;color:#4da6ff;
      display:flex;justify-content:center;align-items:center;gap:6px;margin-bottom:6px;
    }
    .product-item p {font-size:14px;color:#bbb;margin-bottom:10px;}
    .product-price {font-size:15px;font-weight:bold;color:#1da1f2;margin-bottom:10px;}
    .product-item a {
      display:inline-block;background:#1da1f2;color:#fff;
      padding:8px 14px;border-radius:6px;font-size:14px;text-decoration:none;
      transition:0.3s;
    }
    .product-item a:hover {background:#0d8ddb;}

    /* === Payment Section === */
    .payment-card {
      background:#141414;border:1px solid #1da1f2;
      border-radius:12px;padding:15px;margin-bottom:15px;text-align:center;
      box-shadow:0 0 12px rgba(29,161,242,0.2);
    }
    .payment-card h3 {color:#4da6ff;margin-bottom:10px;}
    .payment-card .number {font-size:20px;font-weight:bold;margin-bottom:6px;}
    .payment-card .name {
      font-size:15px;color:#ccc;display:flex;
      justify-content:center;align-items:center;gap:6px;
    }
    .footer {margin-top:15px;text-align:center;font-size:13px;color:#aaa;}
    .footer a {color:#4da6ff;text-decoration:none;font-weight:bold;}
  </style>
</head>
<body>

  <!-- Loading Screen -->
  <div id="loading">
    <div id="loading-content">
      <img src="https://files.catbox.moe/0znujt.png" alt="Logo">
      <h1>Loading Website...</h1>
    </div>
  </div>

  <!-- Profile -->
  <div class="profile">
    <img src="https://files.catbox.moe/meklax.jpg" alt="Profile">
    <div class="name">
    s w u p p i <span class="verified">✓</span>
    </div>
  </div>

  <!-- Grafik -->
  <div class="card">
    <h3>GRAFIK PENJUALAN</h3>
    <div class="status">▲ Naik</div>
    <canvas id="forexChart" height="200"></canvas>
  </div>

  <!-- Produk -->
  <div class="card products">
    <h3>APLIKASI BUG DARK VERSE</h3>
    <div class="product-item">
      <img src="https://files.catbox.moe/0znujt.png" alt="Script Premium">
      <div class="product-name">AKSES 1 BULAN <span class="verified">✓</span></div>
      <p>Aplikasi bug dark verse digunakan untuk merusak system whatsapp orang.</p>
      <div class="product-price">Rp 40.000</div>
      <a href="#">Beli Sekarang</a>
    </div>
    <div class="product-item">
      <img src="https://files.catbox.moe/0znujt.png" alt="Website Portfolio">
      <div class="product-name">AKSES PERMANEN <span class="verified">✓</span></div>
      <p>Aplikasi bug dark verse digunakan untuk merusak system whatsapp orang.</p>
      <div class="product-price">Rp 100.000</div>
      <a href="#">Beli Sekarang</a>
    </div>
    <div class="product-item">
      <img src="https://files.catbox.moe/0znujt.png" alt="Bot Telegram">
      <div class="product-name">AKSES RESELLER <span class="verified">✓</span></div>
      <p>Aplikasi bug dark verse digunakan untuk merusak system whatsapp orang.</p>
      <div class="product-price">Rp 160.000</div>
      <a href="#">Beli Sekarang</a>
    </div>
  </div>

  <!-- Partner -->
  <div class="card partners">
    <h3>REAL PARTNER</h3>
    <div class="owner"><span>@Swuppi2</span><span class="verified">✓</span></div>
    <div class="partner"><span>belum ada</span><span class="verified">✓</span></div>
    <div class="Friend"><span>@Cecebill</span><span class="verified">✓</span></div>
    <div class="akun ke 2"><span>@Davv005</span><span class="verified">✓</span></div>
    <div class="partner"><span>belum ada</span><span class="verified">✓</span></div>
    <div class="partner"><span>belum ada</span><span class="verified">✓</span></div>
  </div>

  <!-- Payment Section -->
  <h3 style="text-align:center;color:#4da6ff;margin:20px 0 10px;">PAYMENT</h3>
  <div class="payment-card">
    <h3>Dana</h3>
    <div class="number">083182788999</div>
    <div class="name">Name: Dahlia <span class="verified">✓</span></div>
  </div>
  
  <!-- Contact -->
  <div class="card contact">
    <h3>CONTACT OWNER</h3>
    <p>Jika ingin menghubungi CEO, silakan klik tombol di bawah ini:</p>
    <a href="mailto:anggaradaffa975.com">✉️ Kirim Email</a>
    <a href="https://t.me/Swuppi2" target="_blank">💬 Telegram</a>
  </div>

  <!-- Chart.js -->
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <script>
    // Auto hide loading
    window.addEventListener("load", () => {
      setTimeout(() => {
        document.getElementById("loading").style.display = "none";
      }, 3000);
    });

    const ctx = document.getElementById('forexChart').getContext('2d');
    const forexChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['01','02','03','04','05','06','07'],
        datasets: [{
          label: 'USD',
          data: [1.0850,1.0875,1.0900,1.0880,1.0920,1.0950,1.0980],
          borderColor:'lime',
          backgroundColor:'rgba(0,255,0,0.08)',
          borderWidth:2,
          tension:0.4,
          fill:true,
          pointRadius:0
        }]
      },
      options: {
        responsive:true,
        plugins:{legend:{display:false}},
        scales:{
          x:{grid:{color:'#333'},ticks:{color:'#aaa'}},
          y:{grid:{color:'#333'},ticks:{color:'#aaa'}}
        }
      }
    });
  </script>

</body>
</html>
