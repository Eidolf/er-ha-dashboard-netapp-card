export class TelemetryEngine {
  /**
   * Formats raw bytes to human readable format (KB, MB, GB, TB, PB)
   */
  public static formatBytes(bytes: number, decimals = 1): string {
    if (!bytes || bytes === 0) return "0 B";
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ["B", "KB", "MB", "GB", "TB", "PB", "EB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
  }

  /**
   * Formats bits/bytes per second to throughput rate string (KB/s, MB/s, GB/s)
   */
  public static formatThroughput(bps: number, decimals = 1): string {
    if (!bps || bps === 0) return "0 B/s";
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ["B/s", "KB/s", "MB/s", "GB/s", "TB/s"];
    const i = Math.floor(Math.log(bps) / Math.log(k));
    return `${parseFloat((bps / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
  }

  /**
   * Formats integer number to abbreviated metric string (e.g. 12.4k IOPS)
   */
  public static formatMetric(num: number, decimals = 1): string {
    if (num === null || num === undefined) return "0";
    if (num >= 1000000) return `${(num / 1000000).toFixed(decimals)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(decimals)}k`;
    return num.toString();
  }

  /**
   * Returns a normalized heat factor 0.0 -> 1.0 based on CPU or load
   */
  public static calculateHeatFactor(percent: number): number {
    return Math.min(1.0, Math.max(0.0, percent / 100));
  }

  /**
   * Returns particle velocity and density based on throughput and IOPS
   */
  public static calculateParticleDynamics(iops: number, throughputBps: number, speedMultiplier = 1.0, densityMultiplier = 1.0) {
    const baseSpeed = 0.015;
    const speedScale = Math.min(0.08, (throughputBps / (500 * 1024 * 1024)) * 0.05);
    const speed = (baseSpeed + speedScale) * speedMultiplier;

    const baseCount = 60;
    const countScale = Math.min(240, (iops / 5000) * 180);
    const count = Math.round((baseCount + countScale) * densityMultiplier);

    return {
      speed,
      count,
    };
  }
}
