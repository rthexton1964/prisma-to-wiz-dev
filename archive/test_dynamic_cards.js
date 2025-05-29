const puppeteer = require('puppeteer');

async function testDynamicCards() {
    const browser = await puppeteer.launch({ 
        headless: false, 
        slowMo: 800,
        defaultViewport: { width: 1400, height: 900 }
    });
    
    const page = await browser.newPage();
    
    try {
        console.log('🎪 Rex-AI-Palooza Dynamic Cards & Restart Test');
        console.log('==============================================\n');
        
        await page.goto('http://localhost:8000/migration_report_new.html');
        await page.waitForSelector('#generateTestDataBtn');
        console.log('✅ 1. Page loaded successfully');
        
        // Test with custom values that are very distinctive
        console.log('\n🔄 Setting custom test values...');
        await page.evaluate(() => {
            document.getElementById('policies-count').value = '123';
            document.getElementById('resources-count').value = '456'; 
            document.getElementById('findings-count').value = '789';
        });
        
        console.log('   📋 Test Policies: 123');
        console.log('   🏗️ Test Resources: 456');
        console.log('   🛡️ Test Findings: 789');
        
        // Generate data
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
        
        // Check summary cards
        const summaryCards = await page.evaluate(() => {
            return {
                policies: document.getElementById('policies-summary')?.textContent || 'Not found',
                resources: document.getElementById('resources-summary')?.textContent || 'Not found',
                compliance: document.getElementById('compliance-summary')?.textContent || 'Not found',
                findings: document.getElementById('findings-summary')?.textContent || 'Not found'
            };
        });
        
        console.log('\n📊 Summary Cards After Migration:');
        console.log(`   📋 Policies: ${summaryCards.policies} (expected: 123/123)`);
        console.log(`   🏗️ Resources: ${summaryCards.resources} (expected: 456/456)`);
        console.log(`   🔒 Compliance: ${summaryCards.compliance} (expected: 6/6)`);
        console.log(`   🛡️ Findings: ${summaryCards.findings} (expected: 789/789)`);
        
        // Validate results
        const policiesCorrect = summaryCards.policies === '123/123';
        const resourcesCorrect = summaryCards.resources === '456/456';
        const complianceCorrect = summaryCards.compliance === '6/6';
        const findingsCorrect = summaryCards.findings === '789/789';
        
        console.log('\n✅ Dynamic Cards Validation:');
        console.log(`   📋 Policies: ${policiesCorrect ? '✅ CORRECT' : '❌ WRONG'}`);
        console.log(`   🏗️ Resources: ${resourcesCorrect ? '✅ CORRECT' : '❌ WRONG'}`);
        console.log(`   🔒 Compliance: ${complianceCorrect ? '✅ CORRECT' : '❌ WRONG'}`);
        console.log(`   🛡️ Findings: ${findingsCorrect ? '✅ CORRECT' : '❌ WRONG'}`);
        
        if (policiesCorrect && resourcesCorrect && complianceCorrect && findingsCorrect) {
            console.log('\n🎉 SUCCESS! Summary cards are now dynamic!');
        } else {
            console.log('\n❌ Some cards still showing wrong values');
        }
        
        // Test restart functionality
        console.log('\n🔄 Testing Restart Functionality...');
        await page.evaluate(() => {
            restartTest();
        });
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Check if restart worked
        const restartValues = await page.evaluate(() => {
            return {
                policies: document.getElementById('policies-count').value,
                resources: document.getElementById('resources-count').value,
                findings: document.getElementById('findings-count').value,
                policiesSummary: document.getElementById('policies-summary').textContent,
                resourcesSummary: document.getElementById('resources-summary').textContent,
                findingsSummary: document.getElementById('findings-summary').textContent,
                timestampText: document.getElementById('timestamp').textContent
            };
        });
        
        console.log('\n📋 After Restart:');
        console.log(`   📋 Policies Input: ${restartValues.policies} (expected: 50)`);
        console.log(`   🏗️ Resources Input: ${restartValues.resources} (expected: 100)`);
        console.log(`   🛡️ Findings Input: ${restartValues.findings} (expected: 30)`);
        console.log(`   📊 Policies Summary: ${restartValues.policiesSummary} (expected: 50/50)`);
        console.log(`   📊 Resources Summary: ${restartValues.resourcesSummary} (expected: 100/100)`);
        console.log(`   📊 Findings Summary: ${restartValues.findingsSummary} (expected: 30/30)`);
        console.log(`   ⏰ Timestamp: ${restartValues.timestampText}`);
        
        const restartSuccess = restartValues.policies === '50' && 
                              restartValues.resources === '100' && 
                              restartValues.findings === '30' &&
                              restartValues.policiesSummary === '50/50' &&
                              restartValues.resourcesSummary === '100/100' &&
                              restartValues.findingsSummary === '30/30';
        
        console.log('\n✅ Restart Test Results:');
        console.log(`   🔄 Restart Function: ${restartSuccess ? '✅ WORKING' : '❌ FAILED'}`);
        
        if (restartSuccess) {
            console.log('\n🎉 SUCCESS! Both dynamic cards and restart functionality work!');
        }
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
    
    console.log('\n🔍 Browser kept open for inspection...');
    // Keep browser open
}

testDynamicCards();
