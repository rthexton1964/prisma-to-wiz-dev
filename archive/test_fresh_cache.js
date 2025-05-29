const puppeteer = require('puppeteer');

async function testFreshCache() {
    const browser = await puppeteer.launch({ 
        headless: false, 
        slowMo: 500,
        defaultViewport: { width: 1400, height: 900 },
        args: ['--disable-web-security', '--disable-features=VizDisplayCompositor']
    });
    
    const page = await browser.newPage();
    
    // Clear all cache and cookies
    await page.setCacheEnabled(false);
    const client = await page.target().createCDPSession();
    await client.send('Network.clearBrowserCookies');
    await client.send('Network.clearBrowserCache');
    
    try {
        console.log('🎪 Rex-AI-Palooza Fresh Cache Test');
        console.log('==================================\n');
        
        // Go directly to the NEW migration report page
        await page.goto('http://localhost:8000/migration_report_new.html', { 
            waitUntil: 'networkidle0' 
        });
        await page.waitForSelector('#generateTestDataBtn');
        console.log('✅ 1. Fresh page loaded (migration_report_new.html)');
        
        // Set VERY distinctive custom values
        console.log('\n🔄 Setting unique test values...');
        await page.evaluate(() => {
            document.getElementById('policies-count').value = '77'; // Unique value
            document.getElementById('resources-count').value = '333'; // Unique value  
            document.getElementById('findings-count').value = '22'; // Unique value
        });
        
        console.log('   📋 Test Policies: 77');
        console.log('   🏗️ Test Resources: 333');
        console.log('   🛡️ Test Findings: 22');
        
        // Generate data with these unique values
        await page.click('#generateTestDataBtn');
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Complete migration
        await page.click('#proceedToMigrationBtn');
        await new Promise(resolve => setTimeout(resolve, 15000));
        console.log('✅ 2. Migration completed');
        
        // Open report
        await page.click('#reportBtn');
        await new Promise(resolve => setTimeout(resolve, 3000));
        console.log('✅ 3. Report opened');
        
        // Check summary cards for correct values
        const summaryValues = await page.evaluate(() => {
            return {
                policies: document.querySelector('.summary-card:nth-child(1) .card-value')?.textContent || 'Not found',
                resources: document.querySelector('.summary-card:nth-child(2) .card-value')?.textContent || 'Not found',
                compliance: document.querySelector('.summary-card:nth-child(3) .card-value')?.textContent || 'Not found',
                findings: document.querySelector('.summary-card:nth-child(4) .card-value')?.textContent || 'Not found'
            };
        });
        
        console.log('\n📊 Summary Card Values:');
        console.log(`   📋 Policies: ${summaryValues.policies}`);
        console.log(`   🏗️ Resources: ${summaryValues.resources}`);
        console.log(`   🔒 Compliance: ${summaryValues.compliance}`);
        console.log(`   🛡️ Findings: ${summaryValues.findings}`);
        
        // Parse the values to check
        const policiesMatch = summaryValues.policies.includes('77');
        const resourcesMatch = summaryValues.resources.includes('333');
        const findingsMatch = summaryValues.findings.includes('22');
        
        console.log('\n✅ Cache Test Results:');
        console.log(`   📋 Policies (77): ${policiesMatch ? '✅ CORRECT' : '❌ STILL CACHED'}`);
        console.log(`   🏗️ Resources (333): ${resourcesMatch ? '✅ CORRECT' : '❌ STILL CACHED'}`);
        console.log(`   🛡️ Findings (22): ${findingsMatch ? '✅ CORRECT' : '❌ STILL CACHED'}`);
        
        if (policiesMatch && resourcesMatch && findingsMatch) {
            console.log('\n🎉 SUCCESS! Cache cleared - using fresh input values!');
        } else {
            console.log('\n⚠️  Still showing cached values. Try hard refresh (Cmd+Shift+R)');
        }
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
    
    // Keep browser open for manual inspection
    console.log('\n🔍 Browser kept open for manual inspection...');
    // await browser.close();
}

testFreshCache();
