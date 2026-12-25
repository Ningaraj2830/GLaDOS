// Content script for GLaDOS form scanning and autofill

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'SCAN_FORM') {
    const fields = detectAndMapFields(request.profile);
    sendResponse({ fields });
  } else if (request.action === 'FILL_FORM') {
    const filledCount = fillFields(request.fields);
    sendResponse({ success: true, filledCount });
  }
  return true;
});

function detectAndMapFields(profile) {
  const inputs = document.querySelectorAll('input, textarea, select');
  const detected = [];

  inputs.forEach((el) => {
    // Skip hidden, disabled, readonly, passwords, checkboxes, radio buttons, submits
    if (
      el.type === 'hidden' ||
      el.type === 'password' ||
      el.type === 'submit' ||
      el.type === 'button' ||
      el.type === 'checkbox' ||
      el.type === 'radio' ||
      el.disabled ||
      el.readOnly
    ) {
      return;
    }

    const label = findLabel(el);
    const textToMatch = `${el.name || ''} ${el.id || ''} ${el.placeholder || ''} ${label} ${el.autocomplete || ''}`.toLowerCase();

    let mappedValue = null;
    let confidence = 'LOW';
    let fieldType = 'text';

    // Rule-based matching against profile
    if (matchesAny(textToMatch, ['name', 'fullname', 'full name', 'first name', 'given name'])) {
      mappedValue = profile.full_name || '';
      confidence = 'HIGH';
      fieldType = 'name';
    } else if (matchesAny(textToMatch, ['email', 'e-mail', 'mail'])) {
      mappedValue = profile.email || '';
      confidence = 'HIGH';
      fieldType = 'email';
    } else if (matchesAny(textToMatch, ['phone', 'telephone', 'mobile', 'cell', 'contact number'])) {
      mappedValue = profile.phone || '';
      confidence = 'HIGH';
      fieldType = 'phone';
    } else if (matchesAny(textToMatch, ['location', 'city', 'address', 'location/city', 'region'])) {
      mappedValue = profile.location || '';
      confidence = 'MEDIUM';
      fieldType = 'location';
    } else if (matchesAny(textToMatch, ['linkedin', 'linked-in'])) {
      mappedValue = profile.linkedin || '';
      confidence = 'HIGH';
      fieldType = 'linkedin';
    } else if (matchesAny(textToMatch, ['github', 'git hub'])) {
      mappedValue = profile.github || '';
      confidence = 'HIGH';
      fieldType = 'github';
    } else if (matchesAny(textToMatch, ['portfolio', 'website', 'personal site'])) {
      mappedValue = profile.portfolio || '';
      confidence = 'HIGH';
      fieldType = 'portfolio';
    } else if (matchesAny(textToMatch, ['summary', 'about', 'bio', 'objective', 'cover letter'])) {
      mappedValue = profile.summary || '';
      confidence = 'MEDIUM';
      fieldType = 'textarea';
    } else if (profile.educations && profile.educations.length > 0) {
      const edu = profile.educations[0];
      if (matchesAny(textToMatch, ['university', 'college', 'school', 'institution'])) {
        mappedValue = edu.institution || '';
        confidence = 'HIGH';
        fieldType = 'education';
      } else if (matchesAny(textToMatch, ['degree', 'qualification'])) {
        mappedValue = edu.degree || '';
        confidence = 'HIGH';
        fieldType = 'degree';
      } else if (matchesAny(textToMatch, ['major', 'branch', 'field of study'])) {
        mappedValue = edu.branch || '';
        confidence = 'HIGH';
        fieldType = 'branch';
      } else if (matchesAny(textToMatch, ['graduation', 'grad year', 'passing year'])) {
        mappedValue = edu.graduation_year ? String(edu.graduation_year) : '';
        confidence = 'HIGH';
        fieldType = 'number';
      } else if (matchesAny(textToMatch, ['cgpa', 'gpa', 'percentage', 'grades'])) {
        mappedValue = edu.cgpa || '';
        confidence = 'HIGH';
        fieldType = 'cgpa';
      }
    }

    // Only include if value exists
    if (mappedValue) {
      // Store reference using selector or unique attribute
      const selector = getUniqueSelector(el);
      detected.push({
        selector,
        label: label || el.name || el.placeholder || 'Field',
        name: el.name || '',
        value: mappedValue,
        confidence,
        type: fieldType,
      });
    }
  });

  return detected;
}

function fillFields(fields) {
  let count = 0;
  fields.forEach((field) => {
    const el = document.querySelector(field.selector);
    if (el && !el.disabled && !el.readOnly) {
      // Don't overwrite existing user data unless empty or explicitly approved
      if (!el.value || el.value.trim() === '') {
        el.value = field.value;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
        count++;
      }
    }
  });
  return count;
}

function findLabel(el) {
  if (el.id) {
    const label = document.querySelector(`label[for="${el.id}"]`);
    if (label) return label.textContent.trim();
  }
  let parent = el.parentElement;
  while (parent && parent !== document.body) {
    if (parent.tagName === 'LABEL') {
      return parent.textContent.trim();
    }
    const prev = parent.previousElementSibling;
    if (prev && prev.tagName === 'LABEL') {
      return prev.textContent.trim();
    }
    parent = parent.parentElement;
  }
  return '';
}

function matchesAny(text, keywords) {
  return keywords.some((kw) => text.includes(kw));
}

function getUniqueSelector(el) {
  if (el.id) return `#${CSS.escape(el.id)}`;
  if (el.name) return `[name="${CSS.escape(el.name)}"]`;
  // fallback to tag + nth-child
  const tag = el.tagName.toLowerCase();
  const siblings = Array.from(document.querySelectorAll(tag));
  const idx = siblings.indexOf(el);
  return `${tag}:nth-of-type(${idx + 1})`;
}
