import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { dictionaries } from "@/lib/i18n";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  error: Error | null;
}

/**
 * Top-level safety net. Without this, an uncaught render error anywhere in
 * the tree produces a blank page (or, in dev, the raw Vite/React crash
 * overlay) instead of something a user can recover from.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // eslint-disable-next-line no-console
    console.error("SkillForge AI crashed:", error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ error: null });
    window.location.assign("/");
  };

  render() {
    if (!this.state.error) return this.props.children;

    // Class components cannot use hooks, so this reads the locale directly
    // from localStorage (the same key LanguageProvider persists to) rather
    // than via useLanguage().
    const locale = typeof window !== "undefined" && window.localStorage.getItem("skillforge:locale") === "\"tr\"" ? "tr" : "en";
    const t = dictionaries[locale];

    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-background px-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-semibold">{t.error.title}</h1>
          <p className="max-w-sm text-sm text-muted-foreground">
            {t.error.desc}
          </p>
        </div>
        <Button variant="gradient" onClick={this.handleReset}>
          <RefreshCw className="h-4 w-4" /> {t.notFound.back}
        </Button>
      </div>
    );
  }
}
