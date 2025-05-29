const puppeteer = require('puppeteer');

async function quickTest() {
    const browser = await puppeteer.launch({ 
        headless: false, 
        slowMo: 500,
        defaultViewport: { width: 1200, height: 800 }
    });
    
    const page = await browser.newPage();
    
    // Log console messages and errors
    page.on('console', (msg) => {
        console.log('🖥️  CONSOLE:', msg.text());
    });
    
    page.on('pageerror', (err) => {
        console.log('❌ PAGE ERROR:', err.message);
    });
    
    try {
        console.log('🚀 Loading page...');
        await page.goto('http://localhost:8000/migration_report_new.html');
        await page.waitForSelector('#generateTestDataBtn', { timeout: 5000 });
        
        console.log('✅ Page loaded, setting values...');
        
        // Set values directly
        await page.evaluate(() => {
            document.getElementById('policies-count').value = '50';
            document.getElementById('resources-count').value = '40';
            document.getElementById('findings-count').value = '30';
        });
        
        console.log('📝 Values set, taking screenshot...');
        await page.screenshot({ path: 'quick-test-1.png', fullPage: true });
        
        console.log('🎯 Clicking Generate Test Data button...');
        
        // Check if button exists and is clickable
        const buttonExists = await page.$('#generateTestDataBtn');
        console.log('🔍 Button exists:', !!buttonExists);
        
        // Get button text before clicking
        const buttonText = await page.$eval('#generateTestDataBtn', el => el.textContent);
        console.log('📋 Button text before click:', buttonText.trim());
        
        // Click the button
        await page.click('#generateTestDataBtn');
        
        // Also try calling the function directly
        await page.evaluate(() => {
            console.log('Calling generateSyntheticData directly...');
            try {
                generateSyntheticData();
            } catch (error) {
                console.log('Error calling function:', error.message);
            }
        });
        
        console.log('⏳ Waiting 3 seconds to see what happens...');
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Check button text after clicking
        const buttonTextAfter = await page.$eval('#generateTestDataBtn', el => el.textContent);
        console.log('📋 Button text after click:', buttonTextAfter.trim());
        
        // Check status indicator
        const statusText = await page.$eval('#dataGenStatusText', el => el.textContent);
        console.log('📊 Status text:', statusText.trim());
        
        await page.screenshot({ path: 'quick-test-2.png', fullPage: true });
        
        console.log('✅ Quick test completed');
        
    } catch (error) {
        console.error('❌ Quick test failed:', error.message);
        await page.screenshot({ path: 'quick-test-error.png', fullPage: true });
    }
    
    await browser.close();
}

quickTest();
