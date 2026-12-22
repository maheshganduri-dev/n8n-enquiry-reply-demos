// Everything that differs between the two demos. Both businesses are made up.
export default {
  gym: {
    id: 'GymEnquiryDemo01', workflowName: 'Demo: Gym Enquiry Reply', path: 'gym-enquiry',
    tab: 'Gym demo', table: 'Gym demo enquiries seen',
    webhookIds: ['5b0f7f0e-3a51-4c0e-9d55-6a1c0d5e0a01', '5b0f7f0e-3a51-4c0e-9d55-6a1c0d5e0a02'],
    colour: '#8a3b12', tint: '#f6efe9', icon: '💪',
    title: 'Book a free first consultation', intro: 'Tell the coach what you want to work on.',
    signOff: 'Sample Street Strength',
    profile: `Business: Sample Street Strength (sample gym), Newcastle, Australia
Coach: Sam Rivers. Sam reads every enquiry personally and follows up.
Phone: 0491 570 006
Services: one-to-one strength training in person, online coaching, training programs
Not offered: group classes, physiotherapy, medical or supplement advice
Hours: Monday to Friday, 6 am to 7 pm
First step: a free 30-minute consultation with Sam`,
    fields: [
      { name: 'goal', label: 'What do you want help with?', options: ['Building muscle', 'Losing weight', 'Getting stronger', 'A training program', 'Something else'] },
      { name: 'delivery', label: 'How would you like to train?', options: ['In person', 'Online', 'Not sure yet'] },
      { name: 'best_time', label: 'Best time for a consultation', options: ['Morning', 'Midday', 'Afternoon'] },
    ],
    pitch: 'A gym enquiry gets a friendly first reply in seconds. The coach still answers personally.',
    message: 'Tell us about yourself',
    rules: `This is a quick first reply sent for the gym. Say that Sam will read the enquiry personally and be in touch to agree a time. Do not pretend to be Sam.
Never give training, diet, supplement, injury or medical advice, and never promise results. If they ask a medical, injury or supplement question, say kindly that the gym cannot advise on that and their doctor or pharmacist can. Do not say it will be covered later.
If they mention an injury, a health condition, pregnancy, medication or being under 18, thank them for saying so, say Sam will talk it through with them before any training, and do not comment on whether training is safe.`,
    score: 'hot: ready to start within about a month, or asks to book the consultation. warm: real interest, but no start time. cold: only browsing, wants something not offered, or unclear.',
    categories: ['in-person training', 'online coaching', 'program only', 'other'],
    flag: 'an injury, health condition, pregnancy, medication, someone under 18, or a complaint',
  },
  property: {
    id: 'RentEnquiryDemo1', workflowName: 'Demo: Rental Agency Enquiry Reply', path: 'rental-enquiry',
    tab: 'Property demo', table: 'Property demo enquiries seen',
    webhookIds: ['5b0f7f0e-3a51-4c0e-9d55-6a1c0d5e0b01', '5b0f7f0e-3a51-4c0e-9d55-6a1c0d5e0b02'],
    colour: '#1f4e79', tint: '#edf2f7', icon: '🏠',
    title: 'Talk to our rental team', intro: 'For landlords, renters and current tenants. If a repair is an emergency, please call (07) 5550 0123 instead of using this form.',
    signOff: 'The Sample Street Rentals team',
    profile: `Business: Sample Street Rentals (sample agency), Toowoomba, Australia
Phone: (07) 5550 0123. Emergency repairs: call this number at any hour.
Services: managing rental homes for landlords, free rental appraisals, finding tenants, homes for rent
Not offered: buying or selling homes, commercial property, holiday rentals
Areas: Toowoomba and nearby suburbs
Hours: Monday to Friday, 9 am to 5 pm. Saturday by appointment
First step for landlords: a free rental appraisal. First step for renters: tell us the home or area, then we arrange an inspection`,
    fields: [
      { name: 'enquiry_type', label: 'What is this about?', options: ['Rental appraisal for my property', 'Switching property manager', 'Finding a home to rent', 'I am a current tenant', 'Something else'] },
      { name: 'suburb', label: 'Suburb', placeholder: 'Rangeville' },
    ],
    pitch: 'Landlords, renters and tenants each get the right first reply in seconds, and the right team is alerted.',
    message: 'How can we help?',
    rules: `This is a quick first reply sent for the agency. Say that someone from the team will be in touch.
Never estimate rent, name a fee, say a home is available, promise approval of an application, or give legal advice about leases, bonds or notices.
If a current tenant reports danger or urgent damage (gas, fire, flooding, burst pipe, no power, broken lock), tell them first to call the emergency repairs number now, and to call 000 if anyone is in danger. In that case ask no questions.`,
    score: 'hot: a landlord wanting an appraisal or to switch manager, or a renter who must move within about a month. warm: real interest, but no timing. cold: only browsing, not offered, or unclear. For a current tenant use warm, or hot if it is urgent.',
    categories: ['landlord', 'renter', 'current tenant', 'other'],
    routes: { landlord: 'New landlord team', renter: 'Leasing team', 'current tenant': 'Property manager', other: 'Front desk' },
    flag: 'an emergency or urgent repair, a safety risk, a complaint, or a legal dispute',
  },
};
