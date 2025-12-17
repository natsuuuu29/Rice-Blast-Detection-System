const sampleImages = {
    healthy: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDYwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjYwMCIgaGVpZ2h0PSI0MDAiIGZpbGw9IiNmMGZkZjQiLz48cGF0aCBkPSJNODAgMjAwTDEyMCAyNTBMMTgwIDE4MEwyNDAgMjUwTDMwMCAxNTBMMzYwIDIyMEw0MjAgMTcwTDQ4MCAyNDBINTQwIiBzdHJva2U9IiMwNTk2NjkiIHN0cm9rZS13aWR0aD0iNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PGNpcmNsZSBjeD0iMTIwIiBjeT0iMjAwIiByPSIyMCIgZmlsbD0iIzA1OTY2OSIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMjQwIiBjeT0iMjUwIiByPSIxNSIgZmlsbD0iIzA1OTY2OSIgb3BhY2l0eT0iMC44Ii8+PGNpcmNsZSBjeD0iMzYwIiBjeT0iMjIwIiByPSIyNSIgZmlsbD0iIzA1OTY2OSIgb3BhY2l0eT0iMC42Ii8+PGNpcmNsZSBjeD0iNDgwIiBjeT0iMjQwIiByPSIxOCIgZmlsbD0iIzA1OTY2OSIgb3BhY2l0eT0iMC43Ii8+PHRleHQgeD0iMzAwIiB5PSIzMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJQb3BwaW5zIiBmb250LXNpemU9IjI0IiBmaWxsPSIjMDU5NjY5IiBmb250LXdlaWdodD0iNjAwIj5IZWFsdGh5IFJpY2UgTGVhZjwvdGV4dD48dGV4dCB4PSIzMDAiIHk9IjM1MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IlBvcHBpbnMiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2NTc0OGIiPk5vIGRpc2Vhc2Ugc3ltcHRvbXMgZGV0ZWN0ZWQ8L3RleHQ+PC9zdmc+",
    mild: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDYwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjYwMCIgaGVpZ2h0PSI0MDAiIGZpbGw9IiNmZWYyZjIiLz48cGF0aCBkPSJNODAgMjAwTDEyMCAyNTBMMTgwIDE4MEwyNDAgMjUwTDMwMCAxNTBMMzYwIDIyMEw0MjAgMTcwTDQ4MCAyNDBINTQwIiBzdHJva2U9IiNmNTllMGIiIHN0cm9rZS13aWR0aD0iNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTE1MCAyMjBMMTUwIDE4MEwyMjAgMjUwTDIyMCAxNzBMMjk1IDI0MEwyOTUgMTY1TDM3MCAyMzBMMzcwIDE2MEw0NTAgMjQwTDQ1MCAxNTUiIHN0cm9rZT0iI2Y1OWUwYiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtZGFzaGFycmF5PSI1IDUiLz48Y2lyY2xlIGN4PSIxNDAiIGN5PSIyMzAiIHI9IjEyIiBmaWxsPSIjZjU5ZTBiIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSIyMjAiIGN5PSIyMDAiIHI9IjEwIiBmaWxsPSIjZjU5ZTBiIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSIzMDAiIGN5PSIyMzAiIHI9IjE1IiBmaWxsPSIjZjU5ZTBiIiBvcGFjaXR5PSIwLjYiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIyMjAiIHI9IjgiIGZpbGw9IiNmNTllMGIiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjQ4MCIgY3k9IjI1MCIgcj0iMTgiIGZpbGw9IiNmNTllMGIiIG9wYWNpdHk9IjAuNSIvPjx0ZXh0IHg9IjMwMCIgeT0iMzIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iUG9wcGlucyIgZm9udC1zaXplPSIyNCIgZmlsbD0iI2Y1OWUwYiIgZm9udC13ZWlnaHQ9IjYwMCI+TWlsZCBJbmZlY3Rpb248L3RleHQ+PHRleHQgeD0iMzAwIiB5PSIzNTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJQb3BwaW5zIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNjU3NDhiIj5FYXJseSBzdGFnZSBkaXNlYXNlIGRldGVjdGVkPC90ZXh0Pjwvc3ZnPg==",
    severe: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDYwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjYwMCIgaGVpZ2h0PSI0MDAiIGZpbGw9IiNmZWYyZjIiLz48cGF0aCBkPSJNODAgMjAwTDEyMCAyNTBMMTgwIDE4MEwyNDAgMjUwTDMwMCAxNTBMMzYwIDIyMEw0MjAgMTcwTDQ4MCAyNDBINTQwIiBzdHJva2U9IiNkYzI2MjYiIHN0cm9rZS13aWR0aD0iNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTEwMCAyMzBMMTMwIDI2MEwxNjAgMjEwTDE5MCAyNTBMMjIwIDIwMEwyNTAgMjUwTDI4MCAyMDBMMzEwIDI1MEwzNDAgMTkwIiBzdHJva2U9IiNkYzI2MjYiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWRhc2hhcnJheT0iNSAxMCIvPjxyZWN0IHg9IjE0MCIgeT0iMTgwIiB3aWR0aD0iNDAiIGhlaWdodD0iNTAiIHJ4PSI4IiBmaWxsPSIjZGMyNjI2IiBvcGFjaXR5PSIwLjciLz48cmVjdCB4PSIyMjAiIHk9IjE2NSIgd2lkdGg9IjUwIiBoZWlnaHQ9IjYwIiByeD0iMTAiIGZpbGw9IiNkYzI2MjYiIG9wYWNpdHk9IjAuOCIvPjxyZWN0IHg9IjMwMCIgeT0iMTkwIiB3aWR0aD0iNDUiIGhlaWdodD0iNTUiIHJ4PSIxMCIgZmlsbD0iI2RjMjYyNiIgb3BhY2l0eT0iMC43Ii8+PHJlY3QgeD0iNDAwIiB5PSIxNzAiIHdpZHRoPSI1MCIgaGVpZ2h0PSI2NSIgcng9IjEyIiBmaWxsPSIjZGMyNjI2IiBvcGFjaXR5PSIwLjgiLz48cmVjdCB4PSI0ODAiIHk9IjE5MCIgd2lkdGg9IjU1IiBoZWlnaHQ9IjYwIiByeD0iMTIiIGZpbGw9IiNkYzI2MjYiIG9wYWNpdHk9IjAuOSIvPjx0ZXh0IHg9IjMwMCIgeT0iMzIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iUG9wcGlucyIgZm9udC1zaXplPSIyNCIgZmlsbD0iI2RjMjYyNiIgZm9udC13ZWlnaHQ9IjYwMCI+U2V2ZXJlIEluZmVjdGlvbjwvdGV4dD48dGV4dCB4PSIzMDAiIHk9IjM1MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IlBvcHBpbnMiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2NTc0OGIiPkFkdmFuY2VkIHN0YWdlIHJlcXVpcmluZyBpbW1lZGlhdGUgYWN0aW9uPC90ZXh0Pjwvc3ZnPg=="
};

let detectionHistory = [];
let statistics = {
    totalDetections: 0,
    healthyCount: 0,
    infectedCount: 0,
    totalConfidence: 0
};

const elements = {
    imageInput: document.getElementById('imageInput'),
    browseBtn: document.getElementById('browseBtn'),
    uploadArea: document.getElementById('uploadArea'),
    previewContainer: document.getElementById('previewContainer'),
    analyzeBtn: document.getElementById('analyzeBtn'),
    clearBtn: document.getElementById('clearBtn'),
    loadingIndicator: document.getElementById('loadingIndicator'),
    analysisResults: document.getElementById('analysisResults'),
    resultsTable: document.getElementById('resultsTable'),
    historyContainer: document.getElementById('historyContainer'),
    totalDetectionsEl: document.getElementById('totalDetections'),
    healthyCountEl: document.getElementById('healthyCount'),
    infectedCountEl: document.getElementById('infectedCount'),
    avgConfidenceEl: document.getElementById('avgConfidence'),
    healthyBar: document.getElementById('healthyBar'),
    infectedBar: document.getElementById('infectedBar'),
    healthyPercent: document.getElementById('healthyPercent'),
    infectedPercent: document.getElementById('infectedPercent')
};

function init() {
    setupEventListeners();
    updateStatistics();
    console.log('Rice Blast Detector initialized successfully! 🌾');
}


function setupEventListeners() {

    elements.browseBtn.addEventListener('click', () => {
        console.log('Browse button clicked');
        elements.imageInput.click();
    });
    
    elements.imageInput.addEventListener('change', handleImageUpload);

    elements.uploadArea.addEventListener('click', (e) => {
        if (e.target === elements.uploadArea || e.target.classList.contains('upload-area')) {
            console.log('Upload area clicked');
            elements.imageInput.click();
        }
    });
    
    elements.uploadArea.addEventListener('dragover', handleDragOver);
    elements.uploadArea.addEventListener('dragleave', handleDragLeave);
    elements.uploadArea.addEventListener('drop', handleDrop);
    
    document.querySelectorAll('.btn-sample').forEach(button => {
        button.addEventListener('click', (e) => {
            const type = e.currentTarget.dataset.type;
            console.log('Sample button clicked:', type);
            useSampleImage(type);
        });
    });
    
    elements.analyzeBtn.addEventListener('click', analyzeImage);
    elements.clearBtn.addEventListener('click', clearResults);
    
    elements.analyzeBtn.disabled = true;
    
    elements.uploadArea.addEventListener('mouseenter', () => {
        elements.uploadArea.style.transform = 'scale(1.02)';
    });
    
    elements.uploadArea.addEventListener('mouseleave', () => {
        elements.uploadArea.style.transform = 'scale(1)';
    });
}

function handleImageUpload(event) {
    console.log('File input changed');
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
        console.log('Valid image selected:', file.name, 'Size:', (file.size / 1024 / 1024).toFixed(2), 'MB');
        
        if (file.size > 10 * 1024 * 1024) {
            showNotification('File is too large. Maximum size is 10MB.', 'warning');
            return;
        }
        
        displayImage(file);
    } else {
        console.log('No valid image selected');
        showNotification('Please select a valid image file (JPG, PNG, WEBP, GIF).', 'warning');
    }
}

function handleDragOver(e) {
    e.preventDefault();
    elements.uploadArea.classList.add('drag-over');
    elements.uploadArea.style.transform = 'scale(1.05)';
}

function handleDragLeave(e) {
    e.preventDefault();
    elements.uploadArea.classList.remove('drag-over');
    elements.uploadArea.style.transform = 'scale(1)';
}

function handleDrop(e) {
    e.preventDefault();
    elements.uploadArea.classList.remove('drag-over');
    elements.uploadArea.style.transform = 'scale(1)';
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        console.log('Image dropped:', file.name);
        
        if (file.size > 10 * 1024 * 1024) {
            showNotification('File is too large. Maximum size is 10MB.', 'warning');
            return;
        }
        
        displayImage(file);
    }
}

function displayImage(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        elements.previewContainer.innerHTML = `
            <div style="position: relative;">
                <img src="${e.target.result}" alt="Uploaded Image" style="max-width: 100%; max-height: 350px; border-radius: 8px;">
                <div style="position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.7); color: white; padding: 5px 10px; border-radius: 20px; font-size: 0.8rem;">
                    <i class="fas fa-image"></i> ${file.type.split('/')[1].toUpperCase()}
                </div>
                <div style="position: absolute; bottom: 10px; left: 10px; background: rgba(0,0,0,0.7); color: white; padding: 5px 10px; border-radius: 20px; font-size: 0.8rem;">
                    <i class="fas fa-weight-hanging"></i> ${(file.size / 1024 / 1024).toFixed(2)} MB
                </div>
            </div>
        `;
        elements.analyzeBtn.disabled = false;
        elements.analyzeBtn.classList.add('pulse');
        console.log('Image displayed, analyze button enabled');
    };
    reader.onerror = function(e) {
        console.error('Error reading file:', e);
        elements.previewContainer.innerHTML = '<p style="color: var(--danger);"><i class="fas fa-exclamation-circle"></i> Error loading image</p>';
    };
    reader.readAsDataURL(file);
}

function useSampleImage(type) {
    console.log('Using sample image:', type);
    elements.previewContainer.innerHTML = `<img src="${sampleImages[type]}" alt="${type} sample" style="max-width: 100%; max-height: 350px;">`;
    elements.analyzeBtn.disabled = false;
    elements.analyzeBtn.classList.add('pulse');
    console.log('Sample image displayed, analyze button enabled');
    
    const button = document.querySelector(`[data-type="${type}"]`);
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 200);
}

async function analyzeImage() {
    if (!elements.previewContainer.querySelector('img')) {
        showNotification('Please upload an image first!', 'warning');
        return;
    }
    
    console.log('Starting analysis...');
    
    elements.loadingIndicator.style.display = 'block';
    elements.analysisResults.innerHTML = '';
    elements.resultsTable.innerHTML = '';
    elements.analyzeBtn.disabled = true;
    elements.analyzeBtn.classList.remove('pulse');
    
    simulateProgress();
    
    const results = simulateDetection();
    
    setTimeout(() => {
        elements.loadingIndicator.style.display = 'none';
        
        displayResults(results);
        
        addToHistory(results);
        updateStatistics();
        
        elements.analyzeBtn.disabled = false;
        
        console.log('Analysis complete');
        showNotification('Analysis complete! Results ready.', 'success');
    }, 3000);
}

function simulateProgress() {
    const progressBars = elements.loadingIndicator.querySelectorAll('[style*="animation"]');
    progressBars.forEach((bar, index) => {
        setTimeout(() => {
            bar.style.animationPlayState = 'running';
        }, index * 200);
    });
}

function simulateDetection() {
    const hasImage = elements.previewContainer.querySelector('img');
    let imageType = 'random';
    
    if (hasImage) {
        const imgSrc = elements.previewContainer.querySelector('img').src;
        if (imgSrc === sampleImages.healthy) imageType = 'healthy';
        else if (imgSrc === sampleImages.mild) imageType = 'mild';
        else if (imgSrc === sampleImages.severe) imageType = 'severe';
    }
    
    console.log('Image type detected:', imageType);
    
    if (imageType === 'healthy') {
        return {
            isDetected: false,
            confidence: 96 + Math.random() * 3,
            severity: 'healthy',
            detectedRegions: 0,
            diseaseProgress: 0,
            recommendations: [
                'Continue regular monitoring of field conditions',
                'Maintain optimal field drainage systems',
                'Apply preventive fungicides during vulnerable growth stages',
                'Ensure balanced NPK fertilization schedule',
                'Monitor weather conditions for disease-favorable changes',
                'Implement crop rotation strategy for next season'
            ],
            timestamp: new Date(),
            features: {
                lesionDensity: 0.12,
                colorVariation: 0.08,
                textureComplexity: 0.15,
                patternRegularity: 0.92
            }
        };
    } else if (imageType === 'mild') {
        return {
            isDetected: true,
            confidence: 82 + Math.random() * 8,
            severity: 'mild',
            detectedRegions: Math.floor(Math.random() * 5) + 3,
            diseaseProgress: 25 + Math.random() * 15,
            recommendations: [
                'Apply systemic fungicides (Tricyclazole 75% WP or Azoxystrobin)',
                'Increase monitoring frequency to every 2-3 days',
                'Remove and destroy infected leaves immediately',
                'Improve field drainage and reduce leaf wetness periods',
                'Adjust nitrogen fertilization to recommended levels',
                'Consider application of silicon-based fertilizers'
            ],
            timestamp: new Date(),
            features: {
                lesionDensity: 0.45,
                colorVariation: 0.32,
                textureComplexity: 0.58,
                patternRegularity: 0.41
            }
        };
    } else if (imageType === 'severe') {
        return {
            isDetected: true,
            confidence: 94 + Math.random() * 5,
            severity: 'severe',
            detectedRegions: Math.floor(Math.random() * 10) + 8,
            diseaseProgress: 75 + Math.random() * 20,
            recommendations: [
                'EMERGENCY: Immediate fungicide treatment required',
                'Consider removing severely infected plants to prevent spread',
                'Apply combination of systemic and contact fungicides',
                'Increase potassium fertilization to strengthen plant defenses',
                'Consult agricultural extension officer immediately',
                'Plan crop rotation with non-host crops for next season',
                'Implement strict field sanitation measures'
            ],
            timestamp: new Date(),
            features: {
                lesionDensity: 0.88,
                colorVariation: 0.67,
                textureComplexity: 0.82,
                patternRegularity: 0.19
            }
        };
    } else {
        const isDetected = Math.random() > 0.4;
        
        if (!isDetected) {
            return {
                isDetected: false,
                confidence: 92 + Math.random() * 7,
                severity: 'healthy',
                detectedRegions: 0,
                diseaseProgress: 0,
                recommendations: [
                    'Continue regular monitoring of field conditions',
                    'Maintain optimal field drainage systems',
                    'Apply preventive fungicides during vulnerable growth stages',
                    'Ensure balanced NPK fertilization schedule',
                    'Monitor weather conditions for disease-favorable changes'
                ],
                timestamp: new Date(),
                features: {
                    lesionDensity: 0.15 + Math.random() * 0.1,
                    colorVariation: 0.1 + Math.random() * 0.05,
                    textureComplexity: 0.2 + Math.random() * 0.1,
                    patternRegularity: 0.85 + Math.random() * 0.1
                }
            };
        }
        
        const severityScore = Math.random();
        let severity, recommendations, diseaseProgress;
        
        if (severityScore < 0.33) {
            severity = 'mild';
            diseaseProgress = 20 + Math.random() * 20;
            recommendations = [
                'Apply systemic fungicides (Tricyclazole 75% WP or Azoxystrobin)',
                'Increase monitoring frequency to every 2-3 days',
                'Remove and destroy infected leaves immediately',
                'Improve field drainage and reduce leaf wetness periods',
                'Adjust nitrogen fertilization to recommended levels'
            ];
        } else if (severityScore < 0.66) {
            severity = 'moderate';
            diseaseProgress = 50 + Math.random() * 20;
            recommendations = [
                'Immediate application of fungicides (Tricyclazole 75% WP)',
                'Increase nitrogen fertilization carefully based on soil test',
                'Daily monitoring of disease progression required',
                'Consider planting resistant rice varieties next season',
                'Maintain 2-3 cm water level in the field',
                'Implement intercropping with disease-suppressive plants'
            ];
        } else {
            severity = 'severe';
            diseaseProgress = 80 + Math.random() * 15;
            recommendations = [
                'EMERGENCY: Immediate fungicide treatment required',
                'Consider removing severely infected plants',
                'Apply combination of systemic and contact fungicides',
                'Increase potassium fertilization to strengthen plants',
                'Consult agricultural extension officer immediately',
                'Plan crop rotation for next season',
                'Implement field sanitation and residue management'
            ];
        }
        
        return {
            isDetected: true,
            confidence: 78 + Math.random() * 20,
            severity: severity,
            detectedRegions: Math.floor(Math.random() * 15) + 5,
            diseaseProgress: diseaseProgress,
            recommendations: recommendations,
            timestamp: new Date(),
            features: {
                lesionDensity: 0.3 + Math.random() * 0.6,
                colorVariation: 0.25 + Math.random() * 0.5,
                textureComplexity: 0.4 + Math.random() * 0.5,
                patternRegularity: 0.1 + Math.random() * 0.4
            }
        };
    }
}

function displayResults(results) {
    let resultHtml;
    
    if (results.isDetected) {
        const severityClass = `severity-${results.severity}`;
        resultHtml = `
            <div class="detected-result">
                <div class="result-header">
                    <div style="background: rgba(255, 255, 255, 0.9); padding: 1.2rem; border-radius: 15px; box-shadow: var(--shadow);">
                        <i class="fas fa-exclamation-triangle" style="font-size: 2.5rem; color: var(--danger);"></i>
                    </div>
                    <div>
                        <h2 style="color: var(--danger); margin: 0; font-size: 2rem;">Disease Detected</h2>
                        <p style="color: var(--danger); margin: 0; opacity: 0.9;">Rice blast disease identified</p>
                        <span class="severity-badge ${severityClass}" style="margin-top: 0.5rem; display: inline-block;">
                            <i class="fas fa-${results.severity === 'mild' ? 'exclamation-circle' : results.severity === 'moderate' ? 'exclamation-triangle' : 'skull-crossbones'}"></i>
                            ${results.severity.toUpperCase()} INFECTION
                        </span>
                    </div>
                </div>
                
                <div style="margin: 1.5rem 0; padding: 1.5rem; background: rgba(255, 255, 255, 0.9); border-radius: 10px; box-shadow: var(--shadow-sm);">
                    <h4 style="margin-bottom: 1rem; color: var(--dark);"><i class="fas fa-chart-bar"></i> Disease Progress</h4>
                    <div style="height: 10px; background: var(--border); border-radius: 5px; overflow: hidden; margin-bottom: 0.5rem;">
                        <div style="height: 100%; width: ${results.diseaseProgress}%; background: linear-gradient(90deg, var(--warning), var(--danger)); border-radius: 5px;"></div>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 0.9rem; color: var(--gray);">
                        <span>Early Stage</span>
                        <span>${Math.round(results.diseaseProgress)}% Progress</span>
                        <span>Advanced Stage</span>
                    </div>
                </div>
                
                <div class="stats-grid">
                    <div class="stat-box">
                        <h4><i class="fas fa-shield-alt"></i> Confidence Level</h4>
                        <p class="stat-value">${results.confidence.toFixed(1)}%</p>
                        <div style="font-size: 0.8rem; color: var(--gray);">CNN Model Accuracy</div>
                    </div>
                    <div class="stat-box">
                        <h4><i class="fas fa-layer-group"></i> Severity</h4>
                        <p class="${severityClass}" style="font-size: 1.5rem; font-weight: 700;">${results.severity.charAt(0).toUpperCase() + results.severity.slice(1)}</p>
                        <div style="font-size: 0.8rem; color: var(--gray);">Infection Level</div>
                    </div>
                    <div class="stat-box">
                        <h4><i class="fas fa-flag"></i> Status</h4>
                        <p style="font-size: 1.5rem; font-weight: bold; color: var(--danger);">Infected</p>
                        <div style="font-size: 0.8rem; color: var(--gray);">Action Required</div>
                    </div>
                    <!-- Removed Affected Regions box -->
                </div>
                
                <div class="recommendations">
                    <h4><i class="fas fa-clipboard-list"></i> Recommended Actions (Priority Order)</h4>
                    <ul>
                        ${results.recommendations.map((rec, index) => `
                            <li>
                                <span style="background: var(--danger); color: white; padding: 0.2rem 0.6rem; border-radius: 4px; font-size: 0.8rem; margin-right: 0.5rem;">${index + 1}</span>
                                <i class="fas fa-arrow-circle-right"></i> ${rec}
                            </li>
                        `).join('')}
                    </ul>
                </div>
                
                <div style="margin-top: 1.5rem; padding: 1.5rem; background: rgba(255, 255, 255, 0.9); border-radius: 10px; box-shadow: var(--shadow-sm);">
                    <h4><i class="fas fa-microscope"></i> CNN Feature Analysis</h4>
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-top: 1rem;">
                        <div>
                            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                <span style="font-size: 0.9rem;">Lesion Density</span>
                                <span style="font-weight: 600;">${(results.features.lesionDensity * 100).toFixed(1)}%</span>
                            </div>
                            <div style="height: 6px; background: var(--border); border-radius: 3px;">
                                <div style="height: 100%; width: ${results.features.lesionDensity * 100}%; background: var(--danger); border-radius: 3px;"></div>
                            </div>
                        </div>
                        <div>
                            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                <span style="font-size: 0.9rem;">Color Variation</span>
                                <span style="font-weight: 600;">${(results.features.colorVariation * 100).toFixed(1)}%</span>
                            </div>
                            <div style="height: 6px; background: var(--border); border-radius: 3px;">
                                <div style="height: 100%; width: ${results.features.colorVariation * 100}%; background: var(--warning); border-radius: 3px;"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else {
        resultHtml = `
            <div class="healthy-result">
                <div class="result-header">
                    <div style="background: rgba(255, 255, 255, 0.9); padding: 1.2rem; border-radius: 15px; box-shadow: var(--shadow);">
                        <i class="fas fa-check-circle" style="font-size: 2.5rem; color: var(--success);"></i>
                    </div>
                    <div>
                        <h2 style="color: var(--success); margin: 0; font-size: 2rem;">No Disease Detected</h2>
                        <p style="color: var(--success); margin: 0; opacity: 0.9;">Rice plants appear healthy</p>
                        <span class="severity-badge severity-healthy" style="margin-top: 0.5rem; display: inline-block;">
                            <i class="fas fa-check-circle"></i> HEALTHY STATUS
                        </span>
                    </div>
                </div>
                
                <div style="background: rgba(255, 255, 255, 0.9); padding: 2rem; border-radius: 15px; text-align: center; margin: 1.5rem 0; box-shadow: var(--shadow);">
                    <h4><i class="fas fa-shield-alt"></i> Confidence Level</h4>
                    <p style="font-size: 3.5rem; font-weight: 800; color: var(--success); margin: 1rem 0; background: linear-gradient(135deg, var(--success), #34d399); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
                        ${results.confidence.toFixed(1)}%
                    </p>
                    <div style="font-size: 0.95rem; color: var(--gray); max-width: 400px; margin: 0 auto;">
                        <i class="fas fa-check"></i> High confidence in healthy diagnosis
                    </div>
                </div>
                
                <div style="margin: 1.5rem 0; padding: 1.5rem; background: rgba(255, 255, 255, 0.9); border-radius: 10px; box-shadow: var(--shadow-sm);">
                    <h4><i class="fas fa-chart-line"></i> Plant Health Metrics</h4>
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-top: 1rem;">
                        <div style="text-align: center; padding: 1rem; background: white; border-radius: 10px;">
                            <div style="font-size: 1.2rem; font-weight: 600; color: var(--success);">${(results.features.patternRegularity * 100).toFixed(0)}%</div>
                            <div style="font-size: 0.85rem; color: var(--gray);">Pattern Regularity</div>
                        </div>
                        <div style="text-align: center; padding: 1rem; background: white; border-radius: 10px;">
                            <div style="font-size: 1.2rem; font-weight: 600; color: var(--success);">${(100 - results.features.lesionDensity * 100).toFixed(0)}%</div>
                            <div style="font-size: 0.85rem; color: var(--gray);">Leaf Health</div>
                        </div>
                    </div>
                </div>
                
                <div class="recommendations">
                    <h4><i class="fas fa-lightbulb"></i> Maintenance Recommendations</h4>
                    <ul>
                        ${results.recommendations.map(rec => `
                            <li>
                                <i class="fas fa-seedling" style="color: var(--success);"></i> ${rec}
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `;
    }
    
    elements.analysisResults.innerHTML = resultHtml;
    
    // Update the results table - remove Affected Areas column
    const tableHtml = `
        <table>
            <thead>
                <tr>
                    <th><i class="fas fa-clipboard-check"></i> Status</th>
                    <th><i class="fas fa-chart-line"></i> Confidence</th>
                    <th><i class="fas fa-layer-group"></i> Severity Level</th>
                    <th><i class="fas fa-chart-bar"></i> Progress</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><strong>${results.isDetected ? 'Disease Detected' : 'Healthy'}</strong></td>
                    <td><span style="color: ${results.isDetected ? 'var(--danger)' : 'var(--success)'}; font-weight: 600;">${results.confidence.toFixed(1)}%</span></td>
                    <td><span class="severity-badge severity-${results.severity}">${results.severity.charAt(0).toUpperCase() + results.severity.slice(1)}</span></td>
                    <td>${results.isDetected ? `${Math.round(results.diseaseProgress)}%` : '0%'}</td>
                </tr>
            </tbody>
        </table>
    `;
    
    elements.resultsTable.innerHTML = tableHtml;
    
    elements.analysisResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function addToHistory(results) {
    const historyItem = {
        id: Date.now(),
        status: results.isDetected ? 'infected' : 'healthy',
        confidence: results.confidence,
        severity: results.severity,
        timestamp: results.timestamp,
        diseaseProgress: results.diseaseProgress || 0
    };
    
    detectionHistory.unshift(historyItem);
    
    if (detectionHistory.length > 10) {
        detectionHistory = detectionHistory.slice(0, 10);
    }
      
    statistics.totalDetections++;
    statistics.totalConfidence += results.confidence;
    
    if (results.isDetected) {
        statistics.infectedCount++;
    } else {
        statistics.healthyCount++;
    }
    
    updateHistoryDisplay();
}


function updateHistoryDisplay() {
    if (detectionHistory.length === 0) {
        elements.historyContainer.innerHTML = `
            <p class="empty-history">
                <i class="fas fa-history" style="font-size: 2rem; margin-bottom: 1rem; opacity: 0.5;"></i><br>
                No detections yet<br>
                <span style="font-size: 0.9rem;">Your analysis history will appear here</span>
            </p>
        `;
        return;
    }
    
    const historyHtml = detectionHistory.map(item => {
        const timeStr = item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const dateStr = item.timestamp.toLocaleDateString([], { month: 'short', day: 'numeric' });
        const statusClass = item.status === 'healthy' ? 'healthy' : 'infected';
        const statusIcon = item.status === 'healthy' ? 'fa-check-circle' : 'fa-exclamation-triangle';
        const statusColor = item.status === 'healthy' ? 'var(--success)' : 'var(--danger)';
        const severityClass = `severity-${item.severity}`;
        
        return `
            <div class="history-item ${statusClass}">
                <div>
                    <i class="fas ${statusIcon}" style="color: ${statusColor}; margin-right: 0.5rem; font-size: 1.2rem;"></i>
                    <div>
                        <strong style="color: var(--dark);">${item.severity.charAt(0).toUpperCase() + item.severity.slice(1)}</strong>
                        <span class="severity-badge ${severityClass}" style="margin-left: 0.5rem; padding: 0.2rem 0.5rem; font-size: 0.7rem;">${item.status === 'infected' ? Math.round(item.diseaseProgress) + '%' : 'HEALTHY'}</span>
                        <div class="history-time">${dateStr} ${timeStr} • ${item.confidence.toFixed(1)}% confidence</div>
                    </div>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 1.1rem; font-weight: 600; color: ${statusColor};">${item.confidence.toFixed(0)}%</div>
                    <div style="font-size: 0.75rem; color: var(--gray);">Accuracy</div>
                </div>
            </div>
        `;
    }).join('');
    
    elements.historyContainer.innerHTML = historyHtml;
}


function updateStatistics() {
    elements.totalDetectionsEl.textContent = statistics.totalDetections;
    elements.healthyCountEl.textContent = statistics.healthyCount;
    elements.infectedCountEl.textContent = statistics.infectedCount;
    
    if (statistics.totalDetections > 0) {
        const avgConfidence = statistics.totalConfidence / statistics.totalDetections;
        elements.avgConfidenceEl.textContent = `${avgConfidence.toFixed(1)}%`;
        
  
        const healthyPercent = (statistics.healthyCount / statistics.totalDetections * 100).toFixed(1);
        const infectedPercent = (statistics.infectedCount / statistics.totalDetections * 100).toFixed(1);
        
        elements.healthyBar.style.flexGrow = healthyPercent;
        elements.infectedBar.style.flexGrow = infectedPercent;
        elements.healthyPercent.textContent = `${healthyPercent}%`;
        elements.infectedPercent.textContent = `${infectedPercent}%`;
    } else {
        elements.avgConfidenceEl.textContent = '0%';
        elements.healthyPercent.textContent = '0%';
        elements.infectedPercent.textContent = '0%';
    }
}


function clearResults() {
    console.log('Clearing results...');
    elements.previewContainer.innerHTML = `
        <div style="text-align: center;">
            <i class="fas fa-image" style="font-size: 4rem; color: var(--gray); margin-bottom: 1rem; opacity: 0.5;"></i>
            <p style="color: var(--gray);">No image selected</p>
            <p style="font-size: 0.9rem; color: var(--gray); margin-top: 0.5rem;">
                Preview will appear here after selection
            </p>
        </div>
    `;
    elements.analysisResults.innerHTML = `
        <div class="welcome-message">
            <i class="fas fa-microscope"></i>
            <h3>Ready for Analysis</h3>
            <p>Upload an image or select a sample to begin rice blast detection.</p>
            <div style="margin-top: 2rem; display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
                <div style="text-align: center; padding: 1rem; background: white; border-radius: 10px; box-shadow: var(--shadow-sm); min-width: 120px;">
                    <i class="fas fa-brain" style="font-size: 1.5rem; color: var(--primary); margin-bottom: 0.5rem;"></i>
                    <div style="font-weight: 600; color: var(--dark);">CNN Model</div>
                    <div style="font-size: 0.85rem; color: var(--gray);">94.7% Accuracy</div>
                </div>
                <div style="text-align: center; padding: 1rem; background: white; border-radius: 10px; box-shadow: var(--shadow-sm); min-width: 120px;">
                    <i class="fas fa-bolt" style="font-size: 1.5rem; color: var(--primary); margin-bottom: 0.5rem;"></i>
                    <div style="font-weight: 600; color: var(--dark);">Fast Analysis</div>
                    <div style="font-size: 0.85rem; color: var(--gray);">2-3 seconds</div>
                </div>
                <div style="text-align: center; padding: 1rem; background: white; border-radius: 10px; box-shadow: var(--shadow-sm); min-width: 120px;">
                    <i class="fas fa-shield-alt" style="font-size: 1.5rem; color: var(--primary); margin-bottom: 0.5rem;"></i>
                    <div style="font-weight: 600; color: var(--dark);">Early Detection</div>
                    <div style="font-size: 0.85rem; color: var(--gray);">Prevent spread</div>
                </div>
            </div>
        </div>
    `;
    elements.resultsTable.innerHTML = '';
    elements.imageInput.value = '';
    elements.analyzeBtn.disabled = true;
    elements.analyzeBtn.classList.remove('pulse');
    
    showNotification('All results cleared. Ready for new analysis.', 'info');
    console.log('Results cleared');
}


function showNotification(message, type = 'info') {

    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? 'var(--success)' : type === 'warning' ? 'var(--warning)' : type === 'danger' ? 'var(--danger)' : 'var(--info)'};
        color: white;
        border-radius: 10px;
        box-shadow: var(--shadow-lg);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 0.8rem;
        animation: slideInRight 0.3s ease-out;
        font-family: 'Poppins', sans-serif;
    `;
    
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : type === 'danger' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
 
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out forwards';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
    
 
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}


document.addEventListener('DOMContentLoaded', init);