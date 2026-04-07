import {
  SlFormatBytes, SlFormatDate, SlFormatNumber, SlRelativeTime,
} from '@stoovles/shoelace-make-kit';

export function FormatDemo() {
  const now = new Date();
  const yesterday = new Date(now.getTime() - 86400000);
  const lastWeek = new Date(now.getTime() - 7 * 86400000);
  const nextMonth = new Date(now.getTime() + 30 * 86400000);

  return (
    <section>
      <h2 id="format-bytes">Format Bytes</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <table className="prop-table">
          <thead><tr><th>Bytes</th><th>Formatted</th></tr></thead>
          <tbody>
            {[0, 12, 1200, 12000, 120000, 1200000, 1200000000, 1200000000000].map((b) => (
              <tr key={b}><td>{b.toLocaleString()}</td><td><SlFormatBytes value={b} /></td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Bits</h3>
      <div className="demo-stack">
        <table className="prop-table">
          <thead><tr><th>Bytes</th><th>Formatted (bits)</th></tr></thead>
          <tbody>
            {[100, 1000, 10000, 100000].map((b) => (
              <tr key={b}><td>{b.toLocaleString()}</td><td><SlFormatBytes value={b} unit="bit" /></td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="format-date">Format Date</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <table className="prop-table">
          <thead><tr><th>Format</th><th>Output</th></tr></thead>
          <tbody>
            <tr><td>Default</td><td><SlFormatDate date={now.toISOString()} /></td></tr>
            <tr><td>Short date</td><td><SlFormatDate date={now.toISOString()} month="short" day="numeric" year="numeric" /></td></tr>
            <tr><td>Long date</td><td><SlFormatDate date={now.toISOString()} month="long" day="numeric" year="numeric" weekday="long" /></td></tr>
            <tr><td>Time only</td><td><SlFormatDate date={now.toISOString()} hour="numeric" minute="numeric" /></td></tr>
            <tr><td>Full</td><td><SlFormatDate date={now.toISOString()} weekday="long" month="long" day="numeric" year="numeric" hour="numeric" minute="numeric" timeZoneName="short" /></td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="format-number">Format Number</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <table className="prop-table">
          <thead><tr><th>Configuration</th><th>Output</th></tr></thead>
          <tbody>
            <tr><td>Default (1000)</td><td><SlFormatNumber value={1000} /></td></tr>
            <tr><td>Default (1000000)</td><td><SlFormatNumber value={1000000} /></td></tr>
            <tr><td>2 min fraction digits</td><td><SlFormatNumber value={2000} minimumFractionDigits={2} /></td></tr>
          </tbody>
        </table>
      </div>

      <h3>Percentage</h3>
      <div className="demo-stack">
        <table className="prop-table">
          <thead><tr><th>Value</th><th>Formatted</th></tr></thead>
          <tbody>
            {[0, 0.25, 0.5, 0.75, 1].map((v) => (
              <tr key={v}><td>{v}</td><td><SlFormatNumber value={v} type="percent" /></td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Currency</h3>
      <div className="demo-stack">
        <table className="prop-table">
          <thead><tr><th>Currency</th><th>Output</th></tr></thead>
          <tbody>
            <tr><td>USD</td><td><SlFormatNumber value={2000} type="currency" currency="USD" /></td></tr>
            <tr><td>GBP</td><td><SlFormatNumber value={2000} type="currency" currency="GBP" /></td></tr>
            <tr><td>EUR</td><td><SlFormatNumber value={2000} type="currency" currency="EUR" /></td></tr>
            <tr><td>JPY</td><td><SlFormatNumber value={2000} type="currency" currency="JPY" /></td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="relative-time">Relative Time</h2>

      <h3>Basic</h3>
      <div className="demo-stack">
        <table className="prop-table">
          <thead><tr><th>Date</th><th>Relative</th></tr></thead>
          <tbody>
            <tr><td>Yesterday</td><td><SlRelativeTime date={yesterday.toISOString()} /></td></tr>
            <tr><td>Last week</td><td><SlRelativeTime date={lastWeek.toISOString()} /></td></tr>
            <tr><td>Next month</td><td><SlRelativeTime date={nextMonth.toISOString()} /></td></tr>
            <tr><td>Now</td><td><SlRelativeTime date={now.toISOString()} /></td></tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
