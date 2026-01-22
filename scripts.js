let vehicles = [
    {
        nrRejestracyjny: "SR6100U",
        marka: "Seat",
        model: "Leon",
        rok: 2017,
        dataPrzegladu: "2025-11-19",
        wlasciciel: "Dawid Adamczyk"
    },
    {
        nrRejestracyjny: "KR9AF2A",
        marka: "Volkswagen",
        model: "Golf",
        rok: 2016,
        dataPrzegladu: "2026-01-24",
        wlasciciel: "Piotr Kowalski"
    },
    {
        nrRejestracyjny: "WW4819Z",
        marka: "Skoda",
        model: "Octavia",
        rok: 2010,
        dataPrzegladu: "2025-06-23",
        wlasciciel: "Adam Nowak"
    }
];

let deleteIndex = null;
let vehicleModal;
let deleteModal;

document.addEventListener("DOMContentLoaded", () => {
    const tableBody = document.querySelector("#vehiclesTable tbody");
    const form = document.getElementById("vehicleForm");
    const alertsContainer = document.getElementById("alertsContainer");

    vehicleModal = new bootstrap.Modal(document.getElementById("vehicleModal"));
    deleteModal = new bootstrap.Modal(document.getElementById("confirmDeleteModal"));

    renderTable();

    document.getElementById("btnOpenAddModal").addEventListener("click", () => {
        form.reset();
        form.classList.remove("was-validated");
        document.getElementById("vehicleModalLabel").textContent = "Dodaj pojazd";
        document.getElementById("editIndex").value = "";
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (!form.checkValidity() || !validateDates()) {
            form.classList.add("was-validated");
            showAlert("Sprawdź poprawność wprowadzonych danych.", "danger", alertsContainer);
            return;
        }

        const newVehicle = {
            nrRejestracyjny: document.getElementById("nrRejestracyjny").value.trim().toUpperCase(),
            marka: document.getElementById("marka").value.trim(),
            model: document.getElementById("model").value.trim(),
            rok: parseInt(document.getElementById("rok").value, 10),
            dataPrzegladu: document.getElementById("dataPrzegladu").value,
            wlasciciel: document.getElementById("wlasciciel").value.trim()
        };

        const editIndex = document.getElementById("editIndex").value;
        if (editIndex === "") {
            vehicles.push(newVehicle);
            showAlert("Pojazd został dodany pomyślnie.", "success", alertsContainer);
        } else {
            vehicles[parseInt(editIndex, 10)] = newVehicle;
            showAlert("Dane pojazdu zostały zaktualizowane.", "success", alertsContainer);
        }

        renderTable();
        vehicleModal.hide();
    });

    function renderTable() {
        tableBody.innerHTML = "";
        vehicles.forEach((v, index) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td data-label="Nr rejestracyjny" class="fw-bold text-white">${v.nrRejestracyjny}</td>
                <td data-label="Marka">${v.marka}</td>
                <td data-label="Model">${v.model}</td>
                <td data-label="Rok">${v.rok}</td>
                <td data-label="Data przeglądu">
                    <span class="badge bg-dark border border-secondary fw-normal">
                        ${formatDate(v.dataPrzegladu)}
                    </span>
                </td>
                <td data-label="Właściciel">${v.wlasciciel}</td>
                <td class="text-end" data-label="Akcje">
                    <button class="btn btn-sm btn-outline-info me-2 btn-edit" data-index="${index}">
                        <i class="bi bi-pencil"></i> Edytuj
                    </button>
                    <button class="btn btn-sm btn-outline-danger btn-delete" data-index="${index}">
                        <i class="bi bi-trash"></i> Usuń
                    </button>
                </td>
            `;
            tableBody.appendChild(tr);
        });

        tableBody.querySelectorAll(".btn-edit").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.getAttribute("data-index"), 10);
                openEditModal(idx);
            });
        });

        tableBody.querySelectorAll(".btn-delete").forEach(btn => {
            btn.addEventListener("click", () => {
                deleteIndex = parseInt(btn.getAttribute("data-index"), 10);
                deleteModal.show();
            });
        });
    }

    document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
        if (deleteIndex !== null) {
            vehicles.splice(deleteIndex, 1);
            renderTable();
            showAlert("Pojazd został usunięty.", "warning", alertsContainer);
            deleteIndex = null;
            deleteModal.hide();
        }
    });

    function openEditModal(index) {
        const v = vehicles[index];
        document.getElementById("vehicleModalLabel").textContent = "Edycja danych pojazdu";
        document.getElementById("nrRejestracyjny").value = v.nrRejestracyjny;
        document.getElementById("marka").value = v.marka;
        document.getElementById("model").value = v.model;
        document.getElementById("rok").value = v.rok;
        document.getElementById("dataPrzegladu").value = v.dataPrzegladu;
        document.getElementById("wlasciciel").value = v.wlasciciel;
        document.getElementById("editIndex").value = index;
        document.getElementById("vehicleForm").classList.remove("was-validated");
        vehicleModal.show();
    }

    function validateDates() {
        const dateInput = document.getElementById("dataPrzegladu");
        if (!dateInput.value) return false;
        const selected = new Date(dateInput.value);
        if (isNaN(selected.getTime())) return false;
        return true;
    }

    function formatDate(dateStr) {
        const d = new Date(dateStr);
        if (isNaN(d.getTime())) return dateStr;
        const day = String(d.getDate()).padStart(2, "0");
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const year = d.getFullYear();
        return `${day}.${month}.${year}`;
    }
});

function showAlert(message, type, container) {
    const wrapper = document.createElement("div");
    // Dostosowanie kolorów alertów do ciemnego motywu
    let alertClass = type === 'success' ? 'alert-success' : (type === 'danger' ? 'alert-danger' : 'alert-warning');
    
    wrapper.innerHTML = `
        <div class="alert ${alertClass} alert-dismissible fade show mt-2 shadow-sm" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
    container.appendChild(wrapper);
    
    // Auto-ukrywanie powiadomienia po 3 sekundach
    setTimeout(() => {
        const alertElement = wrapper.querySelector('.alert');
        if (alertElement) {
            const alertInstance = bootstrap.Alert.getOrCreateInstance(alertElement);
            alertInstance.close();
        }
    }, 4000);
}