// T&F Content Suite - Frontend Logic

document.addEventListener('DOMContentLoaded', () => {
    const toolBtns = document.querySelectorAll('.tool-btn');
    const toolDesc = document.getElementById('tool-desc');
    const generateBtn = document.getElementById('generate-btn');
    const promptInput = document.getElementById('prompt');
    const industrySelect = document.getElementById('industry');
    const outputDiv = document.getElementById('output');
    const resultsContainer = document.getElementById('results-container');
    const loadingDiv = document.getElementById('loading');
    const copyBtn = document.getElementById('copy-btn');
    const exportTxtBtn = document.getElementById('export-txt');
    const exportMdBtn = document.getElementById('export-md');

    let currentTool = 'Ghostwriter';

    const toolDescriptions = {
        'Ghostwriter': 'Generates LinkedIn posts, X threads, email content, and captions.',
        'Content Strategist': 'Generates 30 day content calendars, audience positioning, and marketing themes.',
        'Business Copywriter': 'Generates landing page copy, product descriptions, ads, and sales messaging.',
        'Lead Finder': 'Generates target audience, lead strategies, outreach messages, and funnel ideas.'
    };

    // Tab Switching
    toolBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            toolBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentTool = btn.getAttribute('data-tool');
            toolDesc.textContent = toolDescriptions[currentTool];
            
            // Clear previous results when switching tools for a clean feel
            resultsContainer.classList.add('hidden');
            outputDiv.textContent = '';
        });
    });

    // Generate Content
    generateBtn.addEventListener('click', async () => {
        const prompt = promptInput.value.trim();
        const industry = industrySelect.value;

        if (!prompt) {
            alert('Please enter a prompt first.');
            return;
        }

        // UI State: Loading
        generateBtn.disabled = true;
        generateBtn.classList.add('opacity-50', 'cursor-not-allowed');
        resultsContainer.classList.add('hidden');
        loadingDiv.classList.remove('hidden');

        try {
            const response = await fetch('/ai', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    prompt,
                    industry,
                    tool: currentTool
                }),
            });

            const data = await response.json();

            if (data.error) {
                throw new Error(data.error);
            }

            // UI State: Success
            outputDiv.textContent = data.output;
            resultsContainer.classList.remove('hidden');
            
            // Scroll to results
            resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });

        } catch (error) {
            console.error('Error:', error);
            alert(error.message || 'Something went wrong. Please try again.');
        } finally {
            // UI State: Reset
            generateBtn.disabled = false;
            generateBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            loadingDiv.classList.add('hidden');
        }
    });

    // Copy to Clipboard
    copyBtn.addEventListener('click', () => {
        const text = outputDiv.textContent;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"/></svg>
                Copied!
            `;
            setTimeout(() => {
                copyBtn.innerHTML = originalText;
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy: ', err);
        });
    });

    // Export Logic
    const exportContent = (extension) => {
        const text = outputDiv.textContent;
        if (!text) return;

        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        
        // Format filename: ToolName-Industry-Date
        const date = new Date().toISOString().split('T')[0];
        const filename = `${currentTool.replace(/\s+/g, '_')}_${industrySelect.value}_${date}.${extension}`;
        
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    exportTxtBtn.addEventListener('click', () => exportContent('txt'));
    exportMdBtn.addEventListener('click', () => exportContent('md'));
});
