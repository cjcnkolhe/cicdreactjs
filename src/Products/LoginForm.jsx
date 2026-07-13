import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    const { username, password } = data;

    // Example hardcoded credentials
    const validUsername = 'admin';
    const validPassword = '1234';

    if (username === validUsername && password === validPassword) {
      localStorage.setItem('username', username);
      localStorage.setItem('password', password);
      navigate('/viewproduct');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4" style={{ backgroundColor: '#fff176', width: '22rem' }}>
        <h4 className="card-title text-center mb-3">Login</h4>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              className="form-control"
              {...register('username', { required: true })}
            />
            {errors.username && <small className="text-danger">Username is required</small>}
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              {...register('password', { required: true })}
            />
            {errors.password && <small className="text-danger">Password is required</small>}
          </div>
          <button type="submit" className="btn btn-dark w-100">Login</button>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;