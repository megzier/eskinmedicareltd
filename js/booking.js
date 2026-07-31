let currentStep = 1;
const totalSteps = 3;
let selectedService = null;
let serviceDetails = {};

// Service configurations with specific questions
const serviceConfigs = {
    'Wound Care': {
        icon: '🩹',
        basePrice: 2500,
        fields: [
            { type: 'select', name: 'woundType', label: 'Type of Wound', required: true, 
              options: ['Diabetic Foot Ulcer', 'Pressure Ulcer', 'Venous Ulcer', 'Post-Surgical', 'Burns', 'Other'] },
            { type: 'select', name: 'woundSize', label: 'Wound Size', required: true,
              options: ['Small (< 5cm)', 'Medium (5-10cm)', 'Large (> 10cm)'] },
            { type: 'select', name: 'woundDuration', label: 'Wound Duration', required: true,
              options: ['Less than 1 week', '1-4 weeks', '1-3 months', 'More than 3 months'] },
            { type: 'textarea', name: 'woundNotes', label: 'Additional Wound Details', required: false }
        ]
    },
    'Ostomy Care': {
        icon: '💊',
        basePrice: 3500,
        fields: [
            { type: 'select', name: 'ostomyType', label: 'Type of Ostomy', required: true,
              options: ['Colostomy', 'Ileostomy', 'Urostomy', 'Not Yet Done (Pre-Op)'] },
            { type: 'select', name: 'ostomyStage', label: 'Stage of Care', required: true,
              options: ['Pre-operative counseling', 'Post-operative (< 1 month)', 'Established ostomy', 'Complication management'] },
            { type: 'select', name: 'needsSupplies', label: 'Need Ostomy Supplies?', required: true,
              options: ['Yes - Please bring supplies', 'No - Just consultation', 'Not sure'] },
            { type: 'textarea', name: 'ostomyNotes', label: 'Current Issues/Concerns', required: false }
        ]
    },
    'Continence Care': {
        icon: '🚻',
        basePrice: 2800,
        fields: [
            { type: 'select', name: 'continenceType', label: 'Type of Issue', required: true,
              options: ['Urinary Incontinence', 'Fecal Incontinence', 'Both', 'Catheter Care', 'Other'] },
            { type: 'select', name: 'continenceSeverity', label: 'Severity', required: true,
              options: ['Mild (occasional)', 'Moderate (daily)', 'Severe (constant)'] },
            { type: 'select', name: 'needsSupplies', label: 'Need Continence Products?', required: true,
              options: ['Yes - Catheters', 'Yes - Pads/Briefs', 'Yes - Both', 'No'] },
            { type: 'textarea', name: 'continenceNotes', label: 'Additional Information', required: false }
        ]
    },
    'Training': {
        icon: '📚',
        basePrice: 5000, // PER PERSON
        perPerson: true,
        fields: [
            { type: 'select', name: 'organizationType', label: 'Type of Organization', required: true,
              options: ['Hospital', 'Clinic', 'Private Facility', 'Nursing Home', 'Home Care Agency', 'Corporate/Company', 'Community Group', 'Other'] },
            { type: 'select', name: 'trainingTopic', label: 'Training Topic', required: true,
              options: ['Wound Care Management', 'Ostomy Care Training', 'Continence Care', 'All Three (WOC)', 'Custom Training'] },
            { type: 'number', name: 'numberOfPeople', label: 'Number of Participants', required: true, min: 1, max: 100 },
            { type: 'text', name: 'preferredLocation', label: 'Training Location', required: true, placeholder: 'e.g., Your facility address or Online' },
            { type: 'select', name: 'trainingDuration', label: 'Preferred Duration', required: true,
              options: ['Half Day (4 hours)', 'Full Day (8 hours)', '2 Days', '3+ Days (Series)'] },
            { type: 'date', name: 'preferredStartDate', label: 'Preferred Start Date', required: true },
            { type: 'textarea', name: 'trainingNotes', label: 'Specific Training Needs/Goals', required: false }
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => input.setAttribute('min', today));
    
    // Pre-select service from URL
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    if (serviceParam) {
        const serviceMap = {
            'wound-care': 'Wound Care',
            'ostomy-care': 'Ostomy Care',
            'continence-care': 'Continence Care',
            'training': 'Training'
        };
        const serviceName = serviceMap[serviceParam];
        if (serviceName) {
            const radio = document.querySelector(`input[name="service"][value="${serviceName}"]`);
            if (radio) {
                radio.checked = true;
                selectedService = serviceName;
                radio.closest('.service-option').style.borderColor = 'var(--primary-teal)';
                radio.closest('.service-option').style.background = 'rgba(45, 212, 191, 0.1)';
            }
        }
    }
});

// NEXT BUTTON
document.getElementById('nextBtn').addEventListener('click', () => {
    if (validateStep(currentStep)) {
        currentStep++;
        showStep(currentStep);
        if (currentStep === 2 && selectedService) {
            renderServiceSpecificFields();
        }
        if (currentStep === 3) updateSummary();
    }
});

// PREVIOUS BUTTON
document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
    }
});

// SHOW STEP FUNCTION
function showStep(step) {
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active', 'completed'));
    
    document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
    document.querySelector(`.step[data-step="${step}"]`).classList.add('active');
    
    for (let i = 1; i < step; i++) {
        document.querySelector(`.step[data-step="${i}"]`).classList.add('completed');
    }
    
    document.getElementById('prevBtn').style.display = step === 1 ? 'none' : 'block';
    document.getElementById('nextBtn').style.display = step === totalSteps ? 'none' : 'block';
    document.getElementById('submitBtn').style.display = step === totalSteps ? 'flex' : 'none';
}

// Render service-specific fields
function renderServiceSpecificFields() {
    const container = document.getElementById('serviceSpecificFields');
    if (!container || !selectedService) return;
    
    const config = serviceConfigs[selectedService];
    if (!config || !config.fields) {
        container.innerHTML = '';
        return;
    }
    
    // Update city and address labels based on service
    const cityLabel = document.getElementById('cityLabel');
    const cityHelp = document.getElementById('cityHelp');
    const addressLabel = document.getElementById('addressLabel');
    
    if (selectedService === 'Training') {
        if (cityLabel) cityLabel.textContent = 'City/Town *';
        if (cityHelp) cityHelp.textContent = 'Where the training will take place';
        if (addressLabel) addressLabel.textContent = 'Specific Training Location/Venue';
    } else {
        const location = document.querySelector('input[name="location"]:checked');
        if (cityLabel) cityLabel.textContent = 'City/Town *';
        if (cityHelp && location) {
            if (location.value.includes('Within Town')) {
                cityHelp.textContent = 'Areas around Kenyatta National Hospital and CBD';
            } else if (location.value.includes('Outside Town')) {
                cityHelp.textContent = 'Outside Nairobi CBD area';
            } else {
                cityHelp.textContent = '';
            }
        }
        if (addressLabel) addressLabel.textContent = 'Full Address (for home visits)';
    }
    
    container.innerHTML = `
        <div style="background: var(--neutral-100); padding: 1.5rem; border-radius: var(--radius-md); margin-bottom: 2rem;">
            <h4 style="margin: 0 0 1rem 0; color: var(--primary-deep);">${config.icon} ${selectedService} Details</h4>
            <div class="form-grid">
                ${config.fields.map(field => renderField(field)).join('')}
            </div>
        </div>
    `;
    
    // Set min date for training start date
    const startDateInput = container.querySelector('input[name="preferredStartDate"]');
    if (startDateInput) {
        const today = new Date().toISOString().split('T')[0];
        startDateInput.setAttribute('min', today);
    }
    
    // Add live price calculation for training
    if (config.perPerson) {
        const peopleInput = container.querySelector('input[name="numberOfPeople"]');
        if (peopleInput) {
            peopleInput.addEventListener('input', updateTrainingPrice);
        }
    }
}

function renderField(field) {
    const required = field.required ? 'required' : '';
    const min = field.min ? `min="${field.min}"` : '';
    const max = field.max ? `max="${field.max}"` : '';
    const placeholder = field.placeholder ? `placeholder="${field.placeholder}"` : '';
    
    if (field.type === 'select') {
        return `
            <div class="form-group">
                <label for="${field.name}">${field.label} ${field.required ? '*' : ''}</label>
                <select id="${field.name}" name="${field.name}" ${required}>
                    <option value="">Select ${field.label}...</option>
                    ${field.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                </select>
            </div>
        `;
    } else if (field.type === 'textarea') {
        return `
            <div class="form-group" style="grid-column: 1 / -1;">
                <label for="${field.name}">${field.label} ${field.required ? '*' : ''}</label>
                <textarea id="${field.name}" name="${field.name}" rows="3" ${required} ${placeholder}></textarea>
            </div>
        `;
    } else if (field.type === 'number') {
        return `
            <div class="form-group">
                <label for="${field.name}">${field.label} ${field.required ? '*' : ''}</label>
                <input type="number" id="${field.name}" name="${field.name}" ${min} ${max} ${required} ${placeholder}>
            </div>
        `;
    } else if (field.type === 'date') {
        return `
            <div class="form-group">
                <label for="${field.name}">${field.label} ${field.required ? '*' : ''}</label>
                <input type="date" id="${field.name}" name="${field.name}" ${required}>
            </div>
        `;
    } else {
        return `
            <div class="form-group">
                <label for="${field.name}">${field.label} ${field.required ? '*' : ''}</label>
                <input type="${field.type}" id="${field.name}" name="${field.name}" ${required} ${placeholder}>
            </div>
        `;
    }
}

function updateTrainingPrice() {
    const config = serviceConfigs['Training'];
    const peopleInput = document.querySelector('input[name="numberOfPeople"]');
    if (!peopleInput) return;
    
    const numberOfPeople = parseInt(peopleInput.value) || 1;
    const totalPrice = config.basePrice * numberOfPeople;
    
    // Update the price display if it exists
    const priceDisplay = document.querySelector('.training-price-display');
    if (priceDisplay) {
        priceDisplay.textContent = `Total: KES ${totalPrice.toLocaleString()} (${numberOfPeople} people × KES ${config.basePrice.toLocaleString()})`;
    }
}

// VALIDATE STEP
function validateStep(step) {
    if (step === 1) {
        const serviceSelected = document.querySelector('input[name="service"]:checked');
        
        if (!serviceSelected) {
            alert('Please select a service');
            return false;
        }
        
        selectedService = serviceSelected.value;
        
        // Only require location for non-Training services
        if (selectedService !== 'Training') {
            const locationSelected = document.querySelector('input[name="location"]:checked');
            if (!locationSelected) {
                alert('Please select a location');
                return false;
            }
        }
        
        return true;
    }
    
    if (step === 2) {
        const name = document.getElementById('fullName').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const city = document.getElementById('city').value;
        
        if (!name || !phone || !city) {
            alert('Please fill all required personal information fields');
            return false;
        }
        
        // Validate service-specific fields
        if (selectedService) {
            const config = serviceConfigs[selectedService];
            if (config && config.fields) {
                for (let field of config.fields) {
                    if (field.required) {
                        const input = document.querySelector(`[name="${field.name}"]`);
                        if (!input || !input.value.trim()) {
                            alert(`Please fill in: ${field.label}`);
                            return false;
                        }
                    }
                }
            }
        }
        
        return true;
    }
    
    return true;
}

// UPDATE SUMMARY
function updateSummary() {
    const form = document.getElementById('bookingForm');
    const formData = new FormData(form);
    
    selectedService = formData.get('service');
    const location = formData.get('location');
    const city = formData.get('city');
    const name = formData.get('fullName');
    const phone = formData.get('phone');
    
    document.getElementById('summaryService').textContent = selectedService || '-';
    document.getElementById('summaryLocation').textContent = location || '-';
    document.getElementById('summaryCity').textContent = city || '-';
    document.getElementById('summaryName').textContent = name || '-';
    document.getElementById('summaryPhone').textContent = phone || '-';
    
    // Calculate price
    const config = serviceConfigs[selectedService];
    let price = config ? config.basePrice : 0;
    
    // For training, multiply by number of people
    if (selectedService === 'Training' && config.perPerson) {
        const numberOfPeople = parseInt(formData.get('numberOfPeople')) || 1;
        price = price * numberOfPeople;
    }
    
    // Add location charges
    if (location && location.includes('Within Town')) price += 4000;
    if (location && location.includes('Outside Town')) price += 6500;
    
    document.getElementById('summaryPrice').textContent = `KES ${price.toLocaleString()}`;
    
    // Show service-specific details
    renderSummaryDetails(formData);
}

function renderSummaryDetails(formData) {
    const container = document.getElementById('summaryDetails');
    if (!container || !selectedService) return;
    
    const config = serviceConfigs[selectedService];
    if (!config || !config.fields) {
        container.innerHTML = '';
        return;
    }
    
    let detailsHTML = `<div style="background: var(--neutral-100); padding: 1.5rem; border-radius: var(--radius-md); margin-bottom: 1rem;">
        <h4 style="margin: 0 0 1rem 0;">${config.icon} ${selectedService} Details</h4>`;
    
    config.fields.forEach(field => {
        const value = formData.get(field.name);
        if (value) {
            detailsHTML += `<div style="padding: 0.5rem 0; border-bottom: 1px solid var(--neutral-200);">
                <span style="color: var(--neutral-700); font-weight: 500;">${field.label}:</span>
                <span style="color: var(--neutral-900); font-weight: 600; margin-left: 0.5rem;">${value}</span>
            </div>`;
        }
    });
    
    detailsHTML += '</div>';
    container.innerHTML = detailsHTML;
}

// FORM SUBMISSION WITH ALL DETAILS
document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    
    let message = '*🏥 ESKIN MEDICARE - Service Booking Request*%0A%0A';
    message += `*Service:* ${formData.get('service')}%0A`;
    message += `*Location Type:* ${formData.get('location')}%0A`;
    message += `*City:* ${formData.get('city')}%0A%0A`;
    
    message += `*📋 Client Information:*%0A`;
    message += `*Name:* ${formData.get('fullName')}%0A`;
    message += `*Phone:* ${formData.get('phone')}%0A`;
    if (formData.get('email')) message += `*Email:* ${formData.get('email')}%0A`;
    if (formData.get('age')) message += `*Age:* ${formData.get('age')}%0A`;
    if (formData.get('address')) message += `*Address:* ${formData.get('address')}%0A`;
    
    // Add service-specific details
    const config = serviceConfigs[selectedService];
    if (config && config.fields) {
        message += `%0A*${config.icon} ${selectedService} Details:*%0A`;
        config.fields.forEach(field => {
            const value = formData.get(field.name);
            if (value) {
                message += `*${field.label}:* ${value}%0A`;
            }
        });
    }
    
    if (formData.get('notes')) message += `%0A*Additional Notes:* ${formData.get('notes')}`;
    
    message += `%0A%0A*💰 Estimated Cost:* ${document.getElementById('summaryPrice').textContent}`;
    message += `%0A%0A_Please confirm my appointment and contact me shortly to confirm the date and time._`;
    
    window.open(`https://wa.me/254722388314?text=${message}`, '_blank');
    
    setTimeout(() => {
        alert('✅ Booking request sent via WhatsApp! We will confirm your appointment shortly.');
        window.location.href = '../index.html';
    }, 1000);
});

// Service selection visual feedback
document.querySelectorAll('.service-option').forEach(option => {
    option.addEventListener('click', function() {
        document.querySelectorAll('.service-option').forEach(opt => {
            opt.style.borderColor = '';
            opt.style.background = '';
        });
        this.style.borderColor = 'var(--primary-teal)';
        this.style.background = 'rgba(45, 212, 191, 0.1)';
        
        const radio = this.querySelector('input[type="radio"]');
        selectedService = radio.value;
        
        // Handle Training service - hide location options
        const locationOptions = document.querySelector('.location-options');
        const locationHeading = document.querySelector('h3[style*="margin-bottom:1rem"]');
        
        if (selectedService === 'Training') {
            if (locationOptions) {
                locationOptions.style.display = 'none';
                // Remove required attribute from location radio buttons
                document.querySelectorAll('input[name="location"]').forEach(input => {
                    input.removeAttribute('required');
                });
            }
            if (locationHeading && locationHeading.textContent.includes('Visit Type')) {
                locationHeading.style.display = 'none';
            }
        } else {
            if (locationOptions) {
                locationOptions.style.display = 'block';
                // Add back required attribute
                document.querySelectorAll('input[name="location"]').forEach(input => {
                    input.setAttribute('required', 'required');
                });
            }
            if (locationHeading) {
                locationHeading.style.display = 'block';
            }
        }
    });
});

// Location selection visual feedback
document.querySelectorAll('.location-option').forEach(option => {
    option.addEventListener('click', function() {
        document.querySelectorAll('.location-option').forEach(opt => {
            opt.style.borderColor = '';
            opt.style.background = '';
        });
        this.style.borderColor = 'var(--primary-teal)';
        this.style.background = 'rgba(45, 212, 191, 0.1)';
    });
});
