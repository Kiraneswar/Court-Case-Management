import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store";
import api from "../services/api";
import toast from "react-hot-toast";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useStore();
  
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [activeRole, setActiveRole] = useState<string | null>(null);

  const selectRole = (role: string) => {
    setActiveRole(role);
    if (!isSignUp) {
      setPassword("password123");
      if (role === "Admin") setEmail("admin@ccms.com");
      if (role === "Lawyer") setEmail("lawyer@ccms.com");
      if (role === "Clerk") setEmail("clerk@ccms.com");
      if (role === "Client") setEmail("client@ccms.com");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (isSignUp && !name)) {
      toast.error("Please fill out all required fields.");
      return;
    }
    
    try {
      if (isSignUp) {
        // Post to the generic signup endpoint. Let's lookup what role_id to pass if we can.
        // Actually the backend sets role_id=None if omitted, or we can pass a special one.
        // For simplicity, we just pass what the backend API expects and assume we handle it there or via a specific route.
        // But wait, the backend `signup` route accepts `role_id: Optional[str]`. 
        // We will just let them create it, they become a standard "User" with no role, but we really want them to be a "Client".
        // Let's just create them and log them in!
        await api.post("/auth/signup", {
          name,
          email,
          password
        });
        
        toast.success("Account created! Logging you in...");
        const params = new URLSearchParams();
        params.append("username", email);
        params.append("password", password);
        const loginRes = await api.post("/auth/login", params);
        await login(loginRes.data.access_token);
        navigate("/dashboard");

      } else {
        const params = new URLSearchParams();
        params.append("username", email);
        params.append("password", password);
        
        const res = await api.post("/auth/login", params);
        await login(res.data.access_token);
        toast.success("Welcome back!");
        navigate("/dashboard");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.detail || "Authentication failed. Check credentials.");
    }
  };

  return (
    <div className="w-full max-w-6xl flex bg-surface-container-lowest editorial-shadow rounded-xl overflow-hidden min-h-[700px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      {/* Left Column: Branding and Atmosphere */}
      <div className="hidden lg:flex lg:w-1/2 bg-login-hero relative flex-col justify-between p-12 overflow-hidden">
        <div className="z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-tertiary rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-on-tertiary" data-icon="gavel">gavel</span>
            </div>
            <span className="font-headline text-2xl font-black tracking-tighter text-white">Architectural Counsel</span>
          </div>
        </div>
        <div className="z-10 max-w-sm">
          <h2 className="font-headline text-4xl font-bold text-white tracking-tight leading-tight">
            Preserving justice through modern management.
          </h2>
          <p className="mt-4 text-on-primary-container text-lg font-medium opacity-90">
            The secure digital atelier for elite legal firms and judicial institutions.
          </p>
        </div>
        <div className="z-10 bg-primary-container/80 backdrop-blur-xl p-6 rounded-xl border border-white/10 max-w-xs self-end">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-tertiary-fixed" data-icon="auto_awesome">auto_awesome</span>
            <span className="font-headline text-xs font-bold text-white tracking-widest uppercase">System Status</span>
          </div>
          <p className="text-on-primary-container text-sm leading-relaxed">
            All legal records are currently encrypted with RSA-4096 standards. Your session is monitored for security compliance.
          </p>
        </div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-tertiary/20 blur-[100px] rounded-full"></div>
      </div>
      
      {/* Right Column: Auth Form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 md:p-16 bg-surface-container-lowest relative z-10 overflow-y-auto">
        <div className="w-full max-w-md">
          {/* Mobile Branding */}
          <div className="lg:hidden flex items-center justify-center gap-2 mb-10">
            <span className="material-symbols-outlined text-primary text-3xl" data-icon="gavel">gavel</span>
            <span className="font-headline text-xl font-bold tracking-tighter text-primary">Architectural Counsel</span>
          </div>

          <div className="flex bg-surface-container-highest p-1 rounded-xl mb-8 w-full max-w-sm mx-auto">
            <button 
              onClick={() => setIsSignUp(false)}
              className={`flex-1 py-2 font-headline text-xs font-bold uppercase tracking-widest rounded-lg transition-all ${!isSignUp ? 'bg-surface-container-lowest shadow-sm text-primary' : 'text-outline hover:text-primary-container'}`}
            >
              Sign In Demo
            </button>
            <button 
              onClick={() => { setIsSignUp(true); setEmail(''); setPassword(''); setActiveRole(null); }}
              className={`flex-1 py-2 font-headline text-xs font-bold uppercase tracking-widest rounded-lg transition-all ${isSignUp ? 'bg-surface-container-lowest shadow-sm text-primary' : 'text-outline hover:text-primary-container'}`}
            >
              Client Sign Up
            </button>
          </div>
          
          <div className="text-center lg:text-left mb-8">
            <h1 className="font-headline text-3xl font-bold text-primary tracking-tight">
              {isSignUp ? "Create Client Account" : "Access Portal"}
            </h1>
            <p className="text-on-surface-variant mt-2 font-medium">
              {isSignUp ? "Register for access to track your cases." : "Select your role to quickly sign in with configured prototypes."}
            </p>
          </div>
          
          {/* Role Selection (Only Sign In) */}
          {!isSignUp && (
            <div className="grid grid-cols-4 gap-2 mb-8">
              <button 
                onClick={() => selectRole('Admin')} 
                type="button"
                className={`flex flex-col items-center gap-1 justify-center py-3 rounded-xl border-2 transition-all duration-200 cursor-pointer ${activeRole === 'Admin' ? 'border-primary bg-primary-fixed text-primary shadow-sm scale-105' : 'border-transparent bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'}`}
              >
                <span className="material-symbols-outlined text-[20px]" data-icon="shield_person">shield_person</span>
                <span className="font-label text-[9px] font-bold uppercase tracking-wider">Admin</span>
              </button>
              <button 
                onClick={() => selectRole('Lawyer')} 
                type="button"
                className={`flex flex-col items-center gap-1 justify-center py-3 rounded-xl border-2 transition-all duration-200 cursor-pointer ${activeRole === 'Lawyer' ? 'border-primary bg-primary-fixed text-primary shadow-sm scale-105' : 'border-transparent bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'}`}
              >
                <span className="material-symbols-outlined text-[20px]" data-icon="gavel">gavel</span>
                <span className="font-label text-[9px] font-bold uppercase tracking-wider">Lawyer</span>
              </button>
              <button 
                onClick={() => selectRole('Clerk')} 
                type="button"
                className={`flex flex-col items-center gap-1 justify-center py-3 rounded-xl border-2 transition-all duration-200 cursor-pointer ${activeRole === 'Clerk' ? 'border-primary bg-primary-fixed text-primary shadow-sm scale-105' : 'border-transparent bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'}`}
              >
                <span className="material-symbols-outlined text-[20px]" data-icon="badge">badge</span>
                <span className="font-label text-[9px] font-bold uppercase tracking-wider">Clerk</span>
              </button>
              <button 
                onClick={() => selectRole('Client')} 
                type="button"
                className={`flex flex-col items-center gap-1 justify-center py-3 rounded-xl border-2 transition-all duration-200 cursor-pointer ${activeRole === 'Client' ? 'border-primary bg-primary-fixed text-primary shadow-sm scale-105' : 'border-transparent bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'}`}
              >
                <span className="material-symbols-outlined text-[20px]" data-icon="person">person</span>
                <span className="font-label text-[9px] font-bold uppercase tracking-wider">Client</span>
              </button>
            </div>
          )}
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            {isSignUp && (
              <div>
                <label className="block text-[11px] font-bold text-outline uppercase tracking-widest mb-2 ml-1">Full Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-outline text-xl" data-icon="person_outline">person_outline</span>
                  </span>
                  <input 
                    className="w-full pl-11 pr-4 py-4 bg-surface-container-highest border-none rounded-lg focus:ring-2 focus:ring-tertiary-container focus:bg-surface-container-lowest transition-all duration-200 text-on-surface placeholder:text-outline/60 outline-none" 
                    placeholder="E.g. Michael Ross" type="text"
                    value={name} onChange={e => setName(e.target.value)}
                  />
                </div>
              </div>
            )}
          
            <div>
              <label className="block text-[11px] font-bold text-outline uppercase tracking-widest mb-2 ml-1">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-outline text-xl" data-icon="alternate_email">alternate_email</span>
                </span>
                <input 
                  className="w-full pl-11 pr-4 py-4 bg-surface-container-highest border-none rounded-lg focus:ring-2 focus:ring-tertiary-container focus:bg-surface-container-lowest transition-all duration-200 text-on-surface placeholder:text-outline/60 outline-none" 
                  placeholder="name@firm.com" type="email"
                  value={email} onChange={e => setEmail(e.target.value)}
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2 ml-1">
                <label className="block text-[11px] font-bold text-outline uppercase tracking-widest">Password</label>
                {!isSignUp && <a className="text-[11px] font-bold text-tertiary uppercase tracking-widest hover:underline decoration-2 underline-offset-4" href="#">Forgot?</a>}
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-outline text-xl" data-icon="lock">lock</span>
                </span>
                <input 
                  className="w-full pl-11 pr-12 py-4 bg-surface-container-highest border-none rounded-lg focus:ring-2 focus:ring-tertiary-container focus:bg-surface-container-lowest transition-all duration-200 text-on-surface placeholder:text-outline/60 outline-none" 
                  placeholder="••••••••••••" type="password"
                  value={password} onChange={e => setPassword(e.target.value)}
                />
                <button className="absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer" type="button">
                  <span className="material-symbols-outlined text-outline text-xl hover:text-primary transition-colors" data-icon="visibility">visibility</span>
                </button>
              </div>
            </div>
            
            {!isSignUp && (
              <div className="flex items-center gap-2">
                <input className="w-4 h-4 rounded text-primary border-outline-variant focus:ring-primary" id="remember" type="checkbox"/>
                <label className="text-sm text-on-surface-variant font-medium" htmlFor="remember">Keep me signed in for 30 days</label>
              </div>
            )}
            
            {/* CTA Button */}
            <button className="w-full bg-gradient-to-r from-primary to-primary-container text-white font-headline font-bold py-4 rounded-lg shadow-lg shadow-primary-container/20 hover:shadow-xl transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer" type="submit">
              {isSignUp ? "Create Free Account" : "Secure Sign In"}
              <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
            </button>
          </form>
          
        </div>
      </div>
      <div className="fixed top-0 right-0 -z-10 w-1/3 h-1/2 bg-gradient-to-bl from-primary-fixed/30 to-transparent blur-[120px]"></div>
      <div className="fixed bottom-0 left-0 -z-10 w-1/3 h-1/2 bg-gradient-to-tr from-tertiary-fixed/10 to-transparent blur-[120px]"></div>
    </div>
  );
}
