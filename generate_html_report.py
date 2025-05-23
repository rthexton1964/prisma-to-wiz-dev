import json
from datetime import datetime

def generate_html_report():
    # Read the JSON report
    with open('migration_report.json', 'r') as f:
        report = json.load(f)
    
    # Generate policy rows
    policy_rows = ""
    for policy in report['policy_status']:
        policy_rows += f"""
        <tr>
            <td>{policy['id']}</td>
            <td>{policy['name']}</td>
            <td><span class="status {'success' if policy['status'] == 'Success' else 'failure'}">{policy['status']}</span></td>
        </tr>
        """

    # Generate resource rows
    resource_rows = ""
    for resource in report['resource_status']:
        resource_rows += f"""
        <tr>
            <td>{resource['id']}</td>
            <td>{resource['name']}</td>
            <td>{resource['type']}</td>
            <td><span class="status {'success' if resource['status'] == 'Success' else 'failure'}">{resource['status']}</span></td>
        </tr>
        """
    
    html = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <title>Prisma to Wiz Migration Report</title>
        <style>
            body {{
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
                line-height: 1.6;
                max-width: 1200px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f5f5f7;
            }}
            .container {{
                background: white;
                padding: 30px;
                border-radius: 10px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }}
            h1, h2 {{
                color: #1d1d1f;
                margin-bottom: 20px;
            }}
            .summary-box {{
                background: #f8f9fa;
                padding: 20px;
                border-radius: 8px;
                margin-bottom: 30px;
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 20px;
            }}
            .summary-item {{
                text-align: center;
            }}
            .summary-item h3 {{
                margin: 0;
                color: #666;
                font-size: 14px;
            }}
            .summary-item p {{
                margin: 5px 0 0;
                font-size: 24px;
                font-weight: bold;
                color: #007aff;
            }}
            table {{
                width: 100%;
                border-collapse: collapse;
                margin: 20px 0;
                background: white;
            }}
            th, td {{
                padding: 12px 15px;
                text-align: left;
                border-bottom: 1px solid #eee;
            }}
            th {{
                background-color: #f8f9fa;
                font-weight: 600;
            }}
            .status {{
                padding: 4px 8px;
                border-radius: 4px;
                font-weight: 500;
            }}
            .success {{
                background-color: #e3fcef;
                color: #0a7b3e;
            }}
            .failure {{
                background-color: #ffe5e5;
                color: #cf1124;
            }}
            .timestamp {{
                color: #666;
                font-size: 14px;
                margin-bottom: 30px;
            }}
        </style>
    </head>
    <body>
        <div class="container">
            <h1>Prisma to Wiz Migration Report</h1>
            <div class="timestamp">Generated on: {report['timestamp']}</div>
            
            <div class="summary-box">
                <div class="summary-item">
                    <h3>Total Policies</h3>
                    <p>{report['summary']['total_policies']}</p>
                </div>
                <div class="summary-item">
                    <h3>Migrated Policies</h3>
                    <p>{report['summary']['migrated_policies']}</p>
                </div>
                <div class="summary-item">
                    <h3>Total Resources</h3>
                    <p>{report['summary']['total_resources']}</p>
                </div>
                <div class="summary-item">
                    <h3>Migrated Resources</h3>
                    <p>{report['summary']['migrated_resources']}</p>
                </div>
            </div>

            <h2>Policy Migration Status</h2>
            <table>
                <thead>
                    <tr>
                        <th>Policy ID</th>
                        <th>Name</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {policy_rows}
                </tbody>
            </table>

            <h2>Resource Migration Status</h2>
            <table>
                <thead>
                    <tr>
                        <th>Resource ID</th>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {resource_rows}
                </tbody>
            </table>
        </div>
    </body>
    </html>
    """
    
    with open('migration_report.html', 'w') as f:
        f.write(html)

if __name__ == '__main__':
    generate_html_report()
