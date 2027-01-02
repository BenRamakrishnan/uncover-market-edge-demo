import React, { useEffect, useRef, useState } from 'react';

export const TradingViewTickerTape: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    setLoadFailed(false);

    const timer = window.setTimeout(() => {
      el.innerHTML = '';
      const widgetDiv = document.createElement('div');
      widgetDiv.className = 'tradingview-widget-container__widget';
      el.appendChild(widgetDiv);

      const script = document.createElement('script');
      script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js';
      script.type = 'text/javascript';
      script.async = true;
      script.onerror = () => setLoadFailed(true);
      script.text = JSON.stringify({
        symbols: [
          { proName: 'BSE:SENSEX', title: 'SENSEX' },
          { proName: 'BSE:BANK', title: 'BSE BANKEX' },
          { proName: 'BSE:IT', title: 'BSE IT' },
          { proName: 'BSE:RELIANCE', title: 'RELIANCE' },
          { proName: 'BSE:HDFCBANK', title: 'HDFC BANK' },
          { proName: 'BSE:TCS', title: 'TCS' },
          { proName: 'BSE:ICICIBANK', title: 'ICICI BANK' },
          { proName: 'BSE:INFY', title: 'INFOSYS' },
          { proName: 'BSE:SBIN', title: 'SBI' },
          { proName: 'TVC:GOLD', title: 'GOLD' },
          { proName: 'TVC:SILVER', title: 'SILVER' },
          { proName: 'TVC:USOIL', title: 'CRUDE OIL' },
        ],
        showSymbolLogo: true,
        isTransparent: true,
        displayMode: 'regular',
        colorTheme: 'light',
        locale: 'en',
      });
      el.appendChild(script);
    }, 0);

    return () => {
      window.clearTimeout(timer);
      el.innerHTML = '';
    };
  }, []);

  return (
    <div className="tv-ticker-bar" aria-label="Live Indian Stock and Commodity Market Ticker">
      <div className="container tv-ticker-inner">
        <span className="live-feed-pill">
          <span className="live-pulse-dot" />
          <span className="mono" style={{ fontSize: 11, fontWeight: 700 }}>LIVE FEED</span>
        </span>
        <div className="tv-ticker-slot">
          {loadFailed ? (
            <span className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
              BSE SENSEX · BANKEX · RELIANCE · HDFCBANK · GOLD · CRUDE OIL — live stream offline
            </span>
          ) : (
            <div
              ref={containerRef}
              className="tradingview-widget-container"
              style={{ width: '100%', height: '100%' }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export const TradingViewMarketChart: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    setLoadFailed(false);

    const timer = window.setTimeout(() => {
      el.innerHTML = '';
      const widgetDiv = document.createElement('div');
      widgetDiv.className = 'tradingview-widget-container__widget';
      widgetDiv.style.width = '100%';
      widgetDiv.style.height = '100%';
      el.appendChild(widgetDiv);

      const script = document.createElement('script');
      script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js';
      script.type = 'text/javascript';
      script.async = true;
      script.onerror = () => setLoadFailed(true);
      script.text = JSON.stringify({
        symbols: [
          ['BSE SENSEX', 'BSE:SENSEX|1D'],
          ['BSE BANKEX', 'BSE:BANK|1D'],
          ['RELIANCE', 'BSE:RELIANCE|1D'],
          ['HDFC BANK', 'BSE:HDFCBANK|1D'],
          ['GOLD', 'TVC:GOLD|1D'],
          ['CRUDE OIL', 'TVC:USOIL|1D'],
        ],
        chartOnly: false,
        width: '100%',
        height: '100%',
        locale: 'en',
        colorTheme: 'light',
        autosize: true,
        showVolume: false,
        showMA: false,
        hideDateRanges: false,
        hideMarketStatus: false,
        hideSymbolLogo: false,
        scalePosition: 'right',
        scaleMode: 'Normal',
        lineColor: '#0D4433',
        topColor: 'rgba(13, 68, 51, 0.18)',
        bottomColor: 'rgba(13, 68, 51, 0.01)',
      });
      el.appendChild(script);
    }, 0);

    return () => {
      window.clearTimeout(timer);
      el.innerHTML = '';
    };
  }, []);

  return (
    <div className="hero-chart-card">
      <div className="hero-chart-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="live-pulse-dot" />
          <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--ink-primary)' }}>
            Live Indian Benchmark &amp; Commodity Chart
          </span>
        </div>
        <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
          BSE · TVC Real-Time Stream
        </span>
      </div>

      <div className="hero-chart-viewport">
        {loadFailed ? (
          <div
            style={{
              height: '100%',
              display: 'grid',
              placeItems: 'center',
              padding: 24,
              textAlign: 'center',
              color: 'var(--ink-secondary)',
              fontSize: 14,
            }}
          >
            Live BSE &amp; Commodity chart stream requires network access to TradingView.
          </div>
        ) : (
          <div
            ref={containerRef}
            className="tradingview-widget-container"
            style={{ width: '100%', height: '100%' }}
          />
        )}
      </div>

      <div className="hero-chart-foot">
        <span>Live benchmark stream via BSE / TVC · Coverage spans NSE &amp; MCX segments</span>
        <span className="mono" style={{ color: 'var(--accent-forest)', fontWeight: 600 }}>
          SEBI INH000026859
        </span>
      </div>
    </div>
  );
};
