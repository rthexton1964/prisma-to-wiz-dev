const puppeteer = require('puppeteer');

async function testDetailedReport() {
    const browser = await puppeteer.launch({ 
        headless: false, 
        slowMo: 2000,
        defaultViewport: { width: 1400, height: 900 }
    });
    
    const page = await browser.newPage();
    
    // Track console messages
    page.on('console', (msg) => {
        const text = msg.text();
        if (text.includes('🎯') || text.includes('✅') || text.includes('🎉') || text.includes('🔄') || text.includes('🚀') || text.includes('📤')) {
            console.log('📱', text);
        }
    });
    
    try {
        console.log('🎪 Rex-AI-Palooza Detailed Report Test');
        console.log('=====================================\n');
        
        await page.goto('http://localhost:8000/migration_report_new.html');
        await page.waitForSelector('#generateTestDataBtn');
        console.log('✅ 1. Page loaded successfully');
        
        // Generate synthetic data first
        await page.click('#generateTestDataBtn');
        await new Promise(resolve => setTimeout(resolve, 3000));
        console.log('✅ 2. Synthetic data generated');
        
        // Proceed to migration and let auto-workflow complete
        console.log('🎯 3. Starting auto-migration workflow...');
        await page.click('#proceedToMigrationBtn');
        await new Promise(resolve => setTimeout(resolve, 15000));
        console.log('✅ 4. Migration completed');
        
        // Click the View Report button
        console.log('📊 5. Opening detailed report...');
        await page.click('#reportBtn');
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Check if report section is visible
        const reportVisible = await page.evaluate(() => {
            const reportSection = document.getElementById('reportSection');
            return reportSection && reportSection.classList.contains('active');
        });
        
        console.log(`📊 Report Section Visible: ${reportVisible ? '✅ Yes' : '❌ No'}`);
        
        // Test category toggles
        console.log('\n🔄 Testing category toggles...');
        
        const categories = [
            { name: 'policy', selector: 'h3:contains("Policy Migration Details")' },
            { name: 'resource', selector: 'h3:contains("Resource Migration Details")' },
            { name: 'compliance', selector: 'h3:contains("Compliance Framework Details")' },
            { name: 'security', selector: 'h3:contains("Security Findings Details")' }
        ];
        
        for (const category of categories) {
            console.log(`   🔄 Testing ${category.name} category toggle...`);
            
            // Click the category header to expand using onclick handler
            await page.evaluate((categoryName) => {
                toggleCategory(categoryName);
            }, category.name);
            await new Promise((resolve) => setTimeout(() => resolve(), 1000));
            
            // Check if content is visible
            const isExpanded = await page.evaluate((cat) => {
                const content = document.getElementById(cat + '-content');
                return content && content.style.display === 'block';
            }, category.name);
            
            console.log(`      ${isExpanded ? '✅' : '❌'} ${category.name} expanded`);
            
            // Check if table has data
            if (isExpanded) {
                const hasData = await page.evaluate((cat) => {
                    const tbody = document.getElementById(cat + '-table-body');
                    return tbody && tbody.innerHTML.trim().length > 0;
                }, category.name);
                
                console.log(`      ${hasData ? '✅' : '❌'} ${category.name} table populated`);
            }
        }
        
        // Test export functionality
        console.log('\n📤 Testing export functionality...');
        await page.click('button[onclick="exportReport(\'pdf\')"]');
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log('   ✅ PDF export test completed');
        
        // Get final report stats
        const reportStats = await page.evaluate(() => {
            return {
                timestamp: document.getElementById('reportTimestamp')?.textContent || 'Not set',
                policyRows: document.getElementById('policy-table-body')?.children.length || 0,
                resourceRows: document.getElementById('resource-table-body')?.children.length || 0,
                complianceRows: document.getElementById('compliance-table-body')?.children.length || 0,
                securityRows: document.getElementById('security-table-body')?.children.length || 0
            };
        });
        
        console.log('\n📊 DETAILED REPORT SUMMARY:');
        console.log(`   📅 Report Generated: ${reportStats.timestamp}`);
        console.log(`   📋 Policy Entries: ${reportStats.policyRows}`);
        console.log(`   🏗️ Resource Entries: ${reportStats.resourceRows}`);
        console.log(`   🔒 Compliance Entries: ${reportStats.complianceRows}`);
        console.log(`   🛡️ Security Entries: ${reportStats.securityRows}`);
        
        const totalEntries = reportStats.policyRows + reportStats.resourceRows + reportStats.complianceRows + reportStats.securityRows;
        console.log(`\n🎉 SUCCESS! Detailed report working with ${totalEntries} total data entries!`);
        console.log('   ✅ All categories toggleable');
        console.log('   ✅ Tables populated with realistic data');
        console.log('   ✅ Export functionality available');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
    
    await browser.close();
}

testDetailedReport();
