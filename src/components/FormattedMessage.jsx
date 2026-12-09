import React from 'react';

/**
 * Clean, lightweight renderer for AI responses.
 * Formats:
 * - **bold text**
 * - Bullet lists (lines starting with • or - or *)
 * - Numbered lists (lines starting with 1. 2.)
 * - `code snippets`
 * - Paragraph breaks
 */
export default function FormattedMessage({ text = '', className = '' }) {
  if (!text) return null;

  const lines = text.split('\n');

  const renderFormattedLine = (line, lineKey) => {
    if (!line.trim()) {
      return <div key={lineKey} style={{ height: '8px' }} />;
    }

    const isBullet = /^[\s]*[•\-\*]\s+/.test(line);
    const isNumbered = /^[\s]*\d+\.\s+/.test(line);

    let content = line;
    let prefix = null;

    if (isBullet) {
      prefix = (
        <span
          style={{
            display: 'inline-block',
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: '#FFC900',
            marginRight: '8px',
            marginTop: '7px',
            flexShrink: 0
          }}
        />
      );
      content = line.replace(/^[\s]*[•\-\*]\s+/, '');
    } else if (isNumbered) {
      const match = line.match(/^[\s]*(\d+)\.\s+/);
      const num = match ? match[1] : '1';
      prefix = (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            fontSize: '10px',
            fontFamily: 'var(--font-mono)',
            fontWeight: 800,
            background: 'rgba(255, 201, 0, 0.15)',
            color: '#FFC900',
            marginRight: '8px',
            marginTop: '2px',
            flexShrink: 0
          }}
        >
          {num}
        </span>
      );
      content = line.replace(/^[\s]*\d+\.\s+/, '');
    }

    // Parse inline tokens: **bold**, `code`, etc.
    const tokens = [];
    let remaining = content;
    let tokenKey = 0;

    while (remaining.length > 0) {
      const boldMatch = remaining.match(/\*\*(.*?)\*\*/);
      const codeMatch = remaining.match(/`([^`]+)`/);

      let firstMatch = null;
      let matchType = null;
      let matchIndex = -1;

      if (boldMatch && (codeMatch === null || boldMatch.index < codeMatch.index)) {
        firstMatch = boldMatch;
        matchType = 'bold';
        matchIndex = boldMatch.index;
      } else if (codeMatch) {
        firstMatch = codeMatch;
        matchType = 'code';
        matchIndex = codeMatch.index;
      }

      if (firstMatch && matchIndex >= 0) {
        if (matchIndex > 0) {
          tokens.push(<span key={tokenKey++}>{remaining.substring(0, matchIndex)}</span>);
        }

        if (matchType === 'bold') {
          tokens.push(
            <strong key={tokenKey++} style={{ fontWeight: 800, color: '#F5F3EF' }}>
              {firstMatch[1]}
            </strong>
          );
        } else if (matchType === 'code') {
          tokens.push(
            <code
              key={tokenKey++}
              style={{
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '0.82rem',
                fontFamily: 'var(--font-mono)',
                background: 'rgba(255, 201, 0, 0.12)',
                color: '#FFC900',
                border: '1px solid rgba(255, 201, 0, 0.25)'
              }}
            >
              {firstMatch[1]}
            </code>
          );
        }

        remaining = remaining.substring(matchIndex + firstMatch[0].length);
      } else {
        tokens.push(<span key={tokenKey++}>{remaining}</span>);
        break;
      }
    }

    return (
      <div
        key={lineKey}
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          fontSize: '0.88rem',
          lineHeight: 1.6,
          color: 'rgba(245, 243, 239, 0.88)',
          marginBottom: '4px'
        }}
      >
        {prefix}
        <div style={{ flex: 1 }}>{tokens}</div>
      </div>
    );
  };

  return <div className={className}>{lines.map((l, i) => renderFormattedLine(l, i))}</div>;
}

