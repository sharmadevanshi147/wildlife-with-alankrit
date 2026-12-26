/**
 * Policies. Still to agree before launch, then write in below:
 * deposit, due dates and payment methods; cancellation periods and refund amounts; registered business name, address and tax number;
 * how long messages are kept; emergency contact and first aid; school consent form and supervision numbers;
 * delivery areas, times and costs; time limit for damage claims; return and refund terms.
 */
export type Policy = { title: string; intro: string; sections: { h: string; p: string[] }[] };

export const policyPages: Record<"terms" | "privacy" | "safety" | "shipping", Policy> = {
  terms: {
    title: "Terms",
    intro: "The simple rules for booking a safari or ordering a print.",
    sections: [
      { h: "Booking", p: ["Sending an enquiry does not confirm a booking. A booking is confirmed only when we send you a written confirmation.", "Your quote lists the dates, the price and what is included."] },
      { h: "Payment", p: ["Your quote on WhatsApp sets out how and when to pay.", "This website does not take payments."] },
      { h: "Changes and cancellation", p: ["Your quote also sets out the cancellation details. Please read them before you pay.", "Parks can close zones or cancel safaris at short notice."] },
      { h: "Wildlife", p: ["These are wild animals in wild places. We cannot promise any sighting."] },
      { h: "Photographs", p: ["All photographs on this website belong to the photographer. Please ask before using them."] },
    ],
  },
  privacy: {
    title: "Privacy",
    intro: "This website is built to know very little about you.",
    sections: [
      { h: "What this website stores", p: ["The forms on this website do not save or send your details to us. They write a WhatsApp message on your own device, and nothing reaches us until you press send in WhatsApp.", "The website remembers, for one visit only, that you have already seen the opening animation."] },
      { h: "What WhatsApp stores", p: ["Once you send a message, WhatsApp handles it under its own privacy policy. We use your message only to answer you and plan your trip or order."] },
      { h: "Children", p: ["We ask for children's ages, not names, so we can plan a suitable safari. Please send these only if you are their parent, guardian or teacher."] },
      { h: "Other services", p: ["The fonts are loaded from Google Fonts and Fontshare, which receive your IP address when the page loads. The Home page shows recent posts through Instagram, which also receives your IP address and may set its own cookies. Links to WhatsApp and Instagram open those services."] },
      { h: "Your choices", p: ["Ask us at any time to show, correct or delete the details you have sent. Write to enquiries@wildlifewithalankrit.com."] },
    ],
  },
  safety: {
    title: "Safety and consent",
    intro: "For guests, for children and for the animals.",
    sections: [
      { h: "On safari", p: ["Stay inside the vehicle unless your guide says otherwise.", "Keep voices low. Never call to, feed or follow an animal on foot.", "Follow park rules and your guide's instructions at all times."] },
      { h: "Health", p: ["Tell us about medical conditions, allergies, pregnancy or mobility needs before you book, so we can say honestly whether a trip is suitable."] },
      { h: "Children and schools", p: ["School trips are for students aged 10 and over. Teachers travel with the group.", "Every child needs written consent from a parent or guardian."] },
      { h: "Photographs of guests", p: ["We ask before taking or sharing photographs of you. You can say no, or change your mind later.", "We share photographs of children only with written consent from a parent or guardian."] },
    ],
  },
  shipping: {
    title: "Shipping and refunds",
    intro: "For prints and the 2027 calendar.",
    sections: [
      { h: "Ordering", p: ["Orders are placed on WhatsApp. We confirm the photo, size, price and delivery cost before you pay."] },
      { h: "Delivery", p: ["We confirm where we can deliver, how long it takes and what it costs before you pay."] },
      { h: "Damaged in transit", p: ["If something arrives damaged, send us photographs of it and the packaging on WhatsApp."] },
      { h: "Returns and refunds", p: ["We confirm the return and refund terms with you before you pay."] },
    ],
  },
};
