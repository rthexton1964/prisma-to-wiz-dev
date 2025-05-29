import json
from datetime import datetime

def generate_html_report():
    # Read the JSON report
    with open('synthetic_prisma_data.json', 'r') as f:
        data = json.load(f)
    
    # Extract security findings
    security_findings = data.get('security_findings', [])
    
    # Calculate summary statistics
    total_findings = len(security_findings)
    
    # Generate security findings rows (show first 50 findings)
    findings_rows = ""
    for finding in security_findings[:50]:
        severity = finding.get('severity', 'Medium')
        status = finding.get('status', 'Open')
        
        severity_class = f"severity-{severity.lower()}"
        status_class = f"status-{status.lower().replace(' ', '-')}"
        
        findings_rows += f"""
        <tr>
            <td>{finding.get('finding_id', 'N/A')}</td>
            <td>{finding.get('title', 'N/A')}</td>
            <td><span class="{severity_class}">{severity}</span></td>
            <td><span class="{status_class}">{status}</span></td>
            <td>{finding.get('resource_id', 'N/A')}</td>
        </tr>
        """
    
    # Calculate findings by severity and status
    findings_by_severity = {'Critical': 0, 'High': 0, 'Medium': 0, 'Low': 0}
    findings_by_status = {'Open': 0, 'In Progress': 0, 'Resolved': 0}
    
    for finding in security_findings:
        severity = finding.get('severity', 'Medium')
        status = finding.get('status', 'Open')
        
        if severity in findings_by_severity:
            findings_by_severity[severity] += 1
        if status in findings_by_status:
            findings_by_status[status] += 1
    
    # Generate the HTML content
    html_content = f"""<!DOCTYPE html>
<html>
<head>
    <title>Comprehensive Prisma to Wiz Migration Report</title>
    <style>
        * {{
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }}

        body {{
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            color: #333;
        }}

        .header-nav {{
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border-bottom: 1px solid rgba(161, 0, 255, 0.1);
            padding: 1rem 0;
            position: sticky;
            top: 0;
            z-index: 1000;
        }}

        .nav-container {{
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0 2rem;
        }}

        .logo {{
            font-size: 1.8rem;
            font-weight: 700;
            color: #A100FF;
        }}

        .back-button {{
            display: inline-block;
            background: linear-gradient(135deg, #A100FF, #7B2CBF);
            color: white;
            padding: 0.8rem 1.5rem;
            text-decoration: none;
            border-radius: 50px;
            font-weight: 600;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(161, 0, 255, 0.3);
        }}

        .back-button:hover {{
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(161, 0, 255, 0.4);
            color: white;
            text-decoration: none;
        }}

        .main-container {{
            max-width: 1400px;
            margin: 2rem auto;
            padding: 0 2rem;
        }}

        .container {{
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            padding: 3rem;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
            margin-bottom: 2rem;
        }}

        .header {{
            text-align: center;
            margin-bottom: 3rem;
            padding-bottom: 2rem;
            border-bottom: 3px solid #A100FF;
        }}

        .header h1 {{
            color: #A100FF;
            margin: 0;
            font-size: 3rem;
            font-weight: 700;
            margin-bottom: 1rem;
        }}

        .timestamp {{
            color: #666;
            font-size: 1.1rem;
            font-weight: 500;
        }}

        .summary-grid {{
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }}

        .summary-card {{
            background: linear-gradient(135deg, #A100FF, #7B2CBF);
            color: white;
            padding: 2rem;
            border-radius: 16px;
            text-align: center;
            box-shadow: 0 10px 30px rgba(161, 0, 255, 0.3);
            transition: transform 0.3s ease;
        }}

        .summary-card:hover {{
            transform: translateY(-5px);
            box-shadow: 0 15px 40px rgba(161, 0, 255, 0.4);
        }}

        .summary-card h3 {{
            margin: 0 0 1rem 0;
            font-size: 1.2rem;
            opacity: 0.9;
            font-weight: 600;
        }}

        .summary-card .number {{
            font-size: 3rem;
            font-weight: 700;
            margin: 1rem 0;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }}

        .overview-grid {{
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            margin-bottom: 3rem;
        }}

        .overview-card {{
            background: rgba(255, 255, 255, 0.8);
            padding: 2rem;
            border-radius: 16px;
            border-left: 6px solid #A100FF;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease;
        }}

        .overview-card:hover {{
            transform: translateY(-3px);
        }}

        .overview-card h3 {{
            color: #A100FF;
            margin-top: 0;
            font-size: 1.4rem;
            font-weight: 600;
            margin-bottom: 1.5rem;
        }}

        .metric {{
            display: flex;
            justify-content: space-between;
            margin: 1rem 0;
            padding: 0.8rem 0;
            border-bottom: 1px solid rgba(161, 0, 255, 0.1);
            font-weight: 500;
        }}

        .metric:last-child {{
            border-bottom: none;
        }}

        .metric .value {{
            color: #A100FF;
            font-weight: 600;
        }}

        table {{
            width: 100%;
            border-collapse: collapse;
            margin-top: 2rem;
            background: rgba(255, 255, 255, 0.9);
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
        }}

        th {{
            background: linear-gradient(135deg, #A100FF, #7B2CBF);
            color: white;
            padding: 1.2rem;
            text-align: left;
            font-weight: 600;
            font-size: 1rem;
        }}

        td {{
            padding: 1rem 1.2rem;
            border-bottom: 1px solid rgba(161, 0, 255, 0.1);
            transition: background-color 0.3s ease;
        }}

        tr:hover td {{
            background-color: rgba(161, 0, 255, 0.05);
        }}

        tr:last-child td {{
            border-bottom: none;
        }}

        .severity-critical {{
            background: linear-gradient(135deg, #FF6B6B, #FF5252);
            color: white;
            padding: 0.4rem 0.8rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
            text-align: center;
            display: inline-block;
            min-width: 80px;
        }}

        .severity-high {{
            background: linear-gradient(135deg, #FF9500, #FF8C00);
            color: white;
            padding: 0.4rem 0.8rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
            text-align: center;
            display: inline-block;
            min-width: 80px;
        }}

        .severity-medium {{
            background: linear-gradient(135deg, #FFD93D, #FFC107);
            color: #333;
            padding: 0.4rem 0.8rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
            text-align: center;
            display: inline-block;
            min-width: 80px;
        }}

        .severity-low {{
            background: linear-gradient(135deg, #4CAF50, #45A049);
            color: white;
            padding: 0.4rem 0.8rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
            text-align: center;
            display: inline-block;
            min-width: 80px;
        }}

        .status-open {{
            background: linear-gradient(135deg, #FF6B6B, #FF5252);
            color: white;
            padding: 0.4rem 0.8rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
            text-align: center;
            display: inline-block;
            min-width: 100px;
        }}

        .status-in-progress {{
            background: linear-gradient(135deg, #FFD93D, #FFC107);
            color: #333;
            padding: 0.4rem 0.8rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
            text-align: center;
            display: inline-block;
            min-width: 100px;
        }}

        .status-resolved {{
            background: linear-gradient(135deg, #4CAF50, #45A049);
            color: white;
            padding: 0.4rem 0.8rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
            text-align: center;
            display: inline-block;
            min-width: 100px;
        }}

        .section-title {{
            color: #A100FF;
            font-size: 2rem;
            font-weight: 600;
            margin: 2rem 0 1.5rem 0;
            padding-bottom: 0.5rem;
            border-bottom: 2px solid rgba(161, 0, 255, 0.3);
        }}

        @media (max-width: 768px) {{
            .overview-grid {{
                grid-template-columns: 1fr;
            }}
            
            .summary-grid {{
                grid-template-columns: 1fr;
            }}
            
            .container {{
                padding: 2rem;
            }}
            
            .header h1 {{
                font-size: 2rem;
            }}
        }}
    </style>
</head>
<body>
    <div class="header-nav">
        <div class="nav-container">
            <div class="logo">🔒 Accenture Security</div>
            <a href="/" class="back-button">← Back to Dashboard</a>
        </div>
    </div>

    <div class="main-container">
        <div class="container">
            <div class="header">
                <h1>Prisma to Wiz Migration Report</h1>
                <div class="timestamp">Generated on: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}</div>
            </div>

            <div class="summary-grid">
                <div class="summary-card">
                    <h3>Total Findings</h3>
                    <div class="number">{total_findings}</div>
                </div>
                <div class="summary-card">
                    <h3>Critical Findings</h3>
                    <div class="number">{findings_by_severity['Critical']}</div>
                </div>
                <div class="summary-card">
                    <h3>High Findings</h3>
                    <div class="number">{findings_by_severity['High']}</div>
                </div>
                <div class="summary-card">
                    <h3>Open Findings</h3>
                    <div class="number">{findings_by_status['Open']}</div>
                </div>
            </div>

            <div class="overview-grid">
                <div class="overview-card">
                    <h3>Findings by Severity</h3>
                    <div class="metric">
                        <span>Critical</span>
                        <span class="value">{findings_by_severity['Critical']}</span>
                    </div>
                    <div class="metric">
                        <span>High</span>
                        <span class="value">{findings_by_severity['High']}</span>
                    </div>
                    <div class="metric">
                        <span>Medium</span>
                        <span class="value">{findings_by_severity['Medium']}</span>
                    </div>
                    <div class="metric">
                        <span>Low</span>
                        <span class="value">{findings_by_severity['Low']}</span>
                    </div>
                </div>

                <div class="overview-card">
                    <h3>Findings by Status</h3>
                    <div class="metric">
                        <span>Open</span>
                        <span class="value">{findings_by_status['Open']}</span>
                    </div>
                    <div class="metric">
                        <span>In Progress</span>
                        <span class="value">{findings_by_status['In Progress']}</span>
                    </div>
                    <div class="metric">
                        <span>Resolved</span>
                        <span class="value">{findings_by_status['Resolved']}</span>
                    </div>
                </div>
            </div>

            <h2 class="section-title">Detailed Security Findings</h2>
            <table>
                <thead>
                    <tr>
                        <th>Finding ID</th>
                        <th>Title</th>
                        <th>Severity</th>
                        <th>Status</th>
                        <th>Resource ID</th>
                    </tr>
                </thead>
                <tbody>
                    {findings_rows}
                </tbody>
            </table>
        </div>
    </div>
</body>
</html>"""

    # Write the HTML file
    with open('migration_report.html', 'w') as f:
        f.write(html_content)

if __name__ == "__main__":
    generate_html_report()
