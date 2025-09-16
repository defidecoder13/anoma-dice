"use client";

import React, { Component, ReactNode } from 'react';

interface HydrationBoundaryState {
  hasHydrationError: boolean;
}

interface HydrationBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

/**
 * Error boundary that catches hydration errors and provides a fallback
 */
export default class HydrationBoundary extends Component<
  HydrationBoundaryProps,
  HydrationBoundaryState
> {
  constructor(props: HydrationBoundaryProps) {
    super(props);
    this.state = { hasHydrationError: false };
  }

  static getDerivedStateFromError(error: Error): HydrationBoundaryState | null {
    // Check if it's a hydration error
    if (error.message.includes('Hydration') || error.message.includes('hydration')) {
      return { hasHydrationError: true };
    }
    return null;
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log hydration errors in development
    if (process.env.NODE_ENV === 'development') {
      console.log('Hydration error caught:', error, errorInfo);
    }
  }

  componentDidMount() {
    // Clear hydration error after mount to allow re-render
    if (this.state.hasHydrationError) {
      this.setState({ hasHydrationError: false });
    }
  }

  render() {
    if (this.state.hasHydrationError) {
      return this.props.fallback || <div>Loading...</div>;
    }

    return this.props.children;
  }
}
