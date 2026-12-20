const form = document.querySelector("#ticket-form");

if (form) {
    const requestType = document.querySelector("#request-type");
    const profileType = document.querySelector("#profile-type");
    const membershipField = document.querySelector("#membership-field");
    const membershipNumber = document.querySelector("#membership-number");
    const quantityField = document.querySelector("#quantity-field");
    const quantity = document.querySelector("#ticket-quantity");
    const eventDate = document.querySelector("#event-date");
    const feedback = document.querySelector("#form-feedback");

    const updateRequestFields = () => {
        const isTicketPickup = requestType.value === "retirada";
        const isMember = profileType.value === "socio";

        quantityField.hidden = !isTicketPickup;
        quantity.disabled = !isTicketPickup;
        quantity.required = isTicketPickup;

        membershipField.hidden = !isMember;
        membershipNumber.disabled = !isMember;
        membershipNumber.required = isMember;
    };

    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);
    eventDate.min = localToday;

    requestType.addEventListener("change", () => {
        updateRequestFields();
        feedback.textContent = "";
    });
    profileType.addEventListener("change", () => {
        updateRequestFields();
        feedback.textContent = "";
    });
    form.addEventListener("input", () => {
        feedback.textContent = "";
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        const ticketCount = Number(quantity.value);
        const requestLabel = requestType.value === "retirada"
            ? `retirada de ${ticketCount} ${ticketCount === 1 ? "ingresso" : "ingressos"}`
            : "inscrição no evento";
        const audienceLabel = profileType.value === "socio"
            ? "Perfil selecionado: sócio. "
            : "";

        feedback.textContent = `${audienceLabel}Solicitação de ${requestLabel} preparada. Este protótipo não envia nem confirma pedidos; consulte os canais oficiais do clube.`;
        form.reset();
        updateRequestFields();
    });

    updateRequestFields();
}
