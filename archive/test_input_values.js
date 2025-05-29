const puppeteer = require('puppeteer');

async function testInputValues() {
    const browser = await puppeteer.launch({ 
        headless: false, 
        slowMo: 1000,
        defaultViewport: { width: 1400, height: 900 }
    });
    
    const page = await browser.newPage();
    
    // Track console messages
    page.on('console', (msg) => {
        const text = msg.text();
        if (text.includes('📊') || text.includes('✅') || text.includes('🎉') || text.includes('🔄') || text.includes('🎯')) {
            console.log('📱', text);
        }
    });
    
    try {
        console.log('🎪 Rex-AI-Palooza Input Values Test');
        console.log('===================================\n');
        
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
        
        console.log('\n📊 Default Values:');
        console.log(`   📋 Policies: ${defaultValues.policies}`);
        console.log(`   🏗️ Resources: ${defaultValues.resources}`);
        console.log(`   🛡️ Findings: ${defaultValues.findings}`);
        
        // Test with custom values
        console.log('\n🔄 Setting custom values...');
        await page.evaluate(() => {
            document.getElementById('policies-count').value = '25';
            document.getElementById('resources-count').value = '200';
            document.getElementById('findings-count').value = '15';
        });
        
        const customValues = await page.evaluate(() => {
            return {
                policies: document.getElementById('policies-count').value,
                resources: document.getElementById('resources-count').value,
                findings: document.getElementById('findings-count').value
            };
        });
        
        console.log('   📋 Custom Policies: 25');
        console.log('   🏗️ Custom Resources: 200');
        console.log('   🛡️ Custom Findings: 15');
        
        // Generate data with custom values
        await page.click('#generateTestDataBtn');
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Complete migration
        await page.click('#proceedToMigrationBtn');
        await new Promise(resolve => setTimeout(resolve, 15000));
        console.log('✅ 2. Migration completed with custom values');
        
        // Open report
        await page.click('#reportBtn');
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log('✅ 3. Report opened');
        
        // Check if the data matches our custom values
        const dataCount = await page.evaluate(() => {
            // Open all categories to count data
            toggleCategory('policy');
            toggleCategory('resource');
            toggleCategory('security');
            
            // Wait a moment for tables to populate
            return new Promise(resolve => {
                setTimeout(() => {
                    const policyRows = document.getElementById('policy-table-body')?.children?.length || 0;
                    const resourceRows = document.getElementById('resource-table-body')?.children?.length || 0;
                    const securityRows = document.getElementById('security-table-body')?.children?.length || 0;
                    
                    resolve({
                        policies: policyRows,
                        resources: resourceRows,
                        security: securityRows
                    });
                }, 1000);
            });
        });
        
        console.log('\n📊 Generated Data Count:');
        console.log(`   📋 Policies displayed: ${dataCount.policies} (should reflect 25 total)`);
        console.log(`   🏗️ Resources displayed: ${dataCount.resources} (should reflect 200 total)`);
        console.log(`   🛡️ Security displayed: ${dataCount.security} (should reflect 15 total)`);
        
        // Verify pagination info shows correct totals
        const paginationInfo = await page.evaluate(() => {
            return {
                policy: document.getElementById('policy-page-info')?.textContent || 'Not found',
                resource: document.getElementById('resource-page-info')?.textContent || 'Not found',
                security: document.getElementById('security-page-info')?.textContent || 'Not found'
            };
        });
        
        console.log('\n📄 Pagination Info:');
        console.log(`   📋 Policy: ${paginationInfo.policy}`);
        console.log(`   🏗️ Resource: ${paginationInfo.resource}`);
        console.log(`   🛡️ Security: ${paginationInfo.security}`);
        
        // Check if totals match our custom values
        const policyTotal = paginationInfo.policy.match(/of (\d+)/)?.[1];
        const resourceTotal = paginationInfo.resource.match(/of (\d+)/)?.[1];
        const securityTotal = paginationInfo.security.match(/of (\d+)/)?.[1];
        
        console.log('\n✅ Validation Results:');
        console.log(`   📋 Policies: ${policyTotal === '25' ? '✅ CORRECT (25)' : '❌ INCORRECT (' + policyTotal + ')'}`);
        console.log(`   🏗️ Resources: ${resourceTotal === '200' ? '✅ CORRECT (200)' : '❌ INCORRECT (' + resourceTotal + ')'}`);
        console.log(`   🛡️ Security: ${securityTotal === '15' ? '✅ CORRECT (15)' : '❌ INCORRECT (' + securityTotal + ')'}`);
        
        if (policyTotal === '25' && resourceTotal === '200' && securityTotal === '15') {
            console.log('\n🎉 SUCCESS! Data generation now uses input field values correctly!');
        } else {
            console.log('\n❌ Some values are still incorrect.');
        }
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
    
    await browser.close();
}

testInputValues();
