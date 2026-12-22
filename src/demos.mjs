// Everything that differs between the demos. All the businesses are made up.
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
  catering: {
    id: 'CaterEnquiryDem1', workflowName: 'Demo: Catering Quote Assistant', path: 'catering-enquiry',
    tab: 'Catering demo', table: 'Catering demo enquiries seen',
    webhookIds: ['5b0f7f0e-3a51-4c0e-9d55-6a1c0d5e0c01', '5b0f7f0e-3a51-4c0e-9d55-6a1c0d5e0c02'],
    colour: '#7a2e3a', tint: '#f7f0f1', icon: '🍽️',
    title: 'Ask for an event quote', intro: 'Tell us about your event and we will prepare a proposal.',
    signOff: 'The Sample Street Catering team',
    profile: `Business: Sample Street Catering (sample caterer), Geelong, Australia
Phone: (03) 5550 0184
Services: weddings, work events, private parties, canapes, buffets, seated meals, waiting staff
Not offered: venue hire, wedding cakes, alcohol
Menus: every menu is made for the event. Vegetarian, vegan, halal and gluten-free dishes can be included
Areas: Geelong, the Bellarine and the Surf Coast
Hours: Monday to Friday, 9 am to 5 pm
First step: the events manager reads the details and prepares a written proposal`,
    fields: [
      { name: 'event_type', label: 'What is the event?', options: ['Wedding', 'Work event', 'Private party', 'Something else'] },
      { name: 'event_date', label: 'Event date', placeholder: '14 March, or not sure yet' },
      { name: 'guests', label: 'Number of guests', placeholder: '60' },
    ],
    pitch: 'An event enquiry gets a first reply in seconds, and it asks for the details the quote still needs.',
    note: 'The replies below are real AI results from tests on 22 December 2026. Email sending was switched off for these tests, so nothing was sent to anyone, and a note about that was added to each alert. Email addresses were changed and a "demo" tag was removed.',
    when: 'The email reply, written in',
    message: 'Tell us about the event',
    rules: `This is a quick first reply sent for the caterer. Say that the events manager will prepare the proposal.
In the closing questions ask only for details a quote needs that are still missing, most important first: date, number of guests, venue or suburb, style of food, dietary needs, budget. Ask for two at most.
If they ask about price, say the cost will be in the written proposal. If they ask whether a date is free, say the events manager will check it.
Never name a price, say a date is free, confirm a booking, or promise a menu.
If they mention an allergy, say it is noted and that the events manager will talk it through with them. Never say that food will be safe or free from an allergen.`,
    score: 'hot: the enquiry gives both an event date and a guest number, even if the event is many months away, or the event is within about two months. warm: a real event, but the date or guest number is missing. cold: only browsing, not offered, or unclear.',
    categories: ['wedding', 'work event', 'private party', 'other'],
    useToday: true, // the AI needs today's date to spot urgent events
    // A date and a guest number always count as hot: the AI alone was not consistent about this.
    hotIf: "ai.score !== 'cold' && (lead.details || '').split(' | ').slice(1).filter((v) => /\\d/.test(v)).length === 2",
    flag: 'an allergy, an event less than two weeks away, more than 150 guests, or a complaint',
  },
};
