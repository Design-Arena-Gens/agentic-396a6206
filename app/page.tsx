'use client';

import { useState } from 'react';

interface PostResult {
  platform: string;
  success: boolean;
  postId?: string;
  error?: string;
  caption?: string;
  imageUrl?: string;
}

export default function Home() {
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState<'instagram' | 'facebook' | 'both'>('both');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<PostResult[]>([]);

  // Facebook credentials
  const [fbPageId, setFbPageId] = useState('');
  const [fbAccessToken, setFbAccessToken] = useState('');

  // Instagram credentials
  const [igAccountId, setIgAccountId] = useState('');
  const [igAccessToken, setIgAccessToken] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResults([]);

    try {
      const response = await fetch('/api/post', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          platform,
          topic,
          facebookCredentials: fbPageId && fbAccessToken ? {
            pageId: fbPageId,
            accessToken: fbAccessToken,
          } : undefined,
          instagramCredentials: igAccountId && igAccessToken ? {
            accountId: igAccountId,
            accessToken: igAccessToken,
          } : undefined,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setResults(data.results);
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error: any) {
      alert(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        overflow: 'hidden'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '2rem',
          color: 'white',
          textAlign: 'center'
        }}>
          <h1 style={{ margin: 0, fontSize: '2.5rem', fontWeight: 'bold' }}>
            🤖 Social Media Agent
          </h1>
          <p style={{ margin: '0.5rem 0 0', fontSize: '1.1rem', opacity: 0.9 }}>
            AI-powered autonomous posting to Instagram & Facebook
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '2rem' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>
              Post Topic
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="E.g., Summer fashion trends 2024"
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e2e8f0',
                borderRadius: '10px',
                fontSize: '1rem',
                outline: 'none',
                transition: 'border-color 0.3s',
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>
              Platform
            </label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value as any)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e2e8f0',
                borderRadius: '10px',
                fontSize: '1rem',
                outline: 'none',
                backgroundColor: 'white',
              }}
            >
              <option value="both">Both Instagram & Facebook</option>
              <option value="instagram">Instagram Only</option>
              <option value="facebook">Facebook Only</option>
            </select>
          </div>

          {(platform === 'facebook' || platform === 'both') && (
            <div style={{
              marginBottom: '1.5rem',
              padding: '1.5rem',
              background: '#f8f9fa',
              borderRadius: '10px',
              border: '2px solid #e2e8f0'
            }}>
              <h3 style={{ margin: '0 0 1rem', color: '#1877f2' }}>📘 Facebook Credentials</h3>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600' }}>
                  Page ID
                </label>
                <input
                  type="text"
                  value={fbPageId}
                  onChange={(e) => setFbPageId(e.target.value)}
                  placeholder="Your Facebook Page ID"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #cbd5e0',
                    borderRadius: '8px',
                    fontSize: '0.95rem',
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600' }}>
                  Access Token
                </label>
                <input
                  type="password"
                  value={fbAccessToken}
                  onChange={(e) => setFbAccessToken(e.target.value)}
                  placeholder="Your Facebook Access Token"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #cbd5e0',
                    borderRadius: '8px',
                    fontSize: '0.95rem',
                  }}
                />
              </div>
            </div>
          )}

          {(platform === 'instagram' || platform === 'both') && (
            <div style={{
              marginBottom: '1.5rem',
              padding: '1.5rem',
              background: '#fafafa',
              borderRadius: '10px',
              border: '2px solid #e2e8f0'
            }}>
              <h3 style={{ margin: '0 0 1rem', color: '#e1306c' }}>📷 Instagram Credentials</h3>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600' }}>
                  Account ID
                </label>
                <input
                  type="text"
                  value={igAccountId}
                  onChange={(e) => setIgAccountId(e.target.value)}
                  placeholder="Your Instagram Business Account ID"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #cbd5e0',
                    borderRadius: '8px',
                    fontSize: '0.95rem',
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600' }}>
                  Access Token
                </label>
                <input
                  type="password"
                  value={igAccessToken}
                  onChange={(e) => setIgAccessToken(e.target.value)}
                  placeholder="Your Instagram Access Token"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #cbd5e0',
                    borderRadius: '8px',
                    fontSize: '0.95rem',
                  }}
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '1rem',
              background: loading ? '#cbd5e0' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={(e) => !loading && (e.currentTarget.style.transform = 'scale(1.02)')}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            {loading ? '🔄 Creating & Posting...' : '🚀 Create & Post'}
          </button>
        </form>

        {results.length > 0 && (
          <div style={{ padding: '0 2rem 2rem' }}>
            <h2 style={{ marginBottom: '1rem', color: '#333' }}>Results</h2>
            {results.map((result, index) => (
              <div
                key={index}
                style={{
                  marginBottom: '1rem',
                  padding: '1.5rem',
                  background: result.success ? '#f0fdf4' : '#fef2f2',
                  border: `2px solid ${result.success ? '#86efac' : '#fca5a5'}`,
                  borderRadius: '10px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3 style={{
                    margin: 0,
                    textTransform: 'capitalize',
                    color: result.success ? '#166534' : '#991b1b'
                  }}>
                    {result.platform === 'instagram' ? '📷' : '📘'} {result.platform}
                  </h3>
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '20px',
                    background: result.success ? '#86efac' : '#fca5a5',
                    color: result.success ? '#166534' : '#991b1b',
                    fontSize: '0.85rem',
                    fontWeight: 'bold'
                  }}>
                    {result.success ? '✓ SUCCESS' : '✗ FAILED'}
                  </span>
                </div>

                {result.success && result.postId && (
                  <p style={{ margin: '0.5rem 0', color: '#065f46' }}>
                    <strong>Post ID:</strong> {result.postId}
                  </p>
                )}

                {result.error && (
                  <p style={{ margin: '0.5rem 0', color: '#991b1b' }}>
                    <strong>Error:</strong> {result.error}
                  </p>
                )}

                {result.caption && (
                  <div style={{ marginTop: '1rem' }}>
                    <strong style={{ color: '#333' }}>Caption:</strong>
                    <p style={{
                      marginTop: '0.5rem',
                      padding: '1rem',
                      background: 'white',
                      borderRadius: '8px',
                      whiteSpace: 'pre-wrap',
                      fontSize: '0.9rem',
                      color: '#555'
                    }}>
                      {result.caption}
                    </p>
                  </div>
                )}

                {result.imageUrl && (
                  <div style={{ marginTop: '1rem' }}>
                    <strong style={{ color: '#333' }}>Generated Image:</strong>
                    <img
                      src={result.imageUrl}
                      alt="Generated content"
                      style={{
                        width: '100%',
                        maxWidth: '400px',
                        marginTop: '0.5rem',
                        borderRadius: '8px',
                        display: 'block'
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div style={{
          padding: '1.5rem 2rem',
          background: '#f8f9fa',
          borderTop: '1px solid #e2e8f0',
          fontSize: '0.85rem',
          color: '#666'
        }}>
          <p style={{ margin: '0 0 0.5rem' }}><strong>How to get credentials:</strong></p>
          <p style={{ margin: '0.25rem 0' }}>• <strong>Facebook:</strong> Create a Meta Developer App, get a Page Access Token from Graph API Explorer</p>
          <p style={{ margin: '0.25rem 0' }}>• <strong>Instagram:</strong> Connect Instagram Business Account to Facebook Page, use same token with Instagram Account ID</p>
          <p style={{ margin: '0.5rem 0 0', fontSize: '0.8rem', opacity: 0.8 }}>
            Note: OpenAI API key must be set in environment variables (OPENAI_API_KEY)
          </p>
        </div>
      </div>
    </div>
  );
}
