const puppeteer = require('puppeteer');

async function quickTest() {
    const browser = await puppeteer.launch({ 
        headless: false, 
        slowMo: 1500,
        defaultViewport: { width: 1400, height: 900 }
    });
    
    const page = await browser.newPage();
    
    page.on('console', (msg) => {
        console.log('🖥️ ', msg.text());
    });
    
    try {
        await page.goto('http://localhost:8000/migration_report_new.html');
        await page.waitForSelector('#generateTestDataBtn');
        
        console.log('1. Generate synthetic data...');
        await page.click('#generateTestDataBtn');
        await new Promise(resolve => setTimeout(resolve, 2500));
        
        console.log('2. Click Proceed to Migration...');
        await page.click('#proceedToMigrationBtn');
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        console.log('3. Check migration status...');
        const status = await page.evaluate(() => {
            return {
                activeTab: document.querySelector('.tab-button.active').textContent,
                statusText: document.getElementById('statusText').textContent,
                generateBtnDisabled: document.getElementById('generateBtn').disabled
            };
        });
        
        console.log('Status:', status);
        
        console.log('4. Waiting 5 more seconds for migration...');
        await new Promise(resolve => setTimeout(resolve, 5000));
        
        const finalStatus = await page.evaluate(() => {
            return {
                statusText: document.getElementById('statusText').textContent,
                progress: document.getElementById('progressBar').style.width
            };
        });
        
        console.log('Final Status:', finalStatus);
        
    } catch (error) {
        console.error('Error:', error.message);
    }
    
    await browser.close();
}

quickTest();
