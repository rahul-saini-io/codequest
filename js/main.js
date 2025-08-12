// DSA Problem Bank - Main JavaScript File

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Handle smooth scrolling for all internal links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Initialize syntax highlighting - disabled to prevent issues
    // highlightCode();
    
    // Initialize FAQ functionality
    initializeFAQ();
});

// Code language switching functionality
function showCode(codeId) {
    // Find the parent container
    const parentContainer = document.querySelector(`#${codeId}`).closest('.code-languages');
    
    // Hide all code blocks in this container
    const codeBlocks = parentContainer.querySelectorAll('.code-block');
    const tabButtons = parentContainer.querySelectorAll('.tab-button');
    
    codeBlocks.forEach(block => {
        block.classList.remove('active');
    });
    
    tabButtons.forEach(button => {
        button.classList.remove('active');
    });
    
    // Show selected code block
    const selectedBlock = document.getElementById(codeId);
    const selectedButton = parentContainer.querySelector(`[onclick="showCode('${codeId}')"]`);
    
    if (selectedBlock) {
        selectedBlock.classList.add('active');
    }
    
    if (selectedButton) {
        selectedButton.classList.add('active');
    }
}

// FAQ toggle functionality
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    const icon = element.querySelector('span:last-child');
    
    if (answer.classList.contains('active')) {
        answer.classList.remove('active');
        icon.textContent = '+';
        answer.style.display = 'none';
    } else {
        answer.classList.add('active');
        icon.textContent = '−';
        answer.style.display = 'block';
    }
}

// Initialize FAQ functionality
function initializeFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        // Ensure all FAQ answers are initially hidden
        const answer = question.parentElement.querySelector('.faq-answer');
        if (answer && !answer.classList.contains('active')) {
            answer.style.display = 'none';
        }
    });
}

// Lightweight syntax highlighting
function highlightCode() {
    const codeBlocks = document.querySelectorAll('pre code');
    
    codeBlocks.forEach(block => {
        // Skip if already highlighted
        if (block.classList.contains('highlighted')) return;
        
        let html = block.innerHTML;
        
        // Only highlight if there are actual comments in the code
        // Check for comment patterns first
        const hasComments = /\/\/|\/\*|\*\/|#/.test(html);
        
        if (hasComments) {
            // Keywords (common across languages)
            const keywords = [
                'function', 'def', 'func', 'class', 'struct', 'interface', 'enum',
                'if', 'else', 'elif', 'switch', 'case', 'default',
                'for', 'while', 'do', 'foreach', 'range',
                'return', 'break', 'continue',
                'int', 'string', 'bool', 'char', 'float', 'double', 'long',
                'vector', 'array', 'list', 'map', 'set', 'queue', 'stack',
                'public', 'private', 'protected', 'static', 'final', 'const',
                'true', 'false', 'null', 'nil', 'none', 'undefined',
                'import', 'include', 'using', 'namespace', 'package',
                'try', 'catch', 'throw', 'throws', 'except', 'finally',
                'new', 'delete', 'malloc', 'free',
                'var', 'let', 'const', 'auto'
            ];
            
            // Only apply highlighting for blocks with actual comments
            // Comments (more specific patterns)
            html = html.replace(/(\/\/.*$)/gm, '<span class="comment">$1</span>');
            html = html.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="comment">$1</span>');
            html = html.replace(/(^|\s)(#.*$)/gm, '$1<span class="comment">$2</span>');
            
            // Strings
            html = html.replace(/(".*?"|'.*?'|`.*?`)/g, '<span class="string">$1</span>');
            
            // Numbers
            html = html.replace(/\b(\d+\.?\d*)\b/g, '<span class="number">$1</span>');
            
            // Keywords
            keywords.forEach(keyword => {
                const regex = new RegExp(`\\b(${keyword})\\b(?![^<]*>)`, 'gi');
                html = html.replace(regex, '<span class="keyword">$1</span>');
            });
            
            // Functions (simple pattern)
            html = html.replace(/\b([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g, '<span class="function">$1</span>(');
            
            block.innerHTML = html;
        }
        
        block.classList.add('highlighted');
    });
}

// Add CSS for syntax highlighting
function addSyntaxHighlightingCSS() {
    if (document.getElementById('syntax-highlighting-css')) return;
    
    const style = document.createElement('style');
    style.id = 'syntax-highlighting-css';
    style.textContent = `
        .keyword {
            color: #0066cc;
            font-weight: bold;
        }
        
        .string {
            color: #008000;
        }
        
        .comment {
            color: #808080;
            font-style: italic;
        }
        
        .number {
            color: #ff6600;
        }
        
        .function {
            color: #cc00cc;
            font-weight: bold;
        }
    `;
    
    document.head.appendChild(style);
}

// Navigation menu toggle for mobile
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

// Scroll to top functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add scroll-to-top button
function addScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'scroll-to-top';
    button.onclick = scrollToTop;
    button.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #2563eb;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 20px;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.3s ease;
        z-index: 1000;
    `;
    
    document.body.appendChild(button);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
        } else {
            button.style.opacity = '0';
        }
    });
}

// Enhanced loading functionality
window.addEventListener('load', function() {
    // Add syntax highlighting CSS
    addSyntaxHighlightingCSS();
    
    // Add scroll to top button
    addScrollToTopButton();
    
    // Highlight any code that wasn't caught during DOMContentLoaded - disabled
    // setTimeout(highlightCode, 100);
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Escape key closes any open modals or resets state
    if (e.key === 'Escape') {
        // Close any open FAQ items
        const activeFAQs = document.querySelectorAll('.faq-answer.active');
        activeFAQs.forEach(answer => {
            const question = answer.parentElement.querySelector('.faq-question');
            if (question) {
                toggleFAQ(question);
            }
        });
    }
    
    // Ctrl/Cmd + K for search (if implemented later)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        // Focus search if available
        const search = document.querySelector('input[type="search"]');
        if (search) {
            search.focus();
        }
    }
});

// Copy code functionality
function copyCode(button) {
    const codeBlock = button.parentElement.querySelector('code');
    const text = codeBlock.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.textContent;
        button.textContent = 'Copied!';
        button.style.background = '#10b981';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
        }, 2000);
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        
        button.textContent = 'Copied!';
        setTimeout(() => {
            button.textContent = 'Copy';
        }, 2000);
    });
}

// Add copy buttons to code blocks
function addCopyButtons() {
    const codeBlocks = document.querySelectorAll('.code-block pre');
    
    codeBlocks.forEach(pre => {
        if (pre.querySelector('.copy-button')) return; // Already has button
        
        const button = document.createElement('button');
        button.textContent = 'Copy';
        button.className = 'copy-button';
        button.onclick = () => copyCode(button);
        button.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            background: #374151;
            color: white;
            border: none;
            padding: 5px 10px;
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        pre.style.position = 'relative';
        pre.appendChild(button);
        
        pre.addEventListener('mouseenter', () => {
            button.style.opacity = '1';
        });
        
        pre.addEventListener('mouseleave', () => {
            button.style.opacity = '0';
        });
    });
}

// Initialize copy buttons when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(addCopyButtons, 100);
});

// Performance monitoring (simple)
if (typeof performance !== 'undefined' && performance.mark) {
    performance.mark('dsa-site-loaded');
    
    window.addEventListener('load', function() {
        performance.mark('dsa-site-complete');
        performance.measure('dsa-site-load-time', 'dsa-site-loaded', 'dsa-site-complete');
        
        // Log performance in development
        if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
            const measure = performance.getEntriesByName('dsa-site-load-time')[0];
            console.log(`DSA Site loaded in ${measure.duration.toFixed(2)}ms`);
        }
    });
}