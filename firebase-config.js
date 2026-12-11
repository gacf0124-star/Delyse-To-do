/* Cấu hình Firebase cho Delyse Worker – file này do bạn tự sửa trên GitHub.
   Cách dán:
   1. Firebase Console → ⚙ Settings → General → kéo xuống "Your apps" → chọn app Web (</>).
   2. Ở "SDK setup and configuration" chọn "Config", sao chép phần { apiKey: …, appId: … }.
   3. Trên GitHub mở file này → bấm ✏️ (Edit) → thay chữ null ở dòng cuối bằng phần vừa sao chép → Commit changes.
   Kết quả trông như sau:
   window.DELYSE_FIREBASE = {
     apiKey: "AIza…",
     authDomain: "delyse-wallet.firebaseapp.com",
     projectId: "delyse-wallet",
     storageBucket: "delyse-wallet.firebasestorage.app",
     messagingSenderId: "123…",
     appId: "1:123…:web:abc…"
   };
   Bắt buộc phải có cấu hình này: app chỉ đăng nhập bằng tài khoản Firebase (đã bỏ tài khoản quản trị nội bộ).
   apiKey của Firebase web được phép công khai; hãy giới hạn nó trong Google Cloud (theo tên miền và theo API).
   Các bản cập nhật app sau này KHÔNG gửi kèm file này, nên cấu hình của bạn không bị ghi đè. */
window.DELYSE_FIREBASE = {
  apiKey: "AIzaSyCJ3ereNHrPKcTX5LCqGX9DZIFuzzHKY6k",
  authDomain: "delyse-wallet.firebaseapp.com",
  projectId: "delyse-wallet",
  storageBucket: "delyse-wallet.firebasestorage.app",
  messagingSenderId: "617442993729",
  appId: "1:617442993729:web:951b3199996cde066688c0",
  databaseURL: "https://delyse-wallet-default-rtdb.asia-southeast1.firebasedatabase.app"
};
