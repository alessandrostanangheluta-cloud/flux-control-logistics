const inventoryData = [
    { sku: "02062002", desc: "Vite testa esagonale", loc: "KAN 01", qty: 2 },
    { sku: "100125", desc: "Porta manubrio", loc: "G 102", qty: 1 },
    { sku: "120022", desc: "Telecomandi", loc: "B 102", qty: 25 },
    { sku: "160062", desc: "Cavi alimentatore", loc: "G 101", qty: 32 },
    { sku: "160064", desc: "Cavo jack 3.5", loc: "G 203", qty: 57 },
    { sku: "160068", desc: "Cavo alimentatore 2 poli", loc: "C 103", qty: 3 },
    { sku: "167587", desc: "DCY 032 MF 14” SAB", loc: "G 201", qty: 12 },
    { sku: "170073", desc: "Cavo stampante", loc: "B 101", qty: 1 }
];

function getStatus(q) {
    if (q < 5) return { label: "CRITICO", class: "tag-red" };
    if (q >= 5 && q <= 10) return { label: "RIORDINO", class: "tag-yellow" };
    if (q > 50) return { label: "OTTIMALE", class: "tag-green" };
    return { label: "STABILE", class: "tag-blue" }; 
}

function renderTable(data) {
    const body = document.getElementById('inventoryBody');
    body.innerHTML = '';
    data.forEach(item => {
        const status = getStatus(item.qty);
        const row = `
            <tr>
                <td><code style="color:var(--primary); font-weight:800">${item.sku}</code></td>
                <td style="font-weight:600">${item.desc.toUpperCase()}</td>
                <td><i class="fas fa-map-marker-alt" style="font-size:0.7rem; color:#888"></i> ${item.loc}</td>
                <td><strong>${item.qty}</strong> <small>PZ</small></td>
                <td><span class="status-tag ${status.class}">${status.label}</span></td>
            </tr>
        `;
        body.innerHTML += row;
    });
}

document.getElementById('inventorySearch').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = inventoryData.filter(i => 
        i.sku.toLowerCase().includes(term) || 
        i.desc.toLowerCase().includes(term)
    );
    renderTable(filtered);
});

document.addEventListener('DOMContentLoaded', () => renderTable(inventoryData));