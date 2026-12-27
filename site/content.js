// Edit your mess details here. No other file needs to change.
window.MESS = {
  // used until Supabase is connected; after that the admin's timings are shown
  lunch:  ["11:30", "15:00"],
  dinner: ["19:00", "22:00"],
  help: "917498285132",   // WhatsApp number for the help button (country code + number)
  plans: [
    { name: "One meal a day",  price: "", points: ["Lunch or dinner","One month plan","Your own QR card"] },
    { name: "Two meals a day", price: "", points: ["Lunch and dinner","One month plan","Your own QR card"] }
  ]   // type a price like "₹1500 / month"; empty shows "Ask at the counter". Payment is in cash.
};
