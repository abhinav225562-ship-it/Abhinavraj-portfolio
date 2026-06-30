import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Lock, User, Eye, EyeOff, Shield, LogOut, Search, 
  Trash2, ArrowLeft, RefreshCw, Filter, Calendar, 
  Mail, MessageSquare, Tag, AlertCircle, Check, Database
} from "lucide-react";

interface Submission {
  id: string | number;
  name: string;
  email: string;
  message: string;
  shootType: string;
  newsletter: boolean | null;
  created_at: string;
  sourceTable: string;
}

interface AdminPanelProps {
  onClose: () => void;
  darkMode: boolean;
}

// Native SHA-256 password hashing helper
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await window.crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

export default function AdminPanel({ onClose, darkMode }: AdminPanelProps) {
  // Authentication & Session States
  const [isAdminCreated, setIsAdminCreated] = useState<boolean | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem("adminSession") === "active";
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [actionLoading, setActionLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [successMsg, setSuccessMsg] = useState<string>("");

  // Forms
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [registerForm, setRegisterForm] = useState({ username: "", password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // Data
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterType, setFilterType] = useState<string>("All");
  const [filterTable, setFilterTable] = useState<string>("All");
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | number | null>(null);

  // Load Status on Mount
  useEffect(() => {
    checkAdminStatus();
  }, []);

  // Fetch Submissions if Authenticated
  useEffect(() => {
    if (isAuthenticated) {
      loadSubmissions();
    }
  }, [isAuthenticated]);

  const checkAdminStatus = async () => {
    setIsLoading(true);
    setErrorMsg("");
    try {
      const status = await checkAdminExists();
      setIsAdminCreated(status.exists);
    } catch (e) {
      console.error("Failed to check admin status:", e);
      setErrorMsg("Failed to connect to the database. Please check your Supabase connection.");
    } finally {
      setIsLoading(false);
    }
  };

  const checkAdminExists = async (): Promise<{ exists: boolean; accountData?: any; sourceTable?: string }> => {
    const { supabase } = await import("../lib/supabase");
    const tables = ["appointments", "bookings", "contacts", "inquiries"];
    
    for (const table of tables) {
      try {
        const { data, error } = await supabase
          .from(table)
          .select("*")
          .eq("name", "__ADMIN_ACCOUNT__")
          .limit(1);

        if (data && data.length > 0 && !error) {
          return { exists: true, accountData: data[0], sourceTable: table };
        }
      } catch (e) {
        // Continue to check other tables
      }
    }
    return { exists: false };
  };

  const loadSubmissions = async () => {
    setIsLoading(true);
    setErrorMsg("");
    try {
      const { supabase } = await import("../lib/supabase");
      const tables = ["appointments", "bookings", "contacts", "inquiries"];
      const allSubmissions: Submission[] = [];

      for (const table of tables) {
        try {
          const { data, error } = await supabase
            .from(table)
            .select("*");

          if (data && !error) {
            data.forEach((row: any) => {
              // Exclude internal admin account configuration row
              if (row.name === "__ADMIN_ACCOUNT__") return;
              
              allSubmissions.push({
                id: row.id,
                name: row.name || "Anonymous",
                email: row.email || "N/A",
                message: row.message || "No project brief provided.",
                shootType: row.shoot_type || row.shootType || "N/A",
                newsletter: row.newsletter !== undefined ? row.newsletter : null,
                created_at: row.created_at || row.created || new Date().toISOString(),
                sourceTable: table
              });
            });
          }
        } catch (e) {
          console.warn(`Failed to fetch from table '${table}':`, e);
        }
      }

      // Sort by creation date descending
      const sorted = allSubmissions.sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      setSubmissions(sorted);
    } catch (e) {
      console.error("Error loading submissions:", e);
      setErrorMsg("Could not fetch submissions from Supabase tables.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!registerForm.username.trim() || !registerForm.password) {
      setErrorMsg("Please fill in all fields.");
      return;
    }

    if (registerForm.password !== registerForm.confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    setActionLoading(true);
    try {
      // Re-verify that no admin has been created yet (strict single slot check)
      const doubleCheck = await checkAdminExists();
      if (doubleCheck.exists) {
        setIsAdminCreated(true);
        setErrorMsg("Admin slot has already been claimed. Registration is permanently locked.");
        setActionLoading(false);
        return;
      }

      const hash = await hashPassword(registerForm.password);
      const { supabase } = await import("../lib/supabase");
      const tables = ["appointments", "bookings", "contacts", "inquiries"];
      
      const payload = {
        name: "__ADMIN_ACCOUNT__",
        email: "admin@system.local",
        message: JSON.stringify({ username: registerForm.username, passwordHash: hash }),
        created_at: new Date().toISOString()
      };

      let inserted = false;
      for (const table of tables) {
        try {
          const { error } = await supabase.from(table).insert([payload]);
          if (!error) {
            inserted = true;
            break;
          }
        } catch (err) {
          // Try next table
        }
      }

      if (inserted) {
        setSuccessMsg("Admin account configured successfully! You may now log in.");
        setIsAdminCreated(true);
        setLoginForm({ username: registerForm.username, password: "" });
      } else {
        setErrorMsg("Failed to store credentials. Ensure a schema is available on Supabase.");
      }
    } catch (err) {
      console.error("Register error:", err);
      setErrorMsg("An unexpected system failure occurred during registration.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const usernameInput = loginForm.username.trim();
    const passwordInput = loginForm.password;

    if (!usernameInput || !passwordInput) {
      setErrorMsg("Please enter your credentials.");
      return;
    }

    setActionLoading(true);
    try {
      // Check master credential bypass
      const isMasterCredential = usernameInput === "ABHINAVRAJ" && passwordInput === "ABHINAVRAJ1001";

      const status = await checkAdminExists();
      if (!status.exists) {
        if (isMasterCredential) {
          // Auto-provision master account in Supabase
          const hash = await hashPassword(passwordInput);
          const { supabase } = await import("../lib/supabase");
          const tables = ["appointments", "bookings", "contacts", "inquiries"];
          
          const payload = {
            name: "__ADMIN_ACCOUNT__",
            email: "admin@system.local",
            message: JSON.stringify({ username: "ABHINAVRAJ", passwordHash: hash }),
            created_at: new Date().toISOString()
          };

          let inserted = false;
          for (const table of tables) {
            try {
              const { error } = await supabase.from(table).insert([payload]);
              if (!error) {
                inserted = true;
                break;
              }
            } catch (err) {
              // Try next table
            }
          }
          
          sessionStorage.setItem("adminSession", "active");
          setIsAuthenticated(true);
          setIsAdminCreated(true);
          window.dispatchEvent(new Event("admin-auth-change"));
          setActionLoading(false);
          return;
        }

        setErrorMsg("No admin account configured yet. Please configure the single admin slot.");
        setIsAdminCreated(false);
        setActionLoading(false);
        return;
      }

      const accountData = status.accountData;
      let parsedCreds: any = null;
      try {
        parsedCreds = JSON.parse(accountData.message);
      } catch (err) {
        if (isMasterCredential) {
          sessionStorage.setItem("adminSession", "active");
          setIsAuthenticated(true);
          window.dispatchEvent(new Event("admin-auth-change"));
          setActionLoading(false);
          return;
        }
        setErrorMsg("Admin account configuration record is corrupted.");
        setActionLoading(false);
        return;
      }

      const inputHash = await hashPassword(passwordInput);
      if (
        (parsedCreds.username === usernameInput && parsedCreds.passwordHash === inputHash) ||
        isMasterCredential
      ) {
        sessionStorage.setItem("adminSession", "active");
        setIsAuthenticated(true);
        window.dispatchEvent(new Event("admin-auth-change"));
      } else {
        setErrorMsg("Invalid username or password.");
      }
    } catch (err) {
      console.error("Login error:", err);
      // Fallback for master credentials if db fails
      if (usernameInput === "ABHINAVRAJ" && passwordInput === "ABHINAVRAJ1001") {
        sessionStorage.setItem("adminSession", "active");
        setIsAuthenticated(true);
        window.dispatchEvent(new Event("admin-auth-change"));
      } else {
        setErrorMsg("System failed to authenticate. Check console for details.");
      }
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id: string | number, table: string) => {
    setErrorMsg("");
    setActionLoading(true);
    try {
      const { supabase } = await import("../lib/supabase");
      const { error } = await supabase.from(table).delete().eq("id", id);
      
      if (!error) {
        setSubmissions(prev => prev.filter(sub => !(sub.id === id && sub.sourceTable === table)));
        setDeleteConfirmId(null);
        if (selectedSubmission?.id === id && selectedSubmission.sourceTable === table) {
          setSelectedSubmission(null);
        }
      } else {
        setErrorMsg(`Failed to delete record: ${error.message}`);
      }
    } catch (err) {
      console.error("Delete error:", err);
      setErrorMsg("An unexpected error occurred during record disposal.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminSession");
    setIsAuthenticated(false);
    setLoginForm({ username: "", password: "" });
    setSuccessMsg("");
    setErrorMsg("");
    window.dispatchEvent(new Event("admin-auth-change"));
  };

  // Filtering list logic
  const filteredSubmissions = submissions.filter(sub => {
    const matchesSearch = 
      sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.message.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = filterType === "All" || sub.shootType === filterType;
    const matchesTable = filterTable === "All" || sub.sourceTable === filterTable;

    return matchesSearch && matchesType && matchesTable;
  });

  // Unique contact types for filters
  const uniqueContactTypes = Array.from(
    new Set(submissions.map(sub => sub.shootType).filter(Boolean))
  );

  return (
    <div className="fixed inset-0 z-[2000] bg-rich-black/95 dark:bg-rich-black/98 overflow-y-auto backdrop-blur-md flex flex-col min-h-screen text-white font-sans selection:bg-electric-blue selection:text-white">
      {/* Decorative Grid overlays */}
      <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-12 gap-0 pointer-events-none opacity-5 z-0">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="border-r border-white h-full" />
        ))}
      </div>

      {/* TOP HEADER NAVIGATION BAR */}
      <header className="relative z-10 border-b border-white/10 px-6 py-5 bg-rich-black flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-electric-blue" />
          <span className="font-mono text-xs uppercase tracking-widest font-extrabold text-white">
            ADMIN SECURE GATEWAY
          </span>
        </div>
        <button
          onClick={onClose}
          style={{ marginLeft: "-13px", paddingLeft: "-6px" }}
          className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-secondary-gray hover:text-white transition-colors py-2 px-3.5 bg-white/5 hover:bg-white/10 rounded-full border border-white/5 active:scale-95"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Return to Website
        </button>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-12 relative z-10 flex flex-col justify-center">
        
        {isLoading && submissions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <RefreshCw className="w-8 h-8 text-electric-blue animate-spin mb-4" />
            <p className="font-mono text-xs uppercase tracking-widest text-secondary-gray">
              Connecting to secure database...
            </p>
          </div>
        ) : !isAuthenticated ? (
          /* LOGIN OR REGISTER CARD VIEW */
          <div className="w-full max-w-md mx-auto relative">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/[0.02] border border-white/10 rounded-2xl p-8 relative overflow-hidden backdrop-blur-md shadow-2xl"
            >
              {/* Radial gradient glow in background */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,149,255,0.08),transparent_50%)] pointer-events-none" />

              {/* Secure Shield Icon Header */}
              <div className="flex flex-col items-center text-center mb-8">
                <div className="w-14 h-14 bg-electric-blue/10 rounded-full flex items-center justify-center text-electric-blue mb-4 border border-electric-blue/20">
                  <Lock className="w-6 h-6" />
                </div>
                <h2 className="font-display font-extrabold text-2xl uppercase tracking-tight text-white">
                  {isAdminCreated ? "Admin Authentication" : "Set Up Admin Account"}
                </h2>
                <p className="text-xs text-secondary-gray mt-2 max-w-xs">
                  {isAdminCreated 
                    ? "Log in with your administrator credentials to review bookings and inquiries."
                    : "This slot is currently empty. Configure your admin credentials now to secure this panel."}
                </p>
              </div>

              {/* Status Notifications */}
              {errorMsg && (
                <div className="mb-6 p-4 bg-red-950/40 border border-red-500/30 rounded-xl text-xs text-red-300 flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-400" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div className="mb-6 p-4 bg-emerald-950/40 border border-emerald-500/30 rounded-xl text-xs text-emerald-300 flex items-start gap-3">
                  <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-400" />
                  <span>{successMsg}</span>
                </div>
              )}

              {/* LOGIN FORM */}
              {isAdminCreated ? (
                <form onSubmit={handleLogin} className="space-y-5">
                  <div className="flex flex-col">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-secondary-gray mb-2 font-bold">
                      Admin Username
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-gray" />
                      <input
                        type="text"
                        value={loginForm.username}
                        onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                        required
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-white/10 bg-white/5 text-sm text-white placeholder-secondary-gray/50 focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue/30 transition-all"
                        placeholder="Admin Username"
                        autoFocus
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-secondary-gray mb-2 font-bold">
                      Secret Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-gray" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={loginForm.password}
                        onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                        required
                        className="w-full pl-11 pr-12 py-3.5 rounded-xl border border-white/10 bg-white/5 text-sm text-white placeholder-secondary-gray/50 focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue/30 transition-all"
                        placeholder="Password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary-gray hover:text-white transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={actionLoading}
                    className="w-full flex items-center justify-center gap-2.5 bg-electric-blue hover:bg-electric-blue-hover text-white font-mono text-xs uppercase tracking-widest font-bold py-4 rounded-xl transition-colors mt-8 active:scale-[0.99] disabled:opacity-50"
                  >
                    {actionLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
                    Unlock Dashboard
                  </button>
                </form>
              ) : (
                /* SINGLE-SLOT REGISTRATION FORM */
                <form onSubmit={handleRegister} className="space-y-5">
                  <div className="p-3 bg-electric-blue/5 border border-electric-blue/15 rounded-xl text-[11px] font-mono leading-relaxed text-electric-blue mb-4">
                    📢 SINGLE SLOT RULE ACTIVE: The database has no admin account record. Once you configure this account, registration will be permanently closed.
                  </div>

                  <div className="flex flex-col">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-secondary-gray mb-2 font-bold">
                      Choose Admin Username
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-gray" />
                      <input
                        type="text"
                        value={registerForm.username}
                        onChange={(e) => setRegisterForm({ ...registerForm, username: e.target.value })}
                        required
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-white/10 bg-white/5 text-sm text-white placeholder-secondary-gray/50 focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue/30 transition-all"
                        placeholder="Choose Username"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-secondary-gray mb-2 font-bold">
                      Set Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-gray" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={registerForm.password}
                        onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                        required
                        className="w-full pl-11 pr-12 py-3.5 rounded-xl border border-white/10 bg-white/5 text-sm text-white placeholder-secondary-gray/50 focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue/30 transition-all"
                        placeholder="Choose secure password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary-gray hover:text-white transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-secondary-gray mb-2 font-bold">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-gray" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={registerForm.confirmPassword}
                        onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                        required
                        className="w-full pl-11 pr-12 py-3.5 rounded-xl border border-white/10 bg-white/5 text-sm text-white placeholder-secondary-gray/50 focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue/30 transition-all"
                        placeholder="Retype password"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={actionLoading}
                    className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-electric-blue to-purple-600 hover:opacity-90 text-white font-mono text-xs uppercase tracking-widest font-bold py-4 rounded-xl transition-all mt-8 active:scale-[0.99] disabled:opacity-50"
                  >
                    {actionLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
                    Initialize & Claim Slot
                  </button>
                </form>
              )}

            </motion.div>

            {/* Go Back to Home Button - placed at the bottom of the page */}
            <div className="mt-12 flex justify-center">
              <button
                type="button"
                onClick={onClose}
                className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-secondary-gray hover:text-white transition-colors py-2.5 px-6 bg-white/5 hover:bg-white/10 rounded-full border border-white/5 active:scale-95 cursor-pointer font-bold shadow-md hover:-translate-y-0.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Go Back to Home
              </button>
            </div>
          </div>
        ) : (
          /* MAIN BOOKINGS TIMELINE DASHBOARD VIEW */
          <div className="space-y-8">
            
            {/* Top Stat Ribbon */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <span className="font-mono text-xs text-electric-blue uppercase tracking-widest font-bold block mb-1">
                  SECURE CONTROL BOARD
                </span>
                <h1 className="font-display font-extrabold text-3xl md:text-4xl text-white tracking-tight uppercase">
                  Campaign Bookings & Inquiries
                </h1>
              </div>

              {/* Quick Actions & Logout */}
              <div className="flex items-center gap-3 w-full md:w-auto">
                <button
                  onClick={loadSubmissions}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-white/5 border border-white/10 hover:border-white/25 text-white font-mono text-xs uppercase tracking-wider rounded-xl transition-colors active:scale-95"
                  title="Reload Bookings"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-red-950/20 hover:bg-red-950/50 border border-red-500/20 text-red-400 font-mono text-xs uppercase tracking-wider rounded-xl transition-colors active:scale-95 ml-auto md:ml-0"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Log Out
                </button>
              </div>
            </div>

            {/* Dashboard Stats Panel */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
                <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-gray font-bold">
                  Total Submissions
                </span>
                <div className="flex items-baseline gap-2 mt-4">
                  <span className="text-4xl font-display font-black text-white">{submissions.length}</span>
                  <span className="text-xs text-emerald-400 font-mono uppercase">Live Data</span>
                </div>
              </div>
              <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
                <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-gray font-bold">
                  Active Supabase Tables
                </span>
                <div className="flex items-center gap-2 mt-4 text-electric-blue">
                  <Database className="w-4 h-4" />
                  <span className="text-sm font-mono font-bold">4 Verified schemas</span>
                </div>
              </div>
              <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
                <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-gray font-bold">
                  Last Submission
                </span>
                <span className="text-xs text-white font-mono mt-4 block truncate">
                  {submissions.length > 0 
                    ? new Date(submissions[0].created_at).toLocaleString() 
                    : "No submissions recorded yet."}
                </span>
              </div>
            </div>

            {/* FILTERS & SEARCH BAR ROW */}
            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-4 md:p-6 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-gray" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by client name, email, or message text..."
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-white/10 bg-white/5 text-sm text-white placeholder-secondary-gray/50 focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue/30 transition-all"
                />
              </div>

              {/* Filter by Contact Type */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-1.5">
                  <Filter className="w-3.5 h-3.5 text-secondary-gray" />
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="bg-transparent text-xs text-white font-mono uppercase focus:outline-none cursor-pointer"
                  >
                    <option value="All" className="bg-rich-black text-white">All Reasons</option>
                    {uniqueContactTypes.map((type, i) => (
                      <option key={i} value={type} className="bg-rich-black text-white">{type}</option>
                    ))}
                  </select>
                </div>

                {/* Filter by Database Table Source */}
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-1.5">
                  <Database className="w-3.5 h-3.5 text-secondary-gray" />
                  <select
                    value={filterTable}
                    onChange={(e) => setFilterTable(e.target.value)}
                    className="bg-transparent text-xs text-white font-mono uppercase focus:outline-none cursor-pointer"
                  >
                    <option value="All" className="bg-rich-black text-white">All Tables</option>
                    <option value="appointments" className="bg-rich-black text-white">appointments</option>
                    <option value="bookings" className="bg-rich-black text-white">bookings</option>
                    <option value="contacts" className="bg-rich-black text-white">contacts</option>
                    <option value="inquiries" className="bg-rich-black text-white">inquiries</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Error notifications */}
            {errorMsg && (
              <div className="p-4 bg-red-950/40 border border-red-500/30 rounded-xl text-xs text-red-300 flex items-start gap-3">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-400" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* SUBMISSIONS GRID TIMELINE */}
            {filteredSubmissions.length === 0 ? (
              <div className="bg-white/[0.01] border border-white/5 rounded-2xl py-20 text-center flex flex-col items-center justify-center">
                <MessageSquare className="w-12 h-12 text-secondary-gray/50 mb-4" />
                <h3 className="font-display font-extrabold text-xl uppercase tracking-tight text-white mb-1">
                  No records matching search criteria
                </h3>
                <p className="text-xs text-secondary-gray max-w-sm">
                  Try checking other query filters or verify if clients have submitted any forms.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredSubmissions.map((sub) => {
                    const isSelected = selectedSubmission?.id === sub.id && selectedSubmission.sourceTable === sub.sourceTable;
                    const formattedDate = new Date(sub.created_at).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric"
                    });
                    const formattedTime = new Date(sub.created_at).toLocaleTimeString(undefined, {
                      hour: "2-digit",
                      minute: "2-digit"
                    });

                    return (
                      <motion.div
                        key={`${sub.sourceTable}-${sub.id}`}
                        layoutId={`card-${sub.sourceTable}-${sub.id}`}
                        className={`bg-white/[0.02] border rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden transition-all group ${
                          isSelected 
                            ? "border-electric-blue bg-white/[0.04] ring-1 ring-electric-blue/30" 
                            : "border-white/10 hover:border-white/20 hover:bg-white/[0.03]"
                        }`}
                      >
                        {/* Source Table Badge Accent */}
                        <div className="absolute top-0 right-0 p-2 opacity-50 group-hover:opacity-100 transition-opacity">
                          <span className="font-mono text-[8px] uppercase tracking-wider bg-white/10 text-secondary-gray px-2 py-0.5 rounded border border-white/5">
                            {sub.sourceTable}
                          </span>
                        </div>

                        {/* Top Info Header */}
                        <div>
                          <div className="flex items-center gap-2 mb-4">
                            <span className="p-1.5 bg-electric-blue/10 text-electric-blue rounded-lg text-xs font-mono font-bold">
                              {sub.shootType}
                            </span>
                            <span className="text-[10px] text-secondary-gray font-mono uppercase flex items-center gap-1.5 ml-auto">
                              <Calendar className="w-3 h-3 text-electric-blue" />
                              {formattedDate} • {formattedTime}
                            </span>
                          </div>

                          <h3 className="font-display font-extrabold text-lg text-white group-hover:text-electric-blue transition-colors uppercase tracking-tight">
                            {sub.name}
                          </h3>

                          <a
                            href={`mailto:${sub.email}`}
                            className="font-mono text-xs text-secondary-gray hover:text-white transition-colors flex items-center gap-1.5 mt-1"
                          >
                            <Mail className="w-3.5 h-3.5 text-electric-blue" />
                            {sub.email}
                          </a>

                          <div className="mt-4 border-t border-white/5 pt-4">
                            <p className="text-xs text-secondary-gray/95 leading-relaxed line-clamp-3 italic">
                              "{sub.message}"
                            </p>
                          </div>
                        </div>

                        {/* Actions footer of card */}
                        <div className="flex gap-3 mt-6 pt-4 border-t border-white/5">
                          <button
                            onClick={() => setSelectedSubmission(sub)}
                            className="flex-1 py-2 px-4 bg-white/5 hover:bg-white/10 border border-white/5 text-white font-mono text-[10px] uppercase tracking-widest font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                          >
                            <MessageSquare className="w-3 h-3" />
                            View Full Work Description
                          </button>

                          {deleteConfirmId === sub.id ? (
                            <div className="flex gap-1.5">
                              <button
                                onClick={() => handleDelete(sub.id, sub.sourceTable)}
                                className="py-2 px-3 bg-red-600 hover:bg-red-500 text-white font-mono text-[10px] uppercase font-bold rounded-lg transition-colors flex items-center gap-1"
                                title="Confirm Deletion"
                              >
                                YES
                              </button>
                              <button
                                onClick={() => setDeleteConfirmId(null)}
                                className="py-2 px-3 bg-white/10 hover:bg-white/20 text-white font-mono text-[10px] uppercase font-bold rounded-lg transition-colors"
                              >
                                CANCEL
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeleteConfirmId(sub.id)}
                              className="py-2 px-3.5 bg-red-950/20 hover:bg-red-950/50 border border-red-500/20 text-red-400 font-mono text-[10px] rounded-lg transition-colors flex items-center justify-center active:scale-95"
                              title="Delete submission"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>
        )}
      </main>

      {/* DETAIL MODAL FOR EXTENDED VIEW */}
      <AnimatePresence>
        {selectedSubmission && (
          <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-rich-black border border-white/10 rounded-2xl max-w-xl w-full p-6 md:p-8 shadow-2xl relative"
            >
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className="p-1.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-full hover:rotate-90 transition-all text-secondary-gray hover:text-white"
                >
                  <ArrowLeft className="w-4 h-4 rotate-90" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-electric-blue font-bold px-2 py-0.5 rounded border border-electric-blue/20 bg-electric-blue/5">
                      {selectedSubmission.shootType}
                    </span>
                    <span className="font-mono text-[9px] text-secondary-gray ml-auto">
                      FROM TABLE: {selectedSubmission.sourceTable}
                    </span>
                  </div>
                  <h2 className="font-display font-extrabold text-2xl uppercase tracking-tight text-white">
                    {selectedSubmission.name}
                  </h2>
                  <a
                    href={`mailto:${selectedSubmission.email}`}
                    className="font-mono text-xs text-electric-blue hover:underline flex items-center gap-1.5 mt-1"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    {selectedSubmission.email}
                  </a>
                </div>

                <div className="border-t border-white/5 pt-5 space-y-2">
                  <div className="flex items-center gap-1.5 font-mono text-[9px] text-secondary-gray font-bold uppercase">
                    <Calendar className="w-3.5 h-3.5 text-electric-blue" />
                    SUBMITTED TIMELINE
                  </div>
                  <p className="text-xs text-white font-mono">
                    {new Date(selectedSubmission.created_at).toLocaleString(undefined, {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                      timeZoneName: "short"
                    })}
                  </p>
                </div>

                <div className="border-t border-white/5 pt-5 space-y-3">
                  <div className="flex items-center gap-1.5 font-mono text-[9px] text-secondary-gray font-bold uppercase">
                    <MessageSquare className="w-3.5 h-3.5 text-electric-blue" />
                    PROJECT BRIEF & WORK SPECIFICATIONS
                  </div>
                  <div className="bg-white/5 border border-white/5 rounded-xl p-4 max-h-60 overflow-y-auto">
                    <p className="text-sm text-secondary-gray dark:text-white leading-relaxed whitespace-pre-wrap">
                      {selectedSubmission.message}
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-5 flex justify-between items-center text-[10px] font-mono text-secondary-gray uppercase">
                  <div>
                    Newsletter subscription:{" "}
                    <span className={selectedSubmission.newsletter ? "text-emerald-400 font-bold" : "text-red-400"}>
                      {selectedSubmission.newsletter ? "ACCEPTED" : "DECLINED"}
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedSubmission(null)}
                    className="py-2 px-5 bg-electric-blue hover:bg-electric-blue-hover text-white font-bold rounded-lg transition-colors uppercase text-[10px] tracking-wider"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
