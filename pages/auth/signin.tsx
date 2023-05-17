import React, { useState } from "react";
import { useRouter } from 'next/router';
import { supabase } from "@/lib/supabase";
import styles from '@/styles/signin.module.scss';

const SignIn: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
    } else if (data) {
      setMessage("Signed in successfully!");
      console.log(supabase.auth)

      // You can redirect the user to another page here
      {/* router.push("/"); */}
    }

    setLoading(false);
  };

  return (

    <div className={styles.backgroundContainer}>
      <div className={styles.formContainer}>
        <h2 className={styles.formTitle}>Sign In</h2>
        <form className={styles.form} onSubmit={handleSignIn}>
          <input
            className={styles.input}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className={styles.button} type="submit" disabled={loading}>
            {loading ? "Loading..." : "Sign In"}
          </button>
        </form>
        {message && <p>{message}</p>}
      </div>
    </div>
  );
};

export default SignIn;
