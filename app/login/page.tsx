"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const supabase = createClient();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(params.get("error") ? "Email verification link invalid or expired. Please request a new one." : "");
  const [signedInEmail, setSignedInEmail] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo: `${window.location.origin}/auth/callback` }
        });
        if (error) throw error;
        setMessage("Registration submitted. Please check your email and open the verification link before signing in.");
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (!data.user?.email_confirmed_at) {
          await supabase.auth.signOut();
          throw new Error("Please verify your email before accessing WISTAB.");
        }
        setSignedInEmail(data.user.email ?? email);
        router.replace(params.get("next")?.startsWith("/") ? params.get("next")! : "/");
        router.refresh();
      }
    } catch (err) { setMessage(err instanceof Error ? err.message : "Authentication failed."); }
    finally { setBusy(false); }
  }
  async function signOut() {
    await supabase.auth.signOut();
    setSignedInEmail("");
    setMessage("You have been signed out.");
  }
  return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",background:"#f5f7fb",padding:20,fontFamily:"Arial,sans-serif"}}>
    <section style={{width:"100%",maxWidth:430,background:"white",padding:32,borderRadius:18,boxShadow:"0 12px 40px #14213d12"}}>
      <div style={{fontWeight:800,letterSpacing:2,color:"#172554"}}>WISTAB <span style={{color:"#2563eb"}}>ACCOUNT BOT</span></div>
      <h1 style={{fontSize:28,margin:"24px 0 8px"}}>{mode==="login"?"Welcome back":"Create your account"}</h1>
      <p style={{color:"#64748b",lineHeight:1.6}}>Secure account access for users worldwide. English and Roman Urdu supported.</p>
      <form onSubmit={submit} style={{display:"grid",gap:14,marginTop:22}}>
        <label style={{fontSize:13,fontWeight:600}}>Email address<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} style={field}/></label>
        <label style={{fontSize:13,fontWeight:600}}>Password<input required minLength={8} type="password" autoComplete={mode==="login"?"current-password":"new-password"} value={password} onChange={e=>setPassword(e.target.value)} style={field}/></label>
        <button disabled={busy} style={primary}>{busy?"Please wait...":mode==="login"?"Log in securely":"Create account"}</button>
      </form>
      <button onClick={()=>{setMode(mode==="login"?"signup":"login");setMessage("");}} style={switcher}>{mode==="login"?"New to WISTAB? Create an account":"Already registered? Log in"}</button>
      {message&&<p role="status" style={{background:"#eff6ff",color:"#1e40af",padding:12,borderRadius:9,fontSize:13,lineHeight:1.5}}>{message}</p>}
      {signedInEmail&&<button onClick={signOut} style={switcher}>Sign out {signedInEmail}</button>}
      <p style={{fontSize:11,color:"#94a3b8",lineHeight:1.5,marginTop:22}}>WISTAB will never ask for third-party passwords, OTPs or recovery codes. Account connections require official authorization.</p>
    </section>
  </main>;
}
const field: React.CSSProperties={display:"block",boxSizing:"border-box",width:"100%",padding:13,marginTop:7,border:"1px solid #dbe2ea",borderRadius:9,fontSize:15};
const primary: React.CSSProperties={padding:14,background:"#1d4ed8",color:"white",border:0,borderRadius:9,fontWeight:700,cursor:"pointer"};
const switcher: React.CSSProperties={display:"block",width:"100%",padding:12,marginTop:10,background:"transparent",border:0,color:"#1d4ed8",cursor:"pointer"};