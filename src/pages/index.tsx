import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)} style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', backgroundImage: 'linear-gradient(to right bottom, #1e3a8a, #312e81)' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <Heading as="h1" className="hero__title" style={{ fontSize: '4rem', fontWeight: '800', marginBottom: '1rem', color: '#ffffff' }}>
          Build with Arrotech Hub
        </Heading>
        <p className="hero__subtitle" style={{ fontSize: '1.5rem', marginBottom: '3rem', opacity: 0.9, color: '#e0e7ff', maxWidth: '800px', margin: '0 auto 3rem auto' }}>
          {siteConfig.tagline} Integrate powerful AI agents, launch workflows, and connect to marketing platforms with a single API.
        </p>
        <div className={styles.buttons} style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/get-started/intro"
            style={{ padding: '15px 30px', fontSize: '1.2rem', borderRadius: '8px', border: 'none', backgroundColor: '#ffffff', color: '#1e3a8a', fontWeight: 'bold' }}>
            Getting Started
          </Link>
          <Link
            className="button button--primary button--lg"
            to="/docs/get-started/quickstart"
            style={{ padding: '15px 30px', fontSize: '1.2rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.3)', backgroundColor: 'transparent', color: '#ffffff', fontWeight: 'bold' }}>
            Interactive Quickstart
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Developer Portal | ${siteConfig.title}`}
      description="Documentation and API Reference for Arrotech Hub's AI Agents and Workflows">
      <HomepageHeader />
      <main style={{ padding: '4rem 0', backgroundColor: '#0f172a' }}>
        <div className="container">
          <div className="row">
            <div className="col col--4">
              <div style={{ padding: '2.5rem', backgroundColor: '#1e293b', borderRadius: '16px', height: '100%', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h3 style={{ color: '#fff', fontSize: '1.5rem' }}>⚡ Powerful Agents</h3>
                <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>Launch autonomous AI orchestrators that monitor M-Pesa payments and trigger Slack alerts automatically. No human in the loop required.</p>
                <Link to="/docs/core-concepts/agents" style={{ color: '#60a5fa', fontWeight: '600' }}>Learn about Agents →</Link>
              </div>
            </div>
             <div className="col col--4">
              <div style={{ padding: '2.5rem', backgroundColor: '#1e293b', borderRadius: '16px', height: '100%', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h3 style={{ color: '#fff', fontSize: '1.5rem' }}>🔗 Deep Integrations</h3>
                <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>Unified access to Zoho CRM, Xero Accounting, and HubSpot. We handle the OAuth complexity so you can focus on the business logic.</p>
                <Link to="/docs/core-concepts/connections" style={{ color: '#60a5fa', fontWeight: '600' }}>Explore Connections →</Link>
              </div>
            </div>
             <div className="col col--4">
              <div style={{ padding: '2.5rem', backgroundColor: '#1e293b', borderRadius: '16px', height: '100%', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h3 style={{ color: '#fff', fontSize: '1.5rem' }}>🤖 LLM Agnostic Chat</h3>
                <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>Deploy a world-class chat experience using the Model Context Protocol (MCP). Switch between OpenAI, Claude, and local models instantly.</p>
                <Link to="/docs/core-concepts/mcp" style={{ color: '#60a5fa', fontWeight: '600' }}>Discover MCP →</Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
