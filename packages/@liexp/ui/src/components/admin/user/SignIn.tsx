import { type SignUpUserBody } from "@liexp/io/lib/http/User.js";
import * as React from "react";
import { useRedirect, useAuthProvider } from "react-admin";
import { useDataProvider } from "../../../hooks/useDataProvider.js";
import { getHomeTokens } from "../../../theme/home.js";
import { useTheme } from "../../../theme/index.js";
import { ErrorBox } from "../../Common/ErrorBox.js";
import { Loader } from "../../Common/Loader.js";
import { Box, Button, TextField, Typography } from "../../mui/index.js";

interface SignInProps {
  redirectTo?: string;
}

/** Login / signup mode of the combined auth card (phase 7, HOM-2103). */
type SignInMode = "login" | "signup";

interface SignInFormData {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  type: SignInMode;
}

/** Inline validation messages keyed by field (phase 7 design spec §2.1). */
interface SignInFieldErrors {
  username?: string;
  email?: string;
  password?: string;
  firstName?: string;
  lastName?: string;
}

/**
 * SignIn — combined login/signup card restyled with the phase 1 home tokens
 * (phase 7 design spec, HOM-2103 §2.1): centred auth card (max-width 440px
 * desktop, full-width minus space4 margins at 390) on `color.surface` with
 * `radii.lg`, "lies.exposed" wordmark (Signika semibold, font.size.heading)
 * with an optional Lora prose tagline, labelled fields with inline errors in
 * `color.errorMain`, primary button (#FF5E5B, radius md) and a two-way mode
 * toggle ("Create an account" / "Sign in") as a text link in `color.onMuted`.
 * States: loading (button disabled + Loader), error (ErrorBox above fields),
 * success (redirect). Light + dark first-class via getHomeTokens (theme=system).
 */
export const SignIn: React.FC<SignInProps> = ({ redirectTo = "/profile" }) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const redirect = useRedirect();
  const apiProvider = useDataProvider();
  const authProvider = useAuthProvider();

  const [data, setData] = React.useState<SignInFormData>({
    email: "",
    username: "",
    password: "",
    firstName: "",
    lastName: "",
    type: "login",
  });
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<SignInFieldErrors>({});

  const isSignup = data.type === "signup";

  /** Required-field validation; returns inline errors per the spec §2.1. */
  const validate = (): SignInFieldErrors => {
    const errors: SignInFieldErrors = {};
    if (!data.username.trim()) {
      errors.username = "Username is required.";
    }
    if (!data.password) {
      errors.password = "Password is required.";
    }
    if (isSignup) {
      if (!data.email.trim()) {
        errors.email = "Email is required.";
      }
      if (!data.firstName.trim()) {
        errors.firstName = "First name is required.";
      }
      if (!data.lastName.trim()) {
        errors.lastName = "Last name is required.";
      }
    }
    return errors;
  };

  const toError = (e: unknown): Error =>
    e instanceof Error ? e : new Error(String(e));

  const doLogin = (username: string, password: string): void => {
    void authProvider
      ?.login({ username, password })
      .then(() => {
        redirect(redirectTo);
      })
      .catch((e: unknown) => {
        setError(toError(e));
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  const doSignUp = (u: SignUpUserBody): void => {
    void apiProvider
      .create("users/signup", {
        data: u,
      })
      .then(() => {
        redirect(window.location.pathname);
      })
      .catch((e: unknown) => {
        setError(toError(e));
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  const onSubmit = (): void => {
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }
    setError(null);
    setSubmitting(true);
    if (isSignup) {
      doSignUp({
        username: data.username,
        email: data.email,
        password: data.password,
        firstName: data.firstName,
        lastName: data.lastName,
        permissions: [],
      });
    } else {
      doLogin(data.username, data.password);
    }
  };

  const toggleMode = (): void => {
    setData((d) => ({ ...d, type: d.type === "login" ? "signup" : "login" }));
    setFieldErrors({});
    setError(null);
  };

  const fieldSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: `${t.radii.md}px`,
      fontFamily: t.fontFamily,
    },
    "& .MuiInputLabel-root": {
      fontFamily: t.fontFamily,
    },
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: t.colors.divider,
    },
    "& .MuiFormHelperText-root.Mui-error": {
      color: t.colors.errorMain,
      fontFamily: t.fontFamily,
    },
  } as const;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: {
          xs: `${t.spacing.space4}px`,
          md: `${t.spacing.space6}px`,
        },
        bgcolor: t.colors.background,
        minHeight: "60vh",
      }}
    >
      <Box
        component="section"
        aria-label={isSignup ? "Create an account" : "Sign in"}
        sx={{
          width: "100%",
          maxWidth: 440,
          display: "flex",
          flexDirection: "column",
          gap: `${t.spacing.space4}px`,
          padding: {
            xs: `${t.spacing.space5}px`,
            md: `${t.spacing.space6}px`,
          },
          bgcolor: t.colors.surface,
          border: `1px solid ${t.colors.divider}`,
          borderRadius: `${t.radii.lg}px`,
        }}
      >
        <Box sx={{ textAlign: "center" }}>
          <Typography
            component="h1"
            sx={{
              fontFamily: t.fontFamily,
              fontSize: {
                xs: t.fontSizes.subheading,
                md: t.fontSizes.heading,
              },
              fontWeight: t.fontWeights.semibold,
              color: t.colors.onBackground,
              lineHeight: 1.2,
            }}
          >
            lies.exposed
          </Typography>
          <Typography
            component="p"
            sx={{
              fontFamily: t.fontFamilyProse,
              fontSize: t.fontSizes.body,
              color: t.colors.onMuted,
              marginTop: `${t.spacing.space1}px`,
            }}
          >
            {isSignup
              ? "Create an account to write and manage your stories."
              : "Sign in to write and manage your stories."}
          </Typography>
        </Box>

        {error !== null ? (
          <ErrorBox
            error={error}
            resetErrorBoundary={() => setError(null)}
            enableReset
            style={{ maxWidth: "100%" }}
          />
        ) : null}

        <TextField
          label="Username"
          name="username"
          placeholder={isSignup ? "username" : "username or email"}
          value={data.username}
          required
          fullWidth
          error={fieldErrors.username !== undefined}
          helperText={fieldErrors.username}
          sx={fieldSx}
          onChange={(e) => {
            const value = e.target.value;
            setData((d) => ({ ...d, username: value }));
            setFieldErrors((fe) => ({ ...fe, username: undefined }));
          }}
        />
        <TextField
          label="Password"
          name="password"
          type="password"
          placeholder="****"
          value={data.password}
          required
          fullWidth
          error={fieldErrors.password !== undefined}
          helperText={fieldErrors.password}
          sx={fieldSx}
          onChange={(e) => {
            const value = e.target.value;
            setData((d) => ({ ...d, password: value }));
            setFieldErrors((fe) => ({ ...fe, password: undefined }));
          }}
        />
        {isSignup ? (
          <TextField
            label="Email"
            name="email"
            placeholder="john@doe.com"
            value={data.email}
            required
            fullWidth
            error={fieldErrors.email !== undefined}
            helperText={fieldErrors.email}
            sx={fieldSx}
            onChange={(e) => {
              const value = e.target.value;
              setData((d) => ({ ...d, email: value }));
              setFieldErrors((fe) => ({ ...fe, email: undefined }));
            }}
          />
        ) : null}
        {isSignup ? (
          <TextField
            label="First name"
            name="firstName"
            placeholder="John"
            required
            value={data.firstName}
            fullWidth
            error={fieldErrors.firstName !== undefined}
            helperText={fieldErrors.firstName}
            sx={fieldSx}
            onChange={(e) => {
              const value = e.target.value;
              setData((d) => ({ ...d, firstName: value }));
              setFieldErrors((fe) => ({ ...fe, firstName: undefined }));
            }}
          />
        ) : null}
        {isSignup ? (
          <TextField
            label="Last name"
            name="lastName"
            placeholder="Doe"
            required
            value={data.lastName}
            fullWidth
            error={fieldErrors.lastName !== undefined}
            helperText={fieldErrors.lastName}
            sx={fieldSx}
            onChange={(e) => {
              const value = e.target.value;
              setData((d) => ({ ...d, lastName: value }));
              setFieldErrors((fe) => ({ ...fe, lastName: undefined }));
            }}
          />
        ) : null}

        <Button
          type="button"
          variant="contained"
          disabled={submitting}
          onClick={onSubmit}
          sx={{
            bgcolor: t.colors.header,
            color: t.colors.onHeader,
            fontFamily: t.fontFamily,
            fontWeight: t.fontWeights.semibold,
            fontSize: t.fontSizes.body,
            borderRadius: `${t.radii.md}px`,
            minHeight: 44, // WCAG 2.1 AA touch target
            "&:hover": {
              bgcolor: t.colors.accentHover,
            },
            "&:focus-visible": {
              outline: `2px solid ${t.colors.header}`,
              outlineOffset: "2px",
            },
          }}
        >
          {submitting ? <Loader /> : isSignup ? "Create an account" : "Sign in"}
        </Button>

        <Box sx={{ textAlign: "center" }}>
          <Box
            component="button"
            type="button"
            onClick={toggleMode}
            sx={{
              background: "none",
              border: "none",
              padding: `${t.spacing.space1}px ${t.spacing.space2}px`,
              margin: 0,
              cursor: "pointer",
              fontFamily: t.fontFamily,
              fontSize: t.fontSizes.body,
              fontWeight: t.fontWeights.semibold,
              color: t.colors.onMuted,
              textDecoration: "underline",
              textUnderlineOffset: "3px",
              "&:hover": {
                color: t.colors.onBackground,
              },
              "&:focus-visible": {
                outline: `2px solid ${t.colors.header}`,
                outlineOffset: "2px",
              },
            }}
          >
            {isSignup ? "Sign in" : "Create an account"}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
