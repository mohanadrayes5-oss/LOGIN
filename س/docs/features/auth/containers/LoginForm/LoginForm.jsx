.auth-layout-wrapper {
  display: flex;
  min-height: 100vh;
  width: 100%;
  background-color: #f8fafc;
}

.auth-sidebar-panel {
  flex: 1;
  background: linear-gradient(135deg, #1e3a8a 0%, #0d9488 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #ffffff;
  padding: 2rem;
}

.auth-main-content {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
}

/* لتجاوب الشاشات الصغيرة (Mobile Responsive) */
@media (max-width: 768px) {
  .auth-layout-wrapper {
    flex-direction: column;
  }
  .auth-sidebar-panel {
    display: none; /* إخفاء البانل الجانبي في الهواتف لراحة المستخدم */
  }
}