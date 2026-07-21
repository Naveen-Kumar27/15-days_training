import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, registerUser, clearAuthError } from "../redux/authSlice.js";
import { Button, Input } from "../components/UIComponents.jsx";
import axios from "axios";
import toast from "react-hot-toast";

// 1. LOGIN PAGE
export const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, error, loading } = useSelector((state) => state.auth);
  
  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    dispatch(clearAuthError());
    if (user) {
      navigate("/");
    }
  }, [user, navigate, dispatch]);

  const onSubmit = (data) => {
    dispatch(loginUser(data))
      .unwrap()
      .then(() => toast.success("Welcome to Ziva Cosmetics!"))
      .catch((err) => toast.error(err || "Login failed"));
  };

  return (
    <div className="max-w-md mx-auto bg-pink-100 rounded-3xl border border-[#E91E63]/10 shadow-xl p-8 space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-black bg-gradient-to-r from-primary to-[#B28FCE] bg-clip-text text-transparent uppercase tracking-wider">Ziva Beauty Login</h2>
        <p className="text-xs text-neutral-500">Unlock your signature luxury cosmetics experience</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input 
          label="Email Address" 
          placeholder="yourname@gmail.com" 
          error={errors.email?.message} 
          {...register("email", { 
            required: "Email is required", 
            pattern: { value: /^\S+@\S+$/i, message: "Invalid email address format" } 
          })} 
        />
        <Input 
          label="Password" 
          type="password" 
          placeholder="••••••••" 
          error={errors.password?.message} 
          {...register("password", { 
            required: "Password is required",
            minLength: { value: 6, message: "Password must be at least 6 characters" }
          })} 
        />

        <div className="text-right">
          <Link to="/forgot-password" className="text-xs text-[#E91E63] hover:underline font-semibold">Forgot Password?</Link>
        </div>

        <Button type="submit" variant="primary" className="w-full py-3.5" disabled={loading}>
          {loading ? "Signing In..." : "Sign In"}
        </Button>
      </form>

      <div className="text-center text-xs text-neutral-600 pt-4 border-t border-neutral-200">
        New to Ziva Cosmetics? <Link to="/signup" className="text-[#E91E63] hover:underline font-bold">Create Account</Link>
      </div>
    </div>
  );
};

// 2. SIGNUP PAGE
export const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch("password");

  useEffect(() => {
    dispatch(clearAuthError());
    if (user) {
      navigate("/");
    }
  }, [user, navigate, dispatch]);

  const onSubmit = (data) => {
    const { name, email, password } = data;
    dispatch(registerUser({ name, email, password }))
      .unwrap()
      .then(() => toast.success("Registration successful!"))
      .catch((err) => toast.error(err || "Signup failed"));
  };

  return (
    <div className="max-w-md mx-auto bg-pink-100 rounded-3xl border border-[#E91E63]/10 shadow-xl p-8 space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-black bg-gradient-to-r from-primary to-[#B28FCE] bg-clip-text text-transparent uppercase tracking-wider">Join Ziva Beauty</h2>
        <p className="text-xs text-neutral-500">Join and unlock organic cosmetics drop notifications</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input 
          label="Full Name" 
          placeholder="Jane Doe" 
          error={errors.name?.message} 
          {...register("name", { required: "Name is required" })} 
        />
        <Input 
          label="Email Address" 
          placeholder="name@example.com" 
          error={errors.email?.message} 
          {...register("email", { 
            required: "Email is required", 
            pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" } 
          })} 
        />
        <Input 
          label="Password" 
          type="password" 
          placeholder="••••••••" 
          error={errors.password?.message} 
          {...register("password", { 
            required: "Password is required",
            minLength: { value: 6, message: "Password must be at least 6 characters" }
          })} 
        />
        <Input 
          label="Confirm Password" 
          type="password" 
          placeholder="••••••••" 
          error={errors.confirmPassword?.message} 
          {...register("confirmPassword", { 
            required: "Please confirm your password",
            validate: (value) => value === password || "Passwords do not match"
          })} 
        />

        <Button type="submit" variant="primary" className="w-full py-3.5" disabled={loading}>
          {loading ? "Creating Account..." : "Create Account"}
        </Button>
      </form>

      <div className="text-center text-xs text-neutral-600 pt-4 border-t border-neutral-200">
        Already have an account? <Link to="/login" className="text-[#E91E63] hover:underline font-bold">Sign In</Link>
      </div>
    </div>
  );
};

// 3. FORGOT PASSWORD
export const ForgotPassword = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [sent, setSent] = React.useState(false);

  const onSubmit = async (data) => {
    try {
      await axios.post("/api/users/forgot-password", data);
      setSent(true);
      toast.success("Password reset email sent!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to submit reset link");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-pink-100 rounded-3xl border border-[#E91E63]/10 shadow-xl p-8 space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-xl font-black uppercase tracking-wider text-neutral-800">Recover Password</h2>
        <p className="text-xs text-neutral-500">Enter email to recover access to your Ziva dashboard</p>
      </div>

      {sent ? (
        <div className="text-center p-4 bg-green-50 rounded-xl space-y-2">
          <p className="text-xs text-green-700 font-semibold">Reset Link Sent Successfully!</p>
          <p className="text-[10px] text-neutral-400">Check your inbox/spam folder for recovery instructions.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input 
            label="Registered Email" 
            placeholder="name@domain.com" 
            error={errors.email?.message} 
            {...register("email", { 
              required: "Email is required", 
              pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" } 
            })} 
          />
          <Button type="submit" variant="primary" className="w-full py-3.5">
            Send Reset Instructions
          </Button>
        </form>
      )}

      <div className="text-center text-xs text-neutral-500">
        <Link to="/login" className="text-[#E91E63] hover:underline font-bold">Back to Login</Link>
      </div>
    </div>
  );
};

// 4. RESET PASSWORD
export const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      await axios.post(`/api/users/reset-password/${token}`, { password: data.password });
      toast.success("Password updated successfully!");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid or expired reset token");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-pink-100 rounded-3xl border border-[#E91E63]/10 shadow-xl p-8 space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-xl font-black uppercase tracking-wider text-neutral-800">Create New Password</h2>
        <p className="text-xs text-neutral-500">Please choose a secure and complex password</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input 
          label="New Password" 
          type="password" 
          placeholder="••••••••" 
          error={errors.password?.message} 
          {...register("password", { 
            required: "Password is required",
            minLength: { value: 6, message: "Password must be at least 6 characters" }
          })} 
        />
        <Input 
          label="Confirm Password" 
          type="password" 
          placeholder="••••••••" 
          error={errors.confirmPassword?.message} 
          {...register("confirmPassword", { 
            required: "Confirm password is required",
            validate: (value) => value === password || "Passwords do not match"
          })} 
        />

        <Button type="submit" variant="primary" className="w-full py-3.5">
          Save Password
        </Button>
      </form>
    </div>
  );
};
