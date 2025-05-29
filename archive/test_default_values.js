const puppeteer = require('puppeteer');

async function testDefaultValues() {
    const browser = await puppeteer.launch({ 
        headless: false, 
        slowMo: 500,
        defaultViewport: { width: 1400, height: 900 }
    });
    
    const page = await browser.newPage();
    
    try {
        console.log('🎪 Rex-AI-Palooza Default Values Test');
        console.log('====================================\n');
        
        await page.goto('http://localhost:8000/migration_report_new.html');
        await page.waitForSelector('#generateTestDataBtn');
        console.log('✅ 1. Page loaded successfully');
        
        // Check default values
        const defaultValues = await page.evaluate(() => {
            return {
                policies: document.getElementById('policies-count').value,
                resources: document.getElementById('resources-count').value,
                findings: document.getElementById('findings-count').value
            };
        });
        
        console.log('\n📊 Default Values Check:');
        console.log(`   📋 Security Policies: ${defaultValues.policies} (Expected: 50)`);
        console.log(`   🏗️ Cloud Resources: ${defaultValues.resources} (Expected: 100)`);
        console.log(`   🛡️ Security Findings: ${defaultValues.findings} (Expected: 30)`);
        
        // Verify each value
        const policiesCorrect = defaultValues.policies === '50';
        const resourcesCorrect = defaultValues.resources === '100';
        const findingsCorrect = defaultValues.findings === '30';
        
        console.log('\n✅ Validation Results:');
        console.log(`   📋 Policies: ${policiesCorrect ? '✅ CORRECT' : '❌ INCORRECT'}`);
        console.log(`   🏗️ Resources: ${resourcesCorrect ? '✅ CORRECT' : '❌ INCORRECT'}`);
        console.log(`   🛡️ Findings: ${findingsCorrect ? '✅ CORRECT' : '❌ INCORRECT'}`);
        
        if (policiesCorrect && resourcesCorrect && findingsCorrect) {
            console.log('\n🎉 SUCCESS! All default values are set correctly!');
            console.log('   ✅ 50 Security Policies');
            console.log('   ✅ 100 Cloud Resources');
            console.log('   ✅ 30 Security Findings');
            
            // Test that the values can be changed
            console.log('\n🔄 Testing Value Modification...');
            await page.evaluate(() => {
                document.getElementById('policies-count').value = '25';
                document.getElementById('resources-count').value = '200';
                document.getElementById('findings-count').value = '15';
            });
            
            const modifiedValues = await page.evaluate(() => {
                return {
                    policies: document.getElementById('policies-count').value,
                    resources: document.getElementById('resources-count').value,
                    findings: document.getElementById('findings-count').value
                };
            });
            
            console.log(`   📋 Modified Policies: ${modifiedValues.policies}`);
            console.log(`   🏗️ Modified Resources: ${modifiedValues.resources}`);
            console.log(`   🛡️ Modified Findings: ${modifiedValues.findings}`);
            console.log('   ✅ Values can be modified successfully');
            
        } else {
            console.log('\n❌ FAILED! Some default values are incorrect.');
        }
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
    
    await browser.close();
}

testDefaultValues();
