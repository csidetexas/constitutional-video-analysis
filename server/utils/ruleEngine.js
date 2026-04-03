// Constitutional Rule Engine
const amendments = {
  '4th': {
    name: 'Search and Seizure',
    clauses: [
      {
        id: '4th_search',
        name: 'Unreasonable Search',
        regex: /(?i)(search|opening|prying|invading|rummaging|looking into)/,
        visual_triggers: ['opening car trunk', 'searching pockets', 'entering home'],
        remedy: 'Ensure probable cause or warrant was established before search.'
      },
      {
        id: '4th_seizure',
        name: 'Unreasonable Seizure',
        regex: /(?i)(seizure|arrest|detention|stop and frisk|handcuffing)/,
        visual_triggers: ['handcuffs', 'restraint', 'detaining suspect'],
        remedy: 'Verify reasonable suspicion or probable cause for detention.'
      }
    ]
  },
  '5th': {
    name: 'Self-Incrimination and Due Process',
    clauses: [
      {
        id: '5th_silence',
        name: 'Right Against Self-Incrimination',
        regex: /(?i)(miranda rights|right to remain silent|plead the fifth)/,
        visual_triggers: ['interrogation room', 'reading rights'],
        remedy: 'Confirm Miranda warnings were provided before interrogation.'
      }
    ]
  },
  '6th': {
    name: 'Right to Counsel',
    clauses: [
      {
        id: '6th_counsel',
        name: 'Right to Legal Representation',
        regex: /(?i)(lawyer|attorney|counsel|legal advice)/,
        visual_triggers: ['requesting lawyer'],
        remedy: 'Cease questioning once counsel is requested.'
      }
    ]
  },
  '14th': {
    name: 'Equal Protection and Due Process',
    clauses: [
      {
        id: '14th_force',
        name: 'Excessive Force',
        regex: /(?i)(force|hitting|striking|taser|shooting)/,
        visual_triggers: ['striking suspect', 'taser deployment'],
        remedy: 'Review use of force policy and ensure proportionality.'
      },
      {
        id: '14th_bias',
        name: 'Equal Protection Violation',
        regex: /(?i)(discrimination|profiling|biased behavior)/,
        visual_triggers: ['selective enforcement'],
        remedy: 'Audit for biased policing practices.'
      }
    ]
  }
};

function analyzeVideo(transcript, visualDetections) {
  const violations = [];

  for (const [amendmentId, amendmentData] of Object.entries(amendments)) {
    for (const clause of amendmentData.clauses) {
      const textMatch = clause.regex.test(transcript || '');
      const visualMatch = visualDetections.some(trigger => 
        clause.visual_triggers.some(vt => vt.toLowerCase().includes(trigger.toLowerCase()))
      );

      if (textMatch || visualMatch) {
        violations.push({
          amendment: amendmentId,
          clause_id: clause.id,
          clause_name: clause.name,
          confidence: (textMatch && visualMatch) ? 0.95 : 0.75,
          remedy: clause.remedy,
          evidence_type: textMatch && visualMatch ? 'hybrid' : (textMatch ? 'text' : 'visual')
        });
      }
    }
  }

  return violations;
}

module.exports = { analyzeVideo, amendments };
