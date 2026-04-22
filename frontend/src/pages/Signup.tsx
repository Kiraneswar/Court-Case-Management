import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      await api.post('/auth/signup', { name, email, password });
      setSuccess('Account created successfully! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to create account.');
    }
  };

  return (
    <div className="min-h-screen bg-brown-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-brown-900 mb-2">Create Account</h1>
            <p className="text-brown-600">Join Court Case Management System</p>
          </div>
          {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">{error}</div>}
          {success && <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg text-sm">{success}</div>}
          <form onSubmit={handleSignup} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-brown-900 mb-1">Full Name</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-lg border border-brown-200 focus:ring-2 focus:ring-brown-500 focus:border-brown-500 outline-none transition-all"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-brown-900 mb-1">Email</label>
              <input
                type="email"
                className="w-full px-4 py-3 rounded-lg border border-brown-200 focus:ring-2 focus:ring-brown-500 focus:border-brown-500 outline-none transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-brown-900 mb-1">Password</label>
              <input
                type="password"
                className="w-full px-4 py-3 rounded-lg border border-brown-200 focus:ring-2 focus:ring-brown-500 focus:border-brown-500 outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-brown-600 hover:bg-brown-700 text-white font-medium py-3 rounded-lg transition-colors"
            >
              Sign Up
            </button>
          </form>
          <div className="mt-6 text-center text-sm text-brown-600">
            Already have an account? <Link to="/login" className="text-brown-800 font-semibold hover:underline">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
