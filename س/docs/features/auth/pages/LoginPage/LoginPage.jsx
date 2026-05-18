import React from 'react';
import AuthLayout from '../../../../components/Layouts/AuthLayout/AuthLayout';
import LoginForm from '../../containers/LoginForm/LoginForm';

const LoginPage = () => {
  return (
    // نغلف النموذج بالقالب الرئيسي الموحد
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  );
};

export default LoginPage;