export class TelemetryEngine {
  /**
   * Formats raw bytes to human readable format (KB, MB, GB, TB, PB)
   */
  public static formatBytes(bytes: number | null | undefined, decimals = 1): string {
    if (bytes === null || bytes === undefined || !Number.isFinite(bytes)) return "—";
    if (bytes === 0) return "0 B";
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ["B", "KB", "MB", "GB", "TB", "PB", "EB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
  }

  /**
   * Formats bits/bytes per second to throughput rate string (KB/s, MB/s, GB/s)
   */
  public static formatThroughput(bps: number | null | undefined, decimals = 1): string {
    if (bps === null || bps === undefined || !Number.isFinite(bps)) return "—";
    if (bps === 0) return "0 B/s";
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ["B/s", "KB/s", "MB/s", "GB/s", "TB/s"];
    const i = Math.floor(Math.log(bps) / Math.log(k));
    return `${parseFloat((bps / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
  }

  /**
   * Formats integer number to abbreviated metric string (e.g. 12.4k IOPS)
   */
  public static formatMetric(num: number | null | undefined, decimals = 1): string {
    if (num === null || num === undefined || !Number.isFinite(num)) return "—";
    if (num >= 1000000) return `${(num / 1000000).toFixed(decimals)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(decimals)}k`;
    return num.toString();
  }

  /**
   * Returns a normalized heat factor 0.0 -> 1.0 based on CPU or load
   */
  public static calculateHeatFactor(percent: number): number {
    if (!Number.isFinite(percent)) return 0;
    return Math.min(1.0, Math.max(0.0, percent / 100));
  }
}
