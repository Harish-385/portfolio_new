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
export const FormattedMessage = ({ text = '', className = '', theme = 'dark' }) => {
  if (!text) return null;

  // Split lines
  const lines = text.split('\n');

  const renderFormattedLine = (line, lineKey) => {
    // If empty line
    if (!line.trim()) {
      return <div key={lineKey} className="h-2" />;
    }

    // Check if line is a bullet point
    const isBullet = /^[\s]*[•\-\*]\s+/.test(line);
    // Check if line is a numbered item (e.g. "1. ")
    const isNumbered = /^[\s]*\d+\.\s+/.test(line);

    let content = line;
    let prefix = null;

    if (isBullet) {
      prefix = (
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2 mt-1.5 shrink-0" />
      );
      content = line.replace(/^[\s]*[•\-\*]\s+/, '');
    } else if (isNumbered) {
      const match = line.match(/^[\s]*(\d+)\.\s+/);
      const num = match ? match[1] : '1';
      prefix = (
        <span className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-[10px] font-mono font-bold mr-2 mt-0.5 shrink-0 ${
          theme === 'dark' ? 'bg-white/10 text-white' : 'bg-black/10 text-black'
        }`}>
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
      // Look for **bold**
      const boldMatch = remaining.match(/\*\*(.*?)\*\*/);
      // Look for `code`
      const codeMatch = remaining.match(/`([^`]+)`/);

      // Find earliest match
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
        // Text before match
        if (matchIndex > 0) {
          tokens.push(<span key={tokenKey++}>{remaining.substring(0, matchIndex)}</span>);
        }

        if (matchType === 'bold') {
          tokens.push(
            <strong key={tokenKey++} className={`font-bold tracking-normal ${
              theme === 'dark' ? 'text-white' : 'text-gray-950'
            }`}>
              {firstMatch[1]}
            </strong>
          );
        } else if (matchType === 'code') {
          tokens.push(
            <code
              key={tokenKey++}
              className={`px-1.5 py-0.5 rounded text-xs font-mono ${
                theme === 'dark' 
                  ? 'bg-white/10 text-emerald-300 border border-white/10' 
                  : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              }`}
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

    if (isBullet || isNumbered) {
      return (
        <div key={lineKey} className="flex items-start my-1 text-[13px] leading-relaxed">
          {prefix}
          <div className="flex-1">{tokens}</div>
        </div>
      );
    }

    return (
      <div key={lineKey} className="my-1 text-[13px] leading-relaxed">
        {tokens}
      </div>
    );
  };

  return <div className={`space-y-0.5 ${className}`}>{lines.map((l, i) => renderFormattedLine(l, i))}</div>;
};

export default FormattedMessage;
