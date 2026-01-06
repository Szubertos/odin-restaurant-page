export const loadContact = function loadContact() {
    const content = document.getElementById("content");

    const container = document.createElement("div");
    container.id = "container";
    content.appendChild(container);

    const cell1 = document.createElement("div");
    cell1.classList.add("cell");
    container.appendChild(cell1);

    const contact = document.createElement("label");
    contact.id = "contact";
    contact.textContent = "Contact";
    cell1.appendChild(contact);

    const cell2 = document.createElement("div");
    cell2.classList.add("cell");
    container.appendChild(cell2);

    const contactLine1 = document.createElement("label");
    contactLine1.classList.add("contactLine");
    contactLine1.textContent = "Our email: nikodemsgrilledchicken@gmail.com";

    const contactLine2 = document.createElement("label");
    contactLine2.classList.add("contactLine");
    contactLine2.textContent = "Our phone number: 555-987654321";

    const contactLine3 = document.createElement("label");
    contactLine3.classList.add("contactLine");
    contactLine3.textContent = "Our address: Wroclaw, Grodzka 60";

    const contactLine4 = document.createElement("label");
    contactLine4.classList.add("contactLine");
    const a = document.createElement("a");
    a.textContent = "Our patronage";
    a.href = "https://boosty.to/newbalancemod";
    contactLine4.appendChild(a);

    cell2.appendChild(contactLine1);
    cell2.appendChild(contactLine2);
    cell2.appendChild(contactLine3);
    cell2.appendChild(contactLine4);
}