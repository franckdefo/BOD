import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputEmailWrapper from '../../components/form/InputEmailWrapper';
import InputPasswordWrapper from '../../components/form/InputPasswordWrapper';
import ButtonWrapper from '../../components/form/ButtonWrapper';


const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};

    if (!email.includes('@')) newErrors.email = 'Invalid email';
    if (password.length < 6) newErrors.password = 'Minimum 6 characters required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log({ email, password });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white shadow-xl rounded-2xl p-10 space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800">Welcome Back</h2>
          <p className="text-sm text-gray-500 mt-2">Please sign in to your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <InputEmailWrapper value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
          <InputPasswordWrapper value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />

          <ButtonWrapper type="submit">Sign In</ButtonWrapper>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
