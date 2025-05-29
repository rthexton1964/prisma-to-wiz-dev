const puppeteer = require('puppeteer');

async function testAutoMigration() {
    const browser = await puppeteer.launch({ 
        headless: false, 
        slowMo: 1000,
        defaultViewport: { width: 1400, height: 900 }
    });
    
    const page = await browser.newPage();
    
    // Log console messages for debugging
    page.on('console', (msg) => {
        const text = msg.text();
        if (text.includes('🚀') || text.includes('✅') || text.includes('🎉') || text.includes('🔄')) {
            console.log('📱', text);
        }
    });
    
    try {
        console.log('🎪 Testing Auto-Migration Workflow');
        console.log('===================================\n');
        
        // Step 1: Load page and generate data
        await page.goto('http://localhost:8000/migration_report_new.html');
        await page.waitForSelector('#generateTestDataBtn');
        console.log('✅ 1. Page loaded');
        
        // Set values
        await page.evaluate(() => {
            document.getElementById('policies-count').value = '25';
            document.getElementById('resources-count').value = '20';
            document.getElementById('findings-count').value = '15';
        });
        console.log('✅ 2. Values set (25/20/15)');
        
        // Generate synthetic data
        await page.click('#generateTestDataBtn');
        console.log('✅ 3. Generated synthetic data');
        
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Check if proceed button is enabled
        const proceedEnabled = await page.evaluate(() => {
            return !document.getElementById('proceedToMigrationBtn').disabled;
        });
        console.log(`✅ 4. Proceed button enabled: ${proceedEnabled}`);
        
        // Click proceed to migration - this should auto-start the migration
        console.log('🎯 5. Clicking "Proceed to Migration" - should auto-start...');
        await page.click('#proceedToMigrationBtn');
        
        // Wait for tab switch
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Check if migration tab is active
        const migrationTabActive = await page.evaluate(() => {
            const activeTab = document.querySelector('.tab-button.active');
            return activeTab && activeTab.textContent.includes('Migration Status');
        });
        console.log(`✅ 6. Migration tab active: ${migrationTabActive}`);
        
        // Wait for auto-migration to start
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Check migration status
        const migrationStatus = await page.evaluate(() => {
            const statusText = document.getElementById('statusText');
            const statusIcon = document.getElementById('statusIcon');
            return {
                statusText: statusText ? statusText.textContent : 'Not found',
                statusIcon: statusIcon ? statusIcon.textContent : 'Not found',
                generateBtnDisabled: document.getElementById('generateBtn') ? document.getElementById('generateBtn').disabled : false
            };
        });
        
        console.log(`✅ 7. Migration Status:`);
        console.log(`   📊 Status Text: ${migrationStatus.statusText}`);
        console.log(`   🔸 Status Icon: ${migrationStatus.statusIcon}`);
        console.log(`   🎯 Generate Button Disabled: ${migrationStatus.generateBtnDisabled}`);
        
        // Wait for migration to progress
        console.log('⏳ 8. Waiting for migration to progress...');
        await new Promise(resolve => setTimeout(resolve, 5000));
        
        const finalStatus = await page.evaluate(() => {
            const statusText = document.getElementById('statusText');
            const progressBar = document.getElementById('progressBar');
            return {
                statusText: statusText ? statusText.textContent : 'Not found',
                progressWidth: progressBar ? progressBar.style.width : '0%'
            };
        });
        
        console.log(`✅ 9. Final Status:`);
        console.log(`   📊 Status: ${finalStatus.statusText}`);
        console.log(`   📈 Progress: ${finalStatus.progressWidth}`);
        
        const isAutoMigrationWorking = 
            migrationStatus.generateBtnDisabled || 
            !migrationStatus.statusText.includes('Ready to Start') ||
            finalStatus.progressWidth !== '0%';
            
        console.log(`\n🎯 AUTO-MIGRATION WORKING: ${isAutoMigrationWorking ? '✅ YES' : '❌ NO'}`);
        
        if (isAutoMigrationWorking) {
            console.log('🎉 Success! Migration automatically starts when switching tabs.');
        } else {
            console.log('⚠️  Migration did not auto-start. May need manual intervention.');
        }
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
    
    await browser.close();
}

testAutoMigration();
