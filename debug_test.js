const puppeteer = require('puppeteer');

async function debugTest() {
    const browser = await puppeteer.launch({ 
        headless: false, 
        slowMo: 500,
        defaultViewport: { width: 1200, height: 800 },
        devtools: true
    });
    
    const page = await browser.newPage();
    
    // Log all console messages and errors
    page.on('console', (msg) => {
        console.log(`🖥️  ${msg.type().toUpperCase()}: ${msg.text()}`);
    });
    
    page.on('pageerror', (err) => {
        console.log('❌ PAGE ERROR:', err.message);
    });
    
    try {
        await page.goto('http://localhost:8000/migration_report_new.html');
        await page.waitForSelector('#generateTestDataBtn', { timeout: 5000 });
        
        // Check if all required elements exist
        const elementsCheck = await page.evaluate(() => {
            const elements = {
                generateBtn: !!document.getElementById('generateTestDataBtn'),
                statusIndicator: !!document.getElementById('dataGenStatusIndicator'),
                statusIcon: !!document.getElementById('dataGenStatusIcon'),
                statusText: !!document.getElementById('dataGenStatusText'),
                progressBar: !!document.getElementById('dataGenProgressBar'),
                progressText: !!document.getElementById('dataGenProgressText'),
                proceedBtn: !!document.getElementById('proceedToMigrationBtn')
            };
            
            console.log('Element check:', elements);
            return elements;
        });
        
        console.log('🔍 Elements exist:', elementsCheck);
        
        // Set values
        await page.evaluate(() => {
            document.getElementById('policies-count').value = '50';
            document.getElementById('resources-count').value = '40';
            document.getElementById('findings-count').value = '30';
        });
        
        // Test the function step by step
        await page.evaluate(() => {
            console.log('Testing function step by step...');
            
            const button = document.getElementById('generateTestDataBtn');
            console.log('Button:', button);
            
            if (button) {
                console.log('Button found, testing click handler...');
                
                // Get initial values
                const initialText = button.innerHTML;
                console.log('Initial button text:', initialText);
                
                // Try to change button text manually
                button.innerHTML = '⏳ Testing...';
                console.log('Changed button text to: Testing...');
                
                setTimeout(() => {
                    button.innerHTML = initialText;
                    console.log('Reset button text');
                }, 2000);
            }
        });
        
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Now try the actual function
        console.log('🎯 Testing actual function...');
        await page.click('#generateTestDataBtn');
        
        await new Promise(resolve => setTimeout(resolve, 5000));
        
        const finalState = await page.evaluate(() => {
            return {
                buttonText: document.getElementById('generateTestDataBtn').innerHTML,
                statusText: document.getElementById('dataGenStatusText').textContent,
                buttonDisabled: document.getElementById('generateTestDataBtn').disabled,
                proceedBtnDisabled: document.getElementById('proceedToMigrationBtn').disabled
            };
        });
        
        console.log('🏁 Final state:', finalState);
        
    } catch (error) {
        console.error('❌ Debug test failed:', error.message);
    }
    
    console.log('Press any key to close browser...');
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.on('data', () => {
        browser.close();
        process.exit();
    });
}

debugTest();
