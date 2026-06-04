import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('Nexus Flow render error:', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <main className="fatal-panel">
          <div>
            <span className="eyebrow">Startup Check</span>
            <h1>Nexus Flow hit a render error</h1>
            <p>{this.state.error.message}</p>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
