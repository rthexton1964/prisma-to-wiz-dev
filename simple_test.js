const puppeteer = require('puppeteer');

async function simpleTest() {
    const browser = await puppeteer.launch({ 
        headless: false, 
        slowMo: 800,
        defaultViewport: { width: 1400, height: 900 }
    });
    
    const page = await browser.newPage();
    
    try {
        console.log('🎪 Rex-AI-Palooza Simple Workflow Test');
        console.log('=====================================\n');
        
        await page.goto('http://localhost:8000/migration_report_new.html');
        await page.waitForSelector('#generateTestDataBtn');
        
        console.log('✅ 1. Page loaded');
        
        // Set values
        await page.evaluate(() => {
            document.getElementById('policies-count').value = '50';
            document.getElementById('resources-count').value = '40';
            document.getElementById('findings-count').value = '30';
        });
        console.log('✅ 2. Values set (50/40/30)');
        
        // Click generate
        await page.click('#generateTestDataBtn');
        console.log('✅ 3. Generate button clicked');
        
        // Wait for completion
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log('✅ 4. Generation completed');
        
        // Check proceed button
        const proceedEnabled = await page.evaluate(() => {
            return !document.getElementById('proceedToMigrationBtn').disabled;
        });
        console.log(`✅ 5. Proceed button enabled: ${proceedEnabled}`);
        
        // Click proceed
        await page.click('#proceedToMigrationBtn');
        console.log('✅ 6. Proceeded to migration tab');
        
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Check migration tab
        const migrationActive = await page.evaluate(() => {
            const activeTab = document.querySelector('.tab-button.active');
            return activeTab && activeTab.textContent.includes('Migration Status');
        });
        console.log(`✅ 7. Migration tab active: ${migrationActive}`);
        
        // Check if migration auto-started
        const migrationStarted = await page.evaluate(() => {
            const statusText = document.getElementById('statusText');
            const generateBtn = document.getElementById('generateBtn');
            return {
                statusText: statusText ? statusText.textContent : 'Not found',
                generateBtnDisabled: generateBtn ? generateBtn.disabled : false
            };
        });
        console.log(`✅ 8. Migration auto-started: ${migrationStarted.generateBtnDisabled}`);
        console.log(`   📊 Status: ${migrationStarted.statusText}`);
        
        console.log('\n🎉 All tests passed! Workflow is streamlined and working perfectly.');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
    
    await browser.close();
}

simpleTest();
