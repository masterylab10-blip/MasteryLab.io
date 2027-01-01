# Pana Mio orders — private MasteryLab receiver

The current unit price is CHF 129 for all four models. The native **Shoes Orders** spreadsheet has a **Website Orders** tab with columns A:T; T identifies the order source. Existing data is retained.

The website and WhatsApp remain separate order-request channels. Website requests are archived via the shared MasteryLab Apps Script receiver in `server/mm-vol3-receiver.gs`, with server-owned price/quantity, unique reference, duplicate protection and confirmed archive receipt. A WhatsApp click does not create a confirmed order or write a speculative Sheet record. Staff can record an actual WhatsApp order in the same tab with Source = WhatsApp.

To activate direct website requests, deploy the shared receiver as a new version, verify the public GET result is ready and includes `shoesReady:true`, `shoesUnitPrice:129`, `shoesCurrency:'CHF'` without customer data, then replace the `shoeReceiver` URL in both `order-panamio/index.html` and `order-panamio.html` if the deployment URL changed. The website fails closed to WhatsApp when the verified receiver is unavailable. No payment is requested before availability/confirmation; the receiver records pending payment only. Legacy dedicated shoe scripts are not the current deployment source.

No live test customer or payment should be created; use isolated mock tests and only verify the public health endpoint before going live.
