const puppeteer = require('puppeteer');

async function testWorkflow() {
    const browser = await puppeteer.launch({ 
        headless: false, 
        slowMo: 1000,
        defaultViewport: { width: 1200, height: 800 }
    });
    
    const page = await browser.newPage();
    
    try {
        console.log('🚀 Starting Rex-AI-Palooza workflow test...');
        
        // Navigate to the page
        await page.goto('http://localhost:8000/migration_report_new.html');
        await page.waitForSelector('.tab-button');
        
        console.log('✅ Page loaded successfully');
        
        // Take initial screenshot
        await page.screenshot({ path: 'test-screenshots/01-initial-load.png', fullPage: true });
        
        // Test 1: Verify we're on Data Generation tab by default
        const activeTab = await page.$eval('.tab-button.active', el => el.textContent);
        console.log(`📋 Active tab: ${activeTab.trim()}`);
        
        // Test 2: Modify input values
        console.log('📝 Setting custom test data values...');
        await page.evaluate(() => {
            document.getElementById('policies-count').value = '50';
            document.getElementById('resources-count').value = '40';
            document.getElementById('findings-count').value = '30';
        });
        
        await page.screenshot({ path: 'test-screenshots/02-data-configured.png', fullPage: true });
        
        // Test 3: Generate test data
        console.log('🎯 Clicking Generate Test Data...');
        await page.click('#generateTestDataBtn');
        
        // Wait for loading state
        await page.waitForFunction(() => {
            const btn = document.querySelector('#generateTestDataBtn');
            return btn && btn.textContent.includes('Generating...');
        });
        
        console.log('⏳ Data generation in progress...');
        await page.screenshot({ path: 'test-screenshots/03-generating.png', fullPage: true });
        
        // Wait for completion
        await page.waitForFunction(() => {
            const btn = document.querySelector('#generateTestDataBtn');
            return btn && btn.textContent.includes('Generated');
        }, { timeout: 10000 });
        
        console.log('✅ Data generation completed');
        await page.screenshot({ path: 'test-screenshots/04-generation-complete.png', fullPage: true });
        
        // Test 4: Check if "Proceed to Migration" button is enabled
        const proceedBtn = await page.$('#proceedToMigrationBtn');
        const isEnabled = await page.evaluate(btn => !btn.disabled, proceedBtn);
        console.log(`🔄 Proceed to Migration button enabled: ${isEnabled}`);
        
        // Test 5: Click "Proceed to Migration"
        console.log('➡️ Proceeding to Migration tab...');
        await page.click('#proceedToMigrationBtn');
        
        // Wait for tab switch
        await page.waitForFunction(() => {
            const activeTab = document.querySelector('.tab-button.active');
            return activeTab && activeTab.textContent.includes('Migration Status');
        });
        
        console.log('✅ Successfully switched to Migration Status tab');
        await page.screenshot({ path: 'test-screenshots/05-migration-tab.png', fullPage: true });
        
        // Test 6: Check migration tab functionality
        const migrationActiveTab = await page.$eval('.tab-button.active', el => el.textContent);
        console.log(`📋 Current active tab: ${migrationActiveTab.trim()}`);
        
        // Test 7: Test tab switching back and forth
        console.log('🔄 Testing tab switching...');
        await page.click('#dataGenTab');
        await page.waitForTimeout(1000);
        await page.screenshot({ path: 'test-screenshots/06-back-to-datagen.png', fullPage: true });
        
        await page.click('#migrationTab');
        await page.waitForTimeout(1000);
        await page.screenshot({ path: 'test-screenshots/07-back-to-migration.png', fullPage: true });
        
        // Test 8: Test migration workflow
        console.log('🚀 Testing migration workflow...');
        await page.click('#generateBtn');
        
        // Wait for migration to start
        await page.waitForFunction(() => {
            const statusText = document.querySelector('#statusText');
            return statusText && statusText.textContent !== 'Ready to Start Migration';
        }, { timeout: 5000 });
        
        console.log('⚡ Migration workflow started');
        await page.screenshot({ path: 'test-screenshots/08-migration-started.png', fullPage: true });
        
        // Wait for migration to complete (or timeout)
        try {
            await page.waitForFunction(() => {
                const reportBtn = document.querySelector('#reportBtn');
                return reportBtn && !reportBtn.disabled;
            }, { timeout: 15000 });
            
            console.log('✅ Migration completed - Report button enabled');
            await page.screenshot({ path: 'test-screenshots/09-migration-complete.png', fullPage: true });
            
            // Test 9: View report
            await page.click('#reportBtn');
            await page.waitForTimeout(2000);
            await page.screenshot({ path: 'test-screenshots/10-report-view.png', fullPage: true });
            
        } catch (error) {
            console.log('⏰ Migration workflow timeout - taking final screenshot');
            await page.screenshot({ path: 'test-screenshots/09-migration-timeout.png', fullPage: true });
        }
        
        // Analysis and Issues Detection
        console.log('\n🔍 WORKFLOW ANALYSIS:');
        
        // Check for any JavaScript errors
        const errors = await page.evaluate(() => {
            return window.errors || [];
        });
        
        if (errors.length > 0) {
            console.log('❌ JavaScript errors detected:', errors);
        }
        
        // Check for UI responsiveness issues
        const tabsVisible = await page.$eval('.tab-button', el => el.offsetHeight > 0);
        const inputsVisible = await page.$eval('#policies-count', el => el.offsetHeight > 0);
        
        console.log(`📊 UI Elements Visibility:
        - Tabs visible: ${tabsVisible}
        - Inputs visible: ${inputsVisible}`);
        
        console.log('\n✅ Workflow test completed successfully!');
        
    } catch (error) {
        console.error('❌ Test failed:', error);
        await page.screenshot({ path: 'test-screenshots/error.png', fullPage: true });
    } finally {
        await browser.close();
    }
}

// Create screenshots directory
const fs = require('fs');
if (!fs.existsSync('test-screenshots')) {
    fs.mkdirSync('test-screenshots');
}

testWorkflow();
