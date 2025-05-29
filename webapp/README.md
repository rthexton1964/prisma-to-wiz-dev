# Prisma to Wiz Migration Web Platform

## Overview

A comprehensive web application designed in Accenture's style for end-to-end testing of the Prisma to Wiz migration process. This platform provides synthetic data generation, migration execution, and detailed reporting capabilities.

## Features

### 🎯 Core Functionality
- **Synthetic Data Generation**: Create realistic test data for policies, resources, compliance frameworks, and security findings
- **Migration Execution**: Transform Prisma Cloud policies to Wiz-compatible format
- **Interactive Dashboard**: Real-time status monitoring and progress tracking
- **Comprehensive Reports**: Visual analytics, JSON exports, and downloadable reports

### 🎨 Design Features
- **Accenture Branding**: Professional purple (#A100FF) color scheme and modern UI
- **Responsive Design**: Mobile-friendly interface with grid layouts
- **Interactive Elements**: Progress bars, loading animations, and real-time updates
- **Modern UX**: Gradient backgrounds, hover effects, and smooth transitions

### 📊 Reporting Capabilities
- **Interactive HTML Dashboard**: Visual charts and metrics with tabbed interface
- **JSON Reports**: Detailed migration status and metadata
- **Wiz Output**: Migrated policies in Wiz-compatible format
- **Download Options**: Export reports for offline analysis

## Installation

1. **Install Dependencies**:
   ```bash
   pip3 install Flask==2.3.3 Werkzeug==2.3.7
   ```

2. **Run the Application**:
   ```bash
   cd webapp
   python3 app.py
   ```

3. **Access the Platform**:
   - Open your browser to `http://localhost:5000`
   - The application will be available with the full Accenture-styled interface

## Usage

### 1. Generate Synthetic Data
- Configure the number of policies, resources, and security findings
- Click "Generate Test Data" to create realistic test data
- Data includes compliance frameworks, security findings, and metadata

### 2. Execute Migration
- Click "Start Migration" to transform Prisma data to Wiz format
- Monitor progress with the real-time progress bar
- View migration results and success metrics

### 3. Access Reports
- **Interactive Dashboard**: Visual analytics with charts and tabs
- **JSON Report**: Detailed migration status and metadata
- **Wiz Output**: Migrated policies in Wiz format
- **Download**: Export reports for offline analysis

## API Endpoints

- `GET /` - Main dashboard interface
- `POST /generate-data` - Generate synthetic test data
- `POST /run-migration` - Execute migration process
- `GET /api/status` - Get current migration status
- `GET /view-report/<type>` - View specific report types
- `GET /download/<filename>` - Download report files

## Technical Stack

- **Backend**: Flask 2.3.3 (Python web framework)
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Custom CSS with Accenture branding
- **Icons**: Font Awesome 6.0
- **Data Format**: JSON for all data exchange

## File Structure

```
webapp/
├── app.py                 # Main Flask application
├── templates/
│   ├── index.html        # Main dashboard interface
│   └── reports.html      # Reports page
├── requirements.txt      # Python dependencies
└── README.md            # This file
```

## Features in Detail

### Synthetic Data Generator
- **Policies**: Security policies with categories, severities, and compliance mappings
- **Resources**: Cloud resources with configurations and tags
- **Compliance Frameworks**: SOC2, PCI-DSS, GDPR, HIPAA, ISO27001, NIST, CIS, SOX
- **Security Findings**: Realistic security vulnerabilities with remediation steps

### Migration Engine
- **Policy Mapping**: Transform Prisma policies to Wiz format
- **Resource Conversion**: Map cloud resources with proper field conversions
- **Compliance Integration**: Maintain compliance framework associations
- **Metadata Preservation**: Retain important metadata during migration

### Reporting System
- **Real-time Status**: Live updates of migration progress
- **Visual Analytics**: Charts, graphs, and interactive dashboards
- **Export Options**: JSON, HTML, and downloadable formats
- **Compliance Metrics**: Detailed compliance percentage tracking

## Security Considerations

- Development server (not for production use)
- Local file system access for report generation
- No authentication (demo/testing environment)
- Input validation for synthetic data parameters

## Support

For technical support or questions about the migration platform:
- Review the generated reports for detailed migration status
- Check the console output for debugging information
- Verify all required files are present in the project directory

## License

© 2024 Accenture. All rights reserved.
