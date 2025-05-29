from flask import Flask, render_template, request, jsonify, redirect, url_for, send_file, abort, Blueprint
import json
import os
import sys
import subprocess
from datetime import datetime
import random

# Add parent directory to path to import migration modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from prisma_to_wiz_migrator import migrate_prisma_to_wiz, load_prisma_data
from generate_html_report import generate_html_report

app = Flask(__name__)

class SyntheticDataGenerator:
    def __init__(self):
        self.policy_categories = ["Storage", "Identity & Access", "Database", "Network", "Compute", "Logging & Monitoring"]
        self.severities = ["Critical", "High", "Medium", "Low"]
        self.compliance_frameworks = ["SOC2", "PCI-DSS", "GDPR", "HIPAA", "ISO27001", "NIST", "CIS", "SOX"]
        self.resource_types = ["aws.s3.bucket", "aws.ec2.instance", "aws.rds.instance", "aws.iam.user", "aws.lambda.function"]
        self.regions = ["us-east-1", "us-west-2", "eu-west-1", "ap-southeast-1", "ca-central-1"]
        
    def generate_policies(self, count=10):
        policies = []
        policy_names = [
            "Disallow Public S3 Buckets", "Enforce MFA on IAM Users", "RDS Encryption Required",
            "VPC Flow Logs Enabled", "EBS Volume Encryption", "CloudTrail Logging Enabled",
            "Security Groups - No Open SSH", "Lambda Function Environment Encryption",
            "KMS Key Rotation Enabled", "API Gateway Logging", "ELB Access Logs",
            "CloudFront HTTPS Only"
        ]
        
        for i in range(count):
            policy = {
                "policyId": f"pcp-{str(i+1).zfill(3)}",
                "name": policy_names[i % len(policy_names)],
                "description": self._generate_policy_description(),
                "severity": random.choice(self.severities),
                "category": random.choice(self.policy_categories),
                "compliance": random.sample(self.compliance_frameworks, random.randint(1, 4)),
                "rule": self._generate_rule(),
                "labels": self._generate_labels(),
                "remediation": "Automated remediation available through Wiz platform"
            }
            policies.append(policy)
        return policies
    
    def generate_resources(self, count=10):
        resources = []
        for i in range(count):
            resource_type = random.choice(self.resource_types)
            resource = {
                "resourceId": f"res-{str(i+1).zfill(3)}",
                "name": f"{resource_type.split('.')[-1]}-{random.randint(1000, 9999)}",
                "type": resource_type,
                "region": random.choice(self.regions),
                "compliance_status": random.choice(["Compliant", "Non-Compliant"]),
                "tags": self._generate_tags(),
                "configuration": self._generate_configuration(resource_type)
            }
            resources.append(resource)
        return resources
    
    def generate_compliance_frameworks(self):
        frameworks = []
        selected_frameworks = random.sample(self.compliance_frameworks, 6)
        for framework in selected_frameworks:
            total_controls = random.randint(50, 200)
            compliant_controls = random.randint(int(total_controls * 0.6), total_controls)
            frameworks.append({
                "framework": framework,
                "controls": total_controls,
                "compliant_controls": compliant_controls,
                "compliance_percentage": round((compliant_controls / total_controls) * 100, 1)
            })
        return frameworks
    
    def generate_security_findings(self, count=5):
        findings = []
        finding_titles = [
            "Unencrypted S3 Bucket Detected",
            "IAM User Without MFA",
            "Security Group with Open SSH Access",
            "RDS Instance Without Encryption",
            "Lambda Function with Excessive Permissions",
            "CloudTrail Not Enabled",
            "EBS Volume Unencrypted",
            "API Gateway Without Authentication"
        ]
        
        for i in range(count):
            finding = {
                "finding_id": f"sf-{str(i+1).zfill(3)}",
                "title": finding_titles[i % len(finding_titles)],
                "severity": random.choice(self.severities),
                "status": random.choice(["Open", "Resolved", "In Progress"]),
                "resource_id": f"res-{str(random.randint(1, 10)).zfill(3)}",
                "description": "Security vulnerability identified during compliance scan",
                "remediation_steps": ["Review configuration", "Apply security patches", "Update policies"]
            }
            findings.append(finding)
        return findings
    
    def _generate_policy_description(self):
        descriptions = [
            "Ensures compliance with security best practices and industry standards",
            "Monitors for potential security vulnerabilities and misconfigurations",
            "Enforces encryption requirements for data protection and privacy",
            "Validates access control configurations and permissions",
            "Checks for proper logging and monitoring setup across resources"
        ]
        return random.choice(descriptions)
    
    def _generate_rule(self):
        fields = ["aws.s3.bucket.acl", "aws.iam.user.mfa_enabled", "aws.rds.encrypted", "aws.ec2.security_group"]
        operators = ["equals", "notEquals", "contains", "in"]
        return {
            "field": random.choice(fields),
            "operator": random.choice(operators),
            "value": random.choice([True, False, "public-read", "private"])
        }
    
    def _generate_labels(self):
        return random.sample(["aws", "security", "compliance", "encryption", "access", "monitoring"], 3)
    
    def _generate_tags(self):
        return {
            "Environment": random.choice(["Production", "Development", "Staging"]),
            "Owner": random.choice(["TeamA", "TeamB", "TeamC"]),
            "Project": f"Project-{random.randint(1, 10)}"
        }
    
    def _generate_configuration(self, resource_type):
        configs = {
            "aws.s3.bucket": {"versioning": True, "encryption": "AES256"},
            "aws.ec2.instance": {"instance_type": "t3.medium", "monitoring": True},
            "aws.rds.instance": {"engine": "mysql", "multi_az": True},
            "aws.iam.user": {"mfa_enabled": False, "access_keys": 1},
            "aws.lambda.function": {"runtime": "python3.9", "timeout": 300}
        }
        return configs.get(resource_type, {})

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/generate-data', methods=['POST'])
def generate_data():
    try:
        data = request.json
        policies_count = int(data.get('policies', 12))
        resources_count = int(data.get('resources', 12))
        findings_count = int(data.get('findings', 3))
        
        generator = SyntheticDataGenerator()
        
        synthetic_data = {
            "policies": generator.generate_policies(policies_count),
            "resources": generator.generate_resources(resources_count),
            "compliance_frameworks": generator.generate_compliance_frameworks(),
            "security_findings": generator.generate_security_findings(findings_count),
            "metadata": {
                "generated_at": datetime.now().isoformat(),
                "generator_version": "2.0",
                "total_items": policies_count + resources_count + 6 + findings_count
            }
        }
        
        # Save synthetic data
        parent_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        synthetic_data_path = os.path.join(parent_dir, 'synthetic_prisma_data.json')
        with open(synthetic_data_path, 'w') as f:
            json.dump(synthetic_data, f, indent=2)
        
        return jsonify({
            "success": True,
            "message": "Synthetic data generated successfully",
            "summary": {
                "total_policies": policies_count,
                "total_resources": resources_count,
                "total_compliance_frameworks": 6,
                "total_security_findings": findings_count
            }
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/run-migration', methods=['POST'])
def run_migration():
    try:
        # Get the parent directory path
        parent_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        
        # Load and migrate data using absolute paths
        synthetic_data_path = os.path.join(parent_dir, 'synthetic_prisma_data.json')
        prisma_data = load_prisma_data(synthetic_data_path)
        wiz_data = migrate_prisma_to_wiz(prisma_data)
        
        # Save migration output using absolute paths
        wiz_output_path = os.path.join(parent_dir, 'wiz_output.json')
        with open(wiz_output_path, 'w') as f:
            json.dump(wiz_data, f, indent=2)
        
        # Generate migration report
        from run_migration_with_report import generate_migration_report
        report = generate_migration_report(prisma_data, wiz_data)
        
        migration_report_path = os.path.join(parent_dir, 'migration_report.json')
        with open(migration_report_path, 'w') as f:
            json.dump(report, f, indent=2)
        
        # Generate HTML report
        current_dir = os.getcwd()
        os.chdir(parent_dir)
        generate_html_report()
        os.chdir(current_dir)
        
        return jsonify({
            "success": True,
            "message": "Migration completed successfully",
            "summary": report.get('summary', {}),
            "compliance_overview": report.get('compliance_overview', {}),
            "security_overview": report.get('security_overview', {})
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/reports')
def reports():
    return render_template('reports.html')

@app.route('/download/<filename>')
def download_file(filename):
    try:
        file_path = f'../{filename}'
        if os.path.exists(file_path):
            return send_file(file_path, as_attachment=True)
        else:
            return jsonify({"error": "File not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/view-report/<report_type>')
def view_report(report_type):
    try:
        if report_type == 'html':
            return send_file('../migration_report.html')
        elif report_type == 'json':
            with open('../migration_report.json', 'r') as f:
                data = json.load(f)
            return jsonify(data)
        elif report_type == 'wiz-output':
            with open('../wiz_output.json', 'r') as f:
                data = json.load(f)
            return jsonify(data)
        else:
            return jsonify({"error": "Invalid report type"}), 400
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/status')
def get_status():
    try:
        parent_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        
        files_status = {
            "synthetic_data": os.path.exists(os.path.join(parent_dir, 'synthetic_prisma_data.json')),
            "wiz_output": os.path.exists(os.path.join(parent_dir, 'wiz_output.json')),
            "migration_report": os.path.exists(os.path.join(parent_dir, 'migration_report.json')),
            "html_report": os.path.exists(os.path.join(parent_dir, 'migration_report.html'))
        }
        
        summary = {}
        if files_status["migration_report"]:
            migration_report_path = os.path.join(parent_dir, 'migration_report.json')
            with open(migration_report_path, 'r') as f:
                report = json.load(f)
                summary = report.get('summary', {})
        
        return jsonify({
            "files": files_status,
            "summary": summary,
            "timestamp": datetime.now().isoformat()
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5005)
