const puppeteer = require('puppeteer');

async function testNoLoops() {
    const browser = await puppeteer.launch({ 
        headless: false, 
        slowMo: 1500,
        defaultViewport: { width: 1400, height: 900 }
    });
    
    const page = await browser.newPage();
    
    // Track all console messages to detect loops
    const consoleMessages = [];
    page.on('console', (msg) => {
        const text = msg.text();
        consoleMessages.push(text);
        if (text.includes('🎯') || text.includes('✅') || text.includes('🎉') || text.includes('🔄') || text.includes('🚀') || text.includes('⚠️')) {
            console.log('📱', text);
        }
    });
    
    try {
        console.log('🔍 Testing for Migration Loops - Fix Verification');
        console.log('================================================\n');
        
        await page.goto('http://localhost:8000/migration_report_new.html');
        await page.waitForSelector('#generateTestDataBtn');
        console.log('✅ 1. Page loaded');
        
        // Generate synthetic data first
        await page.click('#generateTestDataBtn');
        await new Promise(resolve => setTimeout(resolve, 3000));
        console.log('✅ 2. Synthetic data generated');
        
        // Proceed to migration
        console.log('🎯 3. Proceeding to migration...');
        await page.click('#proceedToMigrationBtn');
        
        // Wait for the complete workflow
        console.log('⏳ 4. Waiting for complete auto-workflow...');
        await new Promise(resolve => setTimeout(resolve, 15000));
        
        // Analyze console messages for loops
        console.log('\n🔍 LOOP ANALYSIS:');
        
        const dataGenStarts = consoleMessages.filter(msg => msg.includes('⚠️ Data generation already running')).length;
        const migrationStarts = consoleMessages.filter(msg => msg.includes('⚠️ Migration already running')).length;
        const autoMigrationStarts = consoleMessages.filter(msg => msg.includes('🎯 Auto-starting migration')).length;
        const migrationCompletes = consoleMessages.filter(msg => msg.includes('✅ Migration completed successfully')).length;
        
        console.log(`   📊 Data Generation Loop Warnings: ${dataGenStarts}`);
        console.log(`   📊 Migration Loop Warnings: ${migrationStarts}`);
        console.log(`   📊 Auto-Migration Starts: ${autoMigrationStarts}`);
        console.log(`   📊 Migration Completions: ${migrationCompletes}`);
        
        const hasLoops = dataGenStarts > 0 || migrationStarts > 0 || autoMigrationStarts > 1;
        
        console.log(`\n🎯 LOOP STATUS: ${hasLoops ? '❌ LOOPS DETECTED' : '✅ NO LOOPS'}`);
        
        if (!hasLoops) {
            console.log('🎉 SUCCESS! Migration runs exactly once without looping');
        } else {
            console.log('⚠️  Loops still detected - may need further debugging');
        }
        
        // Check final state
        const finalState = await page.evaluate(() => {
            return {
                statusText: document.getElementById('statusText').textContent,
                progress: document.getElementById('progressBar').style.width,
                reportEnabled: !document.getElementById('reportBtn').disabled
            };
        });
        
        console.log(`\n📊 FINAL STATE:`);
        console.log(`   Status: ${finalState.statusText}`);
        console.log(`   Progress: ${finalState.progress}`);
        console.log(`   Report Ready: ${finalState.reportEnabled}`);
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
    
    await browser.close();
}

testNoLoops();
