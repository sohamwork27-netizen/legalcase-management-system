import { IconCheck } from "@tabler/icons-react";
import { useState } from "react";
import {
  Link,
  useNavigate,
  useNavigation,
  useOutletContext,
} from "react-router";

import type { SiteLayoutOutletContext } from "@/components/site/SiteLayout";
import { Field, Input } from "@/components/site/ui";

export default function Login() {
  const nav = useNavigate();
  const navigation = useNavigation();
  const { completeLogin } = useOutletContext<SiteLayoutOutletContext>();
  const [role, setRole] = useState<"client" | "lawyer">("client");
  const isSigningIn = navigation.state !== "idle";
  return (
    <div className="legal-login-page">
      <section className="legal-login-modal" aria-labelledby="login-title">
        <div className="legal-login-banner" aria-hidden="true" />
        <form
          className="legal-login-form"
          onSubmit={(event) => {
            event.preventDefault();
            completeLogin(role);
            nav(role === "client" ? "/dashboard" : "/lawyer-dashboard");
          }}
        >
          <h1 id="login-title" className="legal-login-title">
            Welcome back
          </h1>
          <p className="legal-login-description">
            Sign in to manage your legal matters and consultations.
          </p>

          <div
            className="legal-login-tabs"
            data-role={role}
            role="group"
            aria-label="Account type"
          >
            <button
              type="button"
              className="legal-login-tab legal-login-tab--client"
              aria-pressed={role === "client"}
              onClick={() => setRole("client")}
            >
              Client
            </button>
            <button
              type="button"
              className="legal-login-tab legal-login-tab--lawyer"
              aria-pressed={role === "lawyer"}
              onClick={() => setRole("lawyer")}
            >
              Lawyer
            </button>
            <span className="legal-login-indicator" aria-hidden="true" />
          </div>

          <div className="legal-login-benefits">
            <span>Your legal workspace</span>
            <ul>
              <li>
                <span className="legal-login-check">
                  <IconCheck size={11} stroke={2.5} />
                </span>
                <span>Track your cases, hearings and legal notes.</span>
              </li>
              <li>
                <span className="legal-login-check">
                  <IconCheck size={11} stroke={2.5} />
                </span>
                <span>Book and manage consultations with lawyers.</span>
              </li>
            </ul>
          </div>

          <div className="legal-login-fields">
            <Field label="Email">
              <Input type="email" autoComplete="email" required />
            </Field>
            <Field label="Password">
              <Input type="password" autoComplete="current-password" required />
            </Field>
          </div>

          <div className="legal-login-footer">
            <span className="legal-login-footer-note">Secure sign in</span>
            <button
              type="submit"
              className="legal-login-submit"
              disabled={isSigningIn}
              aria-busy={isSigningIn}
            >
              {isSigningIn ? (
                <>
                  <svg
                    className="legal-login-loader"
                    viewBox="25 25 50 50"
                    aria-hidden="true"
                  >
                    <circle r="20" cy="50" cx="50" />
                  </svg>
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </div>
          <p className="legal-login-register">
            New here? <Link to="/register">Create an account</Link>
          </p>
        </form>
      </section>
    </div>
  );
}
