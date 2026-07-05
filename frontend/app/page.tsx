'use client'
import React, { useEffect, useState } from 'react';
import styles from './page.module.css';

interface LandingContent {
  title: string;
  subtitle: string;
  description: string;
  date: string;
  location: string;
  image: string;
}

export default function Home() {
  const [content, setContent] = useState<LandingContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLanding() {
      try {
        const res = await fetch('/api/landing');
        if (!res.ok) throw new Error('Failed to fetch');
        const data: LandingContent = await res.json();
        setContent(data);
      } catch (e: any) {
        setError(e.message || 'Could not load landing content');
        // fallback to static content for demo
        setContent({
          title: 'Welcome to Our Event',
          subtitle: 'Join us for an incredible experience',
          description:
            'This is a placeholder description of the event. Real content will be fetched from the server.',
          date: 'June 15, 2025',
          location: 'Grand Ballroom, City Center',
          image: '/placeholder.jpg',
        });
      } finally {
        setLoading(false);
      }
    }
    fetchLanding();
  }, []);

  if (loading) {
    return (
      <main className={styles.main}>
        <p className={styles.loading}>Loading...</p>
      </main>
    );
  }

  if (!content) {
    return (
      <main className={styles.main}>
        <p className={styles.loading}>No content available</p>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <img
          src={content.image}
          alt="Landing visual"
          className={styles.image}
        />
        <h1 className={styles.title}>{content.title}</h1>
        {content.subtitle && (
          <h2 className={styles.subtitle}>{content.subtitle}</h2>
        )}
        <p className={styles.description}>{content.description}</p>
        <div className={styles.meta}>
          {content.date && (
            <span className={styles.metaItem}>
              <strong>Date:</strong> {content.date}
            </span>
          )}
          {content.location && (
            <span className={styles.metaItem}>
              <strong>Location:</strong> {content.location}
            </span>
          )}
        </div>
        {error && <p className={styles.error}>{error}</p>}
      </div>
    </main>
  );
}
