// Set email to enable mailto links and email drafts.
export const contact = {
  email: "",
  phone: "+91 89810 84462",
  landlines: ["033 2430 3525", "033 2436 0577"],
  campuses: [
    {
      label: "Main Campus",
      name: "Seva Utsav Bhawan",
      address: "Baishnabghata Patuli Upanagari, Ward No. 101, Kolkata – 700084",
    },
    {
      label: "Seva Sikhya Campus",
      name: "Ajay Kumar Das Seva Institute and Research Centre",
      building: "AKD Seva Parishad Bhawan",
      address: "Chakrobarty Abad, Hardah Gram Panchayat, Chowrasta, Uttarbhag, P.O. Chhayani, Baruipur, South 24 Parganas, Kolkata – 743376",
    },
  ],
};

export const whatsappUrl = `https://wa.me/${contact.phone.replace(/\D/g, "")}`;
