const puppeteer = require('puppeteer');

async function completeWorkflowTest() {
    const browser = await puppeteer.launch({ 
        headless: false, 
        slowMo: 2000,
        defaultViewport: { width: 1400, height: 900 }
    });
    
    const page = await browser.newPage();
    
    page.on('console', (msg) => {
        const text = msg.text();
        if (text.includes('🎯') || text.includes('✅') || text.includes('🎉') || text.includes('🔄') || text.includes('🚀')) {
            console.log('📱', text);
        }
    });
    
    try {
        console.log('🎪 Complete Rex-AI-Palooza Auto-Migration Workflow Test');
        console.log('=====================================================\n');
        
        await page.goto('http://localhost:8000/migration_report_new.html');
        await page.waitForSelector('#generateTestDataBtn');
        console.log('✅ 1. Page loaded successfully');
        
        console.log('✅ 2. Setting test values (25/20/15)...');
        await page.evaluate(() => {
            document.getElementById('policies-count').value = '25';
            document.getElementById('resources-count').value = '20';
            document.getElementById('findings-count').value = '15';
        });
        
        console.log('🎯 3. Generating synthetic data...');
        await page.click('#generateTestDataBtn');
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        console.log('🚀 4. Proceeding to migration (should auto-start)...');
        await page.click('#proceedToMigrationBtn');
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        console.log('⏳ 5. Waiting for data generation in migration tab...');
        await new Promise(resolve => setTimeout(resolve, 4000));
        
        console.log('🔥 6. Waiting for auto-migration to start...');
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        const midStatus = await page.evaluate(() => {
            return {
                statusText: document.getElementById('statusText').textContent,
                progress: document.getElementById('progressBar').style.width,
                statusIcon: document.getElementById('statusIcon').textContent
            };
        });
        console.log(`📊 Mid-workflow status: ${midStatus.statusIcon} ${midStatus.statusText} (${midStatus.progress})`);
        
        console.log('⏰ 7. Waiting for migration to complete...');
        await new Promise(resolve => setTimeout(resolve, 10000));
        
        const finalStatus = await page.evaluate(() => {
            return {
                statusText: document.getElementById('statusText').textContent,
                progress: document.getElementById('progressBar').style.width,
                statusIcon: document.getElementById('statusIcon').textContent,
                reportBtnEnabled: !document.getElementById('reportBtn').disabled
            };
        });
        
        console.log('🎉 8. FINAL RESULTS:');
        console.log(`   📊 Status: ${finalStatus.statusIcon} ${finalStatus.statusText}`);
        console.log(`   📈 Progress: ${finalStatus.progress}`);
        console.log(`   📄 Report Button Enabled: ${finalStatus.reportBtnEnabled}`);
        
        if (finalStatus.statusText.includes('Complete') && finalStatus.progress === '100%') {
            console.log('\n🎉 SUCCESS! Complete auto-migration workflow working perfectly!');
            console.log('   ✅ Data generation → Migration tab → Auto data generation → Auto migration → Completion');
        } else {
            console.log(`\n⚠️  Workflow in progress: ${finalStatus.statusText}`);
        }
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
    
    await browser.close();
}

completeWorkflowTest();
