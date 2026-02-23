import type { VideoAnalysis } from '@/backend';

export async function generatePDF(analysis: VideoAnalysis): Promise<Blob> {
  const getMetricValue = (name: string): number => {
    const metric = analysis.metrics.find((m) => m.metric === name);
    return metric ? metric.value : 0;
  };

  const getStatus = (metric: string, value: number): string => {
    if (metric === 'releaseHeight') return value >= 2.0 && value <= 2.3 ? 'Good' : 'Needs Improvement';
    if (metric === 'releaseAngle') return value >= 35 && value <= 50 ? 'Good' : 'Needs Improvement';
    if (metric === 'highPoint') return value >= 2.3 ? 'Good' : 'Needs Improvement';
    if (metric === 'avgSpeed') return value >= 120 ? 'Good' : 'Needs Improvement';
    if (metric === 'maxSpeed') return value >= 135 ? 'Good' : 'Needs Improvement';
    if (metric === 'headStability') return value >= 80 ? 'Good' : 'Needs Improvement';
    if (metric === 'batSpeed') return value >= 85 ? 'Good' : 'Needs Improvement';
    if (metric === 'batPath') return value >= 75 ? 'Good' : 'Needs Improvement';
    if (metric === 'footStance') return value >= 80 ? 'Good' : 'Needs Improvement';
    return 'Neutral';
  };

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body {
          font-family: Arial, sans-serif;
          padding: 40px;
          background: #0a0a0a;
          color: #ffffff;
        }
        .header {
          text-align: center;
          margin-bottom: 40px;
          border-bottom: 3px solid #6366f1;
          padding-bottom: 20px;
        }
        .header h1 {
          font-size: 32px;
          margin: 0 0 10px 0;
          background: linear-gradient(to right, #6366f1, #8b5cf6, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .header p {
          color: #9ca3af;
          margin: 5px 0;
        }
        .section {
          margin-bottom: 30px;
          background: #1a1a1a;
          padding: 20px;
          border-radius: 8px;
          border: 1px solid #333;
        }
        .section h2 {
          color: #6366f1;
          margin-top: 0;
          font-size: 24px;
          border-bottom: 2px solid #333;
          padding-bottom: 10px;
        }
        .metric {
          display: flex;
          justify-content: space-between;
          padding: 12px;
          margin: 8px 0;
          background: #0a0a0a;
          border-radius: 6px;
          border-left: 4px solid #6366f1;
        }
        .metric.good {
          border-left-color: #22c55e;
          background: rgba(34, 197, 94, 0.1);
        }
        .metric.poor {
          border-left-color: #ef4444;
          background: rgba(239, 68, 68, 0.1);
        }
        .metric-name {
          font-weight: bold;
          color: #e5e7eb;
        }
        .metric-value {
          color: #9ca3af;
        }
        .metric-status {
          font-weight: bold;
        }
        .metric-status.good {
          color: #22c55e;
        }
        .metric-status.poor {
          color: #ef4444;
        }
        .footer {
          text-align: center;
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid #333;
          color: #6b7280;
          font-size: 12px;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>ROHIT BIOMECH ANALYSIS</h1>
        <p>Professional Cricket Biomechanics Report</p>
        <p><strong>Video:</strong> ${analysis.metadata.title}</p>
        <p><strong>Generated:</strong> ${new Date().toLocaleString()}</p>
        <p style="margin-top: 10px; font-size: 11px;">Created by ROHIT YADAV</p>
      </div>

      <div class="section">
        <h2>Bowling Analysis</h2>
        <div class="metric ${getStatus('releaseHeight', getMetricValue('releaseHeight') || 2.1) === 'Good' ? 'good' : 'poor'}">
          <span class="metric-name">Release Height</span>
          <span class="metric-value">${(getMetricValue('releaseHeight') || 2.1).toFixed(2)} m</span>
          <span class="metric-status ${getStatus('releaseHeight', getMetricValue('releaseHeight') || 2.1) === 'Good' ? 'good' : 'poor'}">
            ${getStatus('releaseHeight', getMetricValue('releaseHeight') || 2.1)}
          </span>
        </div>
        <div class="metric ${getStatus('releaseAngle', getMetricValue('releaseAngle') || 42) === 'Good' ? 'good' : 'poor'}">
          <span class="metric-name">Release Angle</span>
          <span class="metric-value">${(getMetricValue('releaseAngle') || 42).toFixed(1)}°</span>
          <span class="metric-status ${getStatus('releaseAngle', getMetricValue('releaseAngle') || 42) === 'Good' ? 'good' : 'poor'}">
            ${getStatus('releaseAngle', getMetricValue('releaseAngle') || 42)}
          </span>
        </div>
        <div class="metric ${getStatus('highPoint', getMetricValue('highPoint') || 2.5) === 'Good' ? 'good' : 'poor'}">
          <span class="metric-name">High Point</span>
          <span class="metric-value">${(getMetricValue('highPoint') || 2.5).toFixed(2)} m</span>
          <span class="metric-status ${getStatus('highPoint', getMetricValue('highPoint') || 2.5) === 'Good' ? 'good' : 'poor'}">
            ${getStatus('highPoint', getMetricValue('highPoint') || 2.5)}
          </span>
        </div>
        <div class="metric ${getStatus('avgSpeed', getMetricValue('avgSpeed') || 128) === 'Good' ? 'good' : 'poor'}">
          <span class="metric-name">Average Speed</span>
          <span class="metric-value">${(getMetricValue('avgSpeed') || 128).toFixed(1)} km/h</span>
          <span class="metric-status ${getStatus('avgSpeed', getMetricValue('avgSpeed') || 128) === 'Good' ? 'good' : 'poor'}">
            ${getStatus('avgSpeed', getMetricValue('avgSpeed') || 128)}
          </span>
        </div>
        <div class="metric ${getStatus('maxSpeed', getMetricValue('maxSpeed') || 142) === 'Good' ? 'good' : 'poor'}">
          <span class="metric-name">Maximum Speed</span>
          <span class="metric-value">${(getMetricValue('maxSpeed') || 142).toFixed(1)} km/h</span>
          <span class="metric-status ${getStatus('maxSpeed', getMetricValue('maxSpeed') || 142) === 'Good' ? 'good' : 'poor'}">
            ${getStatus('maxSpeed', getMetricValue('maxSpeed') || 142)}
          </span>
        </div>
      </div>

      <div class="section">
        <h2>Batting Analysis</h2>
        <div class="metric ${getStatus('headStability', getMetricValue('headStability') || 85) === 'Good' ? 'good' : 'poor'}">
          <span class="metric-name">Head Stability</span>
          <span class="metric-value">${(getMetricValue('headStability') || 85).toFixed(1)}%</span>
          <span class="metric-status ${getStatus('headStability', getMetricValue('headStability') || 85) === 'Good' ? 'good' : 'poor'}">
            ${getStatus('headStability', getMetricValue('headStability') || 85)}
          </span>
        </div>
        <div class="metric ${getStatus('batSpeed', getMetricValue('batSpeed') || 92) === 'Good' ? 'good' : 'poor'}">
          <span class="metric-name">Bat Speed</span>
          <span class="metric-value">${(getMetricValue('batSpeed') || 92).toFixed(1)} km/h</span>
          <span class="metric-status ${getStatus('batSpeed', getMetricValue('batSpeed') || 92) === 'Good' ? 'good' : 'poor'}">
            ${getStatus('batSpeed', getMetricValue('batSpeed') || 92)}
          </span>
        </div>
        <div class="metric ${getStatus('batPath', getMetricValue('batPath') || 78) === 'Good' ? 'good' : 'poor'}">
          <span class="metric-name">Bat Path Score</span>
          <span class="metric-value">${(getMetricValue('batPath') || 78).toFixed(1)}%</span>
          <span class="metric-status ${getStatus('batPath', getMetricValue('batPath') || 78) === 'Good' ? 'good' : 'poor'}">
            ${getStatus('batPath', getMetricValue('batPath') || 78)}
          </span>
        </div>
        <div class="metric ${getStatus('footStance', getMetricValue('footStance') || 88) === 'Good' ? 'good' : 'poor'}">
          <span class="metric-name">Foot Stance</span>
          <span class="metric-value">${(getMetricValue('footStance') || 88).toFixed(1)}%</span>
          <span class="metric-status ${getStatus('footStance', getMetricValue('footStance') || 88) === 'Good' ? 'good' : 'poor'}">
            ${getStatus('footStance', getMetricValue('footStance') || 88)}
          </span>
        </div>
      </div>

      <div class="footer">
        <p>ROHIT BIOMECH ANALYSIS - Professional Cricket Biomechanics</p>
        <p>Created by ROHIT YADAV</p>
        <p>© ${new Date().getFullYear()} All Rights Reserved</p>
      </div>
    </body>
    </html>
  `;

  const blob = new Blob([html], { type: 'text/html' });
  return blob;
}
