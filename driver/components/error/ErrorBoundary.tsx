import React from "react";
import { DevSettings } from "react-native";
import ErrorFallbackScreen from "./ErrorFallbackScreen";

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
  error?: Error;
};

export default class ErrorBoundary extends React.Component<Props, State> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("Unhandled error:", error, info);

    // Optional logging
    // Sentry.captureException(error)
  }

  handleRetry = () => {
    this.setState({
      hasError: false,
      error: undefined,
    });
  };

  handleReload = () => {
    DevSettings.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorFallbackScreen
          onRetry={this.handleRetry}
          onReload={this.handleReload}
          error={this.state.error}
        />
      );
    }

    return this.props.children;
  }
}
